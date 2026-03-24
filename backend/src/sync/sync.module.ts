import { Module } from '@nestjs/common';
import { AccessLogsModule } from '../access-logs/access-logs.module';
import { ZktecoModule } from '../zkteco/zkteco.module';
import { AttendanceSyncScheduler } from './attendance-sync.scheduler';
import { SyncController } from './sync.controller';
import { SyncService } from './sync.service';

@Module({
  imports: [ZktecoModule, AccessLogsModule],
  controllers: [SyncController],
  providers: [SyncService, AttendanceSyncScheduler],
})
export class SyncModule {}
