import { Module } from '@nestjs/common';
import {WeightclassesController} from "./weightclasses.controller.js";
import {WeightclassesService} from "./weightclasses.service.js";

@Module({
    controllers: [WeightclassesController],
    providers: [WeightclassesService],
})
export class WeightclassesModule {}
