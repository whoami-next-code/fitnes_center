export const MEMBERSHIP_ACTIVATED = 'membership.activated' as const;
export const MEMBERSHIP_EXPIRED = 'membership.expired' as const;

export type MembershipActivatedPayload = {
  userId: string;
  zkUserId: number;
};

export type MembershipExpiredPayload = {
  userId: string;
  zkUserId: number;
};
