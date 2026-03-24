import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import configuration from './config/configuration';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { MembershipModule } from './membership/membership.module';
import { ZktecoModule } from './zkteco/zkteco.module';
import { AccessLogsModule } from './access-logs/access-logs.module';
import { SyncModule } from './sync/sync.module';
import { WebsocketModule } from './websocket/websocket.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    EventEmitterModule.forRoot(),
    ScheduleModule.forRoot(),
    PrismaModule,
    WebsocketModule,
    ZktecoModule,
    UsersModule,
    MembershipModule,
    AccessLogsModule,
    SyncModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
