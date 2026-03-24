import { Logger } from '@nestjs/common';
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

export type AccessBroadcastPayload = {
  userId: string;
  userName: string;
  zkUserId: number;
  timestamp: string;
  type: string;
  deviceIp: string;
};

/**
 * Real-time channel for the admin UI when a member crosses the turnstile.
 */
@WebSocketGateway({
  namespace: '/access',
  cors: { origin: '*' },
})
export class AccessGateway {
  private readonly logger = new Logger(AccessGateway.name);

  @WebSocketServer()
  server!: Server;

  emitAccess(payload: AccessBroadcastPayload) {
    try {
      this.server?.emit('access', payload);
    } catch (e) {
      this.logger.warn(`WebSocket emit failed: ${e instanceof Error ? e.message : e}`);
    }
  }
}
