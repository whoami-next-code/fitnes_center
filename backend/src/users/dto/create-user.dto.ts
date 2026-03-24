import { AppUserRole } from '@prisma/client';
import { IsInt, IsOptional, IsString, IsEnum, Min } from 'class-validator';

export class CreateUserDto {
  @IsString()
  name!: string;

  /** Must match the uid assigned on the ZKTeco terminal after enrollment. */
  @IsInt()
  @Min(1)
  zkUserId!: number;

  @IsOptional()
  @IsString()
  fingerprintId?: string;

  @IsOptional()
  @IsString()
  faceId?: string;

  @IsOptional()
  @IsEnum(AppUserRole)
  role?: AppUserRole;
}
