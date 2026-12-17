import {Injectable} from "@nestjs/common";
import {AuthenticationRegistry, SessionCookieProvider, SessionRecord} from "@nestjs/authentication";
import {SafeUser, UsersService} from "../users/users.service.js";

@Injectable()
export class SessionAuth extends SessionCookieProvider<SafeUser>{
    constructor(
        private readonly userService: UsersService,
        registry: AuthenticationRegistry
    ) {
        super();
        registry.registerProvider(this);
    }

    validate(session: SessionRecord) :Promise<SafeUser | null> {
        return this.userService.findById(Number(session.userId));
    }
}