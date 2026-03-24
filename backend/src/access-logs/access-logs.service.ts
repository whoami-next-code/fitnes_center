import { Injectable, Logger } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { AccessGateway } from '../websocket/access.gateway';

@Injectable()
export class AccessLogsService {
  private readonly logger = new Logger(AccessLogsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly gateway: AccessGateway,
  ) {}

  findAll(skip = 0, take = 100) {
    return this.prisma.accessLog.findMany({
      orderBy: { timestamp: 'desc' },
      skip,
      take,
      include: { user: { select: { id: true, name: true, zkUserId: true } } },
    });
  }

  /**
   * Persist device rows; duplicates are ignored via unique constraint.
   * Emits WebSocket events for newly created rows (best-effort).
   */
  async ingestFromDevice(
    rows: Array<{
      userSn: number;
      deviceUserId: string;
      recordTime: Date;
      deviceIp: string;
      type: import('@prisma/client').AccessLogType;
    }>,
  ) {
    let inserted = 0;
    for (const row of rows) {
      const user = await this.prisma.user.findUnique({ where: { zkUserId: row.userSn } });
      if (!user) {
        this.logger.warn(`Orphan attendance for unknown zkUserId=${row.userSn} (device user ${row.deviceUserId})`);
        continue;
      }
      try {
        await this.prisma.accessLog.create({
          data: {
            userId: user.id,
            deviceIp: row.deviceIp,
            timestamp: row.recordTime,
            type: row.type,
          },
        });
        inserted += 1;
        this.gateway.emitAccess({
          userId: user.id,
          userName: user.name,
          zkUserId: user.zkUserId,
          timestamp: row.recordTime.toISOString(),
          type: row.type,
          deviceIp: row.deviceIp,
        });
      } catch (e) {
        if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
          continue;
        }
        throw e;
      }
    }
    return { processed: rows.length, inserted };
  }
}
