import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AdminApiKeyGuard } from '../common/guards/admin-api-key.guard';
import { ActivateMembershipDto } from './dto/activate-membership.dto';
import { ExpireMembershipDto } from './dto/expire-membership.dto';
import { MembershipService } from './membership.service';

@Controller('memberships')
@UseGuards(AdminApiKeyGuard)
export class MembershipController {
  constructor(private readonly membership: MembershipService) {}

  @Post('activate')
  activate(@Body() dto: ActivateMembershipDto) {
    return this.membership.activate(dto);
  }

  @Post('expire')
  expire(@Body() dto: ExpireMembershipDto) {
    return this.membership.expire(dto);
  }
}
