/**
 * ZKTeco user privilege byte (pyzk-compatible).
 * Bit 0 = disabled when set (see pyzk User.is_disabled / is_enabled).
 * Upper bits carry role (e.g. USER_DEFAULT vs USER_ADMIN).
 */
export function applyUserEnabledFlag(privilege: number, enabled: boolean): number {
  if (enabled) {
    return privilege & ~1;
  }
  return privilege | 1;
}
