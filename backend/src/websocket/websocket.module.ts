import { Global, Module } from '@nestjs/common';
import { AccessGateway } from './access.gateway';

@Global()
@Module({
  providers: [AccessGateway],
  exports: [AccessGateway],
})
export class WebsocketModule {}
