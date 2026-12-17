import { Module } from '@nestjs/common';
import {BoxersController} from "./boxers.controller.js";
import {BoxersService} from "./boxers.service.js";

@Module({
    controllers: [BoxersController],
    providers: [BoxersService],
})
export class BoxersModule {}
