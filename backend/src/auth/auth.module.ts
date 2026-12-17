import { Module } from '@nestjs/common';
import {UsersModule} from "../users/users.module.js";
import {SessionAuth} from "./session-auth.provider.js";
import {AuthenticationModule} from "@nestjs/authentication";
import { AuthController } from './auth.controller.js';

@Module({
    imports: [UsersModule, AuthenticationModule.forRoot({session : {trustedOrigins : ['http://localhost:5173']}})],
    providers: [SessionAuth],
    controllers: [AuthController]
})
export class AuthModule {}
