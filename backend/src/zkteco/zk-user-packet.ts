/**
 * 72-byte user record for CMD_USER_WRQ — layout aligned with pyzk
 * `unpack('<HB8s24sIx7sx24s', ...)` (see fananimi/pyzk zk/base.py get_users).
 *
 * node-zklib decodes a compatible subset; we re-encode for privilege updates.
 */
export type ZkUserFields = {
  uid: number;
  privilege: number;
  password: string;
  name: string;
  card: number;
  /** 7-byte group field on device; default when unknown */
  groupId: string;
  /** PIN / enroll number on terminal (up to 24 bytes in this layout) */
  userId: string;
};

export function encodeUserRecord72(fields: ZkUserFields): Buffer {
  const buf = Buffer.alloc(72, 0);
  buf.writeUInt16LE(fields.uid & 0xffff, 0);
  buf.writeUInt8(fields.privilege & 0xff, 2);
  Buffer.from(fields.password.slice(0, 8).padEnd(8, '\0'), 'ascii').copy(buf, 3);
  Buffer.from(fields.name.slice(0, 24).padEnd(24, '\0'), 'utf8').copy(buf, 11);
  buf.writeUInt32LE(fields.card >>> 0, 35);
  buf.writeUInt8(0, 39);
  Buffer.from(fields.groupId.slice(0, 7).padEnd(7, '\0'), 'ascii').copy(buf, 40);
  Buffer.from(fields.userId.slice(0, 24).padEnd(24, '\0'), 'ascii').copy(buf, 47);
  return buf;
}

/** Map node-zklib decoded user object into fields for re-packing. */
export function mapZklibUserToFields(u: {
  uid: number;
  role: number;
  password: string;
  name: string;
  cardno: number;
  userId: string;
}): ZkUserFields {
  return {
    uid: u.uid,
    privilege: u.role,
    password: u.password ?? '',
    name: u.name ?? '',
    card: u.cardno ?? 0,
    groupId: '0',
    userId: u.userId ?? '',
  };
}
