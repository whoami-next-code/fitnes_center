import { IsDateString, IsUUID } from 'class-validator';

export class ActivateMembershipDto {
  @IsUUID()
  userId!: string;

  @IsDateString()
  expiresAt!: string;
}
