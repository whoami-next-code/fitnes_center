import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const ZKLib = require('node-zklib') as new (
  ip: string,
  port: number,
  timeout: number,
  inport: number,
) => ZkLibInstance;

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { COMMANDS } = require('node-zklib/constants') as {
  COMMANDS: { CMD_USER_WRQ: number; CMD_ACK_OK: number };
};

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { REQUEST_DATA } = require('node-zklib/constants') as {
  REQUEST_DATA: { GET_ATTENDANCE_LOGS: Buffer };
};

import { applyUserEnabledFlag } from './zk-privilege';
import { encodeUserRecord72, mapZklibUserToFields } from './zk-user-packet';
import { parseAttendanceBuffer } from './zk-attendance-parser';

type ZkLibInstance = {
  createSocket: (cbErr?: (e: Error) => void, cbClose?: (s: string) => void) => Promise<void>;
  disconnect: () => Promise<void>;
  getUsers: () => Promise<{ data: ZkUserDecoded[] }>;
  getAttendances: (cb?: (p: number, t: number) => void) => Promise<{ data: unknown[] }>;
  clearAttendanceLog: () => Promise<void>;
  executeCmd: (cmd: number, data: Buffer | string) => Promise<Buffer>;
  freeData: () => Promise<void>;
  zklibTcp: {
    readWithBuffer: (
      req: Buffer,
      cb?: (loaded: number, total: number) => void,
    ) => Promise<{ data: Buffer }>;
  };
};

type ZkUserDecoded = {
  uid: number;
  role: number;
  password: string;
  name: string;
  cardno: number;
  userId: string;
};

async function sleep(ms: number) {
  await new Promise((r) => setTimeout(r, ms));
}

@Injectable()
export class ZktecoService {
  private readonly logger = new Logger(ZktecoService.name);

  constructor(private readonly config: ConfigService) {}

  private get mock(): boolean {
    const v = this.config.get<boolean | string>('zkteco.mock');
    if (typeof v === 'boolean') return v;
    return String(v).toLowerCase() === 'true';
  }

  private get ip(): string {
    return this.config.get<string>('zkteco.ip', '192.168.1.202');
  }

  private get port(): number {
    return Number(this.config.get<number>('zkteco.port', 4370));
  }

  private get timeout(): number {
    return Number(this.config.get<number>('zkteco.timeoutMs', 15000));
  }

  private get inport(): number {
    return Number(this.config.get<number>('zkteco.inport', 4000));
  }

  /**
   * Hardware integration: each call creates a fresh TCP session to the terminal.
   * Long-lived sockets are fragile on flaky LANs; reconnect per operation is slower but predictable.
   */
  private createClient(): ZkLibInstance {
    return new ZKLib(this.ip, this.port, this.timeout, this.inport);
  }

  private assertAck(reply: Buffer) {
    const code = reply.readUInt16LE(0);
    if (code !== COMMANDS.CMD_ACK_OK) {
      throw new Error(`ZK NACK: ${code}`);
    }
  }

  async withConnection<T>(fn: (zk: ZkLibInstance) => Promise<T>, retries = 3): Promise<T> {
    let lastErr: unknown;
    for (let attempt = 1; attempt <= retries; attempt++) {
      const zk = this.createClient();
      try {
        await zk.createSocket(
          (err) => this.logger.error(`ZK socket error: ${err.message}`),
          () => this.logger.warn('ZK socket closed'),
        );
        const result = await fn(zk);
        await zk.disconnect().catch(() => undefined);
        return result;
      } catch (e) {
        lastErr = e;
        this.logger.warn(
          `ZKTeco attempt ${attempt}/${retries} failed: ${e instanceof Error ? e.message : e}`,
        );
        await zk.disconnect().catch(() => undefined);
        if (attempt < retries) {
          await sleep(500 * attempt);
        }
      }
    }
    throw lastErr instanceof Error ? lastErr : new Error('ZKTeco device unreachable');
  }

  async connect(ip?: string): Promise<void> {
    if (this.mock) return;
    const target = ip ?? this.ip;
    const zk = new ZKLib(target, this.port, this.timeout, this.inport);
    await zk.createSocket();
    await zk.disconnect();
  }

  async disconnect(): Promise<void> {
    return;
  }

  async enableUser(zkUserId: number): Promise<void> {
    await this.setUserEnabled(zkUserId, true);
  }

  async disableUser(zkUserId: number): Promise<void> {
    await this.setUserEnabled(zkUserId, false);
  }

  /**
   * Toggle the pyzk-style disabled flag (privilege bit 0) via CMD_USER_WRQ.
   */
  private async setUserEnabled(zkUserId: number, enabled: boolean): Promise<void> {
    if (this.mock) {
      this.logger.log(`[mock] setUserEnabled uid=${zkUserId} enabled=${enabled}`);
      return;
    }

    await this.withConnection(async (zk) => {
      const { data: users } = await zk.getUsers();
      const u = users.find((x) => x.uid === zkUserId);
      if (!u) {
        throw new Error(`User uid ${zkUserId} not found on device`);
      }
      const fields = mapZklibUserToFields(u);
      const nextPriv = applyUserEnabledFlag(fields.privilege, enabled);
      const packet = encodeUserRecord72({ ...fields, privilege: nextPriv });
      const reply = await zk.executeCmd(COMMANDS.CMD_USER_WRQ, packet);
      this.assertAck(reply);
    });
  }

  /**
   * Pull attendance buffer and parse 40-byte rows (includes punch → ENTRY/EXIT).
   */
  async getAttendanceLogs(): Promise<
    Array<{
      userSn: number;
      deviceUserId: string;
      recordTime: Date;
      deviceIp: string;
      type: import('@prisma/client').AccessLogType;
    }>
  > {
    if (this.mock) {
      return [];
    }

    return this.withConnection(async (zk) => {
      const tcp = (zk as unknown as { zklibTcp: ZkLibInstance['zklibTcp'] }).zklibTcp;
      if (zk.freeData) {
        await zk.freeData().catch(() => undefined);
      }
      const data = await tcp.readWithBuffer(REQUEST_DATA.GET_ATTENDANCE_LOGS);
      if (zk.freeData) {
        await zk.freeData().catch(() => undefined);
      }
      return parseAttendanceBuffer(this.ip, data.data);
    });
  }

  async clearLogs(): Promise<void> {
    if (this.mock) {
      this.logger.log('[mock] clearLogs');
      return;
    }
    await this.withConnection(async (zk) => {
      await zk.clearAttendanceLog();
    });
  }
}
