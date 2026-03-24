import { AccessLogType } from '@prisma/client';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { decodeRecordData40 } = require('node-zklib/utils') as {
  decodeRecordData40: (buf: Buffer) => {
    userSn: number;
    deviceUserId: string;
    recordTime: Date;
  };
};

/**
 * Punch byte in the 40-byte attendance row (offset 31) — common ZK mapping:
 * 0 = check-in, 1 = check-out (firmware may vary; tune per deployment).
 */
export function mapPunchToAccessType(punch: number): AccessLogType {
  if (punch === 1 || punch === 3 || punch === 5) {
    return AccessLogType.EXIT;
  }
  return AccessLogType.ENTRY;
}

export function parseAttendanceBuffer(deviceIp: string, payload: Buffer) {
  const RECORD_PACKET_SIZE = 40;
  let recordData = payload.subarray(4);
  const rows: Array<{
    userSn: number;
    deviceUserId: string;
    recordTime: Date;
    deviceIp: string;
    type: AccessLogType;
  }> = [];

  while (recordData.length >= RECORD_PACKET_SIZE) {
    const raw = recordData.subarray(0, RECORD_PACKET_SIZE);
    const decoded = decodeRecordData40(raw);
    const punch = raw.readUInt8(31);
    rows.push({
      ...decoded,
      deviceIp,
      type: mapPunchToAccessType(punch),
    });
    recordData = recordData.subarray(RECORD_PACKET_SIZE);
  }

  return rows;
}
