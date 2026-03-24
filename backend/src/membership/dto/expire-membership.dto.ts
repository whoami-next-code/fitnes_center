import { IsUUID } from 'class-validator';

export class ExpireMembershipDto {
  @IsUUID()
  userId!: string;
}
