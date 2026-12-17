import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import {UsersModule} from "./users/users.module.js";
import { RatingsModule } from './ratings/ratings.module.js';
import { BoxersModule } from './boxers/boxers.module.js';
import { FightsModule } from './fights/fights.module.js';
import { WeightclassesModule } from './weightclasses/weightclasses.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    PrismaModule,
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'backend',
    }),
    AuthModule,
    UsersModule,
    RatingsModule,
    BoxersModule,
    FightsModule,
    WeightclassesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
