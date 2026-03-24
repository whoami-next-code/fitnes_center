import { Module } from '@nestjs/common';
import { MembershipController } from './membership.controller';
import { MembershipService } from './membership.service';
import { MembershipSyncListener } from './membership-sync.listener';
import { ZktecoModule } from '../zkteco/zkteco.module';

@Module({
  imports: [ZktecoModule],
  controllers: [MembershipController],
  providers: [MembershipService, MembershipSyncListener],
})
export class MembershipModule {}
