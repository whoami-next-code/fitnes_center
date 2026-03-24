import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

@Injectable()
export class AdminApiKeyGuard implements CanActivate {
  constructor(private readonly config: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    const auth = req.headers.authorization;
    const expected = this.config.get<string>('adminApiKey');
    if (!expected) {
      throw new UnauthorizedException('ADMIN_API_KEY not configured');
    }
    const token = auth?.startsWith('Bearer ') ? auth.slice(7) : undefined;
    if (!token || token !== expected) {
      throw new UnauthorizedException('Invalid or missing admin API key');
    }
    return true;
  }
}
