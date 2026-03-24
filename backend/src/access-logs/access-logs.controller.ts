import { Controller, DefaultValuePipe, Get, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { AdminApiKeyGuard } from '../common/guards/admin-api-key.guard';
import { AccessLogsService } from './access-logs.service';

@Controller('logs')
@UseGuards(AdminApiKeyGuard)
export class AccessLogsController {
  constructor(private readonly logs: AccessLogsService) {}

  @Get()
  findAll(
    @Query('skip', new DefaultValuePipe(0), ParseIntPipe) skip: number,
    @Query('take', new DefaultValuePipe(100), ParseIntPipe) take: number,
  ) {
    return this.logs.findAll(skip, take);
  }
}
