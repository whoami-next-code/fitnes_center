import { Injectable, NotFoundException } from '@nestjs/common';
import { MembershipStatus } from '@prisma/client';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { PrismaService } from '../prisma/prisma.service';
import { ActivateMembershipDto } from './dto/activate-membership.dto';
import { ExpireMembershipDto } from './dto/expire-membership.dto';
import {
  MEMBERSHIP_ACTIVATED,
  MEMBERSHIP_EXPIRED,
  type MembershipActivatedPayload,
  type MembershipExpiredPayload,
} from './membership.events';

@Injectable()
export class MembershipService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly events: EventEmitter2,
  ) {}

  async activate(dto: ActivateMembershipDto) {
    const user = await this.prisma.user.findUnique({ where: { id: dto.userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const membership = await this.prisma.membership.upsert({
      where: { userId: dto.userId },
      create: {
        userId: dto.userId,
        status: MembershipStatus.ACTIVE,
        expiresAt: new Date(dto.expiresAt),
      },
      update: {
        status: MembershipStatus.ACTIVE,
        expiresAt: new Date(dto.expiresAt),
      },
    });

    const payload: MembershipActivatedPayload = {
      userId: user.id,
      zkUserId: user.zkUserId,
    };
    this.events.emit(MEMBERSHIP_ACTIVATED, payload);
    return membership;
  }

  async expire(dto: ExpireMembershipDto) {
    const user = await this.prisma.user.findUnique({ where: { id: dto.userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const result = await this.prisma.membership.updateMany({
      where: { userId: dto.userId, status: MembershipStatus.ACTIVE },
      data: { status: MembershipStatus.EXPIRED },
    });

    if (result.count > 0) {
      const payload: MembershipExpiredPayload = {
        userId: user.id,
        zkUserId: user.zkUserId,
      };
      this.events.emit(MEMBERSHIP_EXPIRED, payload);
    }
    return { updated: result.count };
  }
}
