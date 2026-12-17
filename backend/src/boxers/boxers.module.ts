import { Module } from '@nestjs/common';
import {BoxersController} from "./boxers.controller.js";
import {BoxersService} from "./boxers.service.js";
import {FightsModule} from "../fights/fights.module.js";

@Module({
    imports: [FightsModule],
    controllers: [BoxersController],
    providers: [BoxersService],
})
export class BoxersModule {}
