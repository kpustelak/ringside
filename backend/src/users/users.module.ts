import { Module } from '@nestjs/common';
import {UsersService} from "./users.service.js";
import { UsersController } from './users.controller.js';
import {RatingsModule} from "../ratings/ratings.module.js";

@Module({
    imports: [RatingsModule],
    controllers: [UsersController],
    providers: [UsersService],
    exports: [UsersService],
})
export class UsersModule {}
