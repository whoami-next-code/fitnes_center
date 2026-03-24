import { Controller, Post, UseGuards } from '@nestjs/common';
import { AdminApiKeyGuard } from '../common/guards/admin-api-key.guard';
import { SyncService } from './sync.service';

@Controller('sync')
@UseGuards(AdminApiKeyGuard)
export class SyncController {
  constructor(private readonly sync: SyncService) {}

  @Post('manual')
  manual() {
    return this.sync.syncAttendanceFromDevice();
  }
}
