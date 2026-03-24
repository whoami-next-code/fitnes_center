import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ZktecoService } from '../zkteco/zkteco.service';
import {
  MEMBERSHIP_ACTIVATED,
  MEMBERSHIP_EXPIRED,
  type MembershipActivatedPayload,
  type MembershipExpiredPayload,
} from './membership.events';

/**
 * Keeps terminal access in sync with billing: ACTIVE → enable on device, EXPIRED → disable.
 */
@Injectable()
export class MembershipSyncListener {
  private readonly logger = new Logger(MembershipSyncListener.name);

  constructor(private readonly zkteco: ZktecoService) {}

  @OnEvent(MEMBERSHIP_ACTIVATED)
  async onActivated(payload: MembershipActivatedPayload) {
    try {
      await this.zkteco.enableUser(payload.zkUserId);
      this.logger.log(`ZKTeco user ${payload.zkUserId} enabled after membership activation`);
    } catch (e) {
      this.logger.error(
        `Failed to enable ZK user ${payload.zkUserId}: ${e instanceof Error ? e.message : e}`,
      );
    }
  }

  @OnEvent(MEMBERSHIP_EXPIRED)
  async onExpired(payload: MembershipExpiredPayload) {
    try {
      await this.zkteco.disableUser(payload.zkUserId);
      this.logger.log(`ZKTeco user ${payload.zkUserId} disabled after expiry`);
    } catch (e) {
      this.logger.error(
        `Failed to disable ZK user ${payload.zkUserId}: ${e instanceof Error ? e.message : e}`,
      );
    }
  }
}
