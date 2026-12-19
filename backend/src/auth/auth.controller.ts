import {BadRequestException, Body, Controller, HttpCode, Post, UnauthorizedException} from '@nestjs/common';
import {PasswordHasher, Public, SignInService} from "@nestjs/authentication";
import {SafeUser, UsersService} from "../users/users.service.js";

type Credentials = { email: string; password: string };

@Controller('auth')
export class AuthController {
    constructor(
        private readonly users: UsersService,
        private readonly hasher: PasswordHasher,
        private readonly sessions: SignInService,
    ) {}

    @Public()
    @Post('register')
    async register(@Body() body: Credentials): Promise<SafeUser> {
        const {email, password} = this.parseCredentials(body);
        const passwordHash = await this.hasher.hash(password);
        const user = await this.users.create(email, passwordHash);
        await this.sessions.signIn(String(user.id));
        return user;
    }

    @Public()
    @Post('login')
    @HttpCode(200)
    async login(@Body() body: Credentials): Promise<SafeUser> {
        const {email, password} = this.parseCredentials(body);
        const user = await this.users.findByEmail(email);
        const valid = await this.hasher.verify(password, user?.password);
        if (!user || !valid) {
            throw new UnauthorizedException("Invalid email or password");
        }
        await this.sessions.signIn(String(user.id));
        const {password: _, ...safeUser} = user;
        return safeUser;
    }

    @Post('logout')
    @HttpCode(204)
    async logout(): Promise<void> {
        await this.sessions.signOut();
    }

    private parseCredentials(body: Credentials | undefined): Credentials {
        if (typeof body?.email !== 'string' || typeof body?.password !== 'string' || !body.email || !body.password) {
            throw new BadRequestException("Email and password are required");
        }
        return {email: body.email.trim().toLowerCase(), password: body.password};
    }
}
