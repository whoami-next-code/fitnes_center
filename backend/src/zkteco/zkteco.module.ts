import { Module } from '@nestjs/common';
import { ZktecoService } from './zkteco.service';

@Module({
  providers: [ZktecoService],
  exports: [ZktecoService],
})
export class ZktecoModule {}
