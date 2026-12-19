import {Controller, Get} from '@nestjs/common';
import {CurrentUser} from "@nestjs/authentication";
import type {SafeUser} from "./users.service.js";
import {RatingsService} from "../ratings/ratings.service.js";
import type {UserRatingView} from "../ratings/ratings.service.js";

@Controller('users')
export class UsersController {
    constructor(private readonly ratingsService: RatingsService) {}

    @Get('me')
    me(@CurrentUser() user: SafeUser): SafeUser {
        return user;
    }

    @Get('me/ratings')
    async myRatings(@CurrentUser() user: SafeUser): Promise<UserRatingView[]> {
        return this.ratingsService.getForUser(user.id);
    }
}
