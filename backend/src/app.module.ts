import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { UserController } from './user/user.controller.js';
import { UserService } from './user/user.service.js';
import { BoxersController } from './boxers/boxers.controller.js';
import { BoxersService } from './boxers/boxers.service.js';
import { FightsController } from './fights/fights.controller.js';
import { FightsService } from './fights/fights.service.js';
import { RatingsController } from './ratings/ratings.controller.js';
import { RatingsService } from './ratings/ratings.service.js';
import { WeightclassesController } from './weightclasses/weightclasses.controller.js';
import { WeightclassesService } from './weightclasses/weightclasses.service.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    PrismaModule,
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'backend',
    }),
  ],
  controllers: [AppController, UserController, BoxersController, FightsController, RatingsController, WeightclassesController],
  providers: [AppService, UserService, BoxersService, FightsService, RatingsService, WeightclassesService],
})
export class AppModule {}
