import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { SyncService } from './sync.service';

@Injectable()
export class AttendanceSyncScheduler {
  private readonly logger = new Logger(AttendanceSyncScheduler.name);

  constructor(private readonly sync: SyncService) {}

  /** Poll device every 3 minutes — adjust in production for LAN load vs freshness. */
  @Cron('*/3 * * * *')
  async handleCron() {
    try {
      await this.sync.syncAttendanceFromDevice();
    } catch {
      // Errors already logged in SyncService
    }
  }
}
