import {Controller, Get} from '@nestjs/common';
import {CurrentUser} from "@nestjs/authentication";
import type {SafeUser} from "./users.service.js";

@Controller('users')
export class UsersController {
    @Get('me')
    me(@CurrentUser() user: SafeUser): SafeUser {
        return user;
    }
}
