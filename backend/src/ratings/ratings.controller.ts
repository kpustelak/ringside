import {Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post} from '@nestjs/common';
import {CurrentUser, Public} from "@nestjs/authentication";
import {RatingsService} from "./ratings.service.js";
import type {RatingInput, RatingView} from "./ratings.service.js";
import type {SafeUser} from "../users/users.service.js";

@Controller('ratings')
export class RatingsController {
    constructor(private readonly ratingsService: RatingsService) {}

    @Public()
    @Get('fight/:fightId')
    async getForFight(@Param('fightId', ParseIntPipe) fightId: number): Promise<RatingView[]> {
        return this.ratingsService.getForFight(fightId);
    }

    @Post(':fightId')
    async create(
        @Param('fightId', ParseIntPipe) fightId: number,
        @Body() body: RatingInput,
        @CurrentUser() user: SafeUser,
    ): Promise<RatingView> {
        return this.ratingsService.create(user.id, fightId, body);
    }

    @Delete(':id')
    @HttpCode(204)
    async delete(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: SafeUser): Promise<void> {
        await this.ratingsService.delete(id, user);
    }
}
