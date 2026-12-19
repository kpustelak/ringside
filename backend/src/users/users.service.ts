import {ConflictException, Injectable} from '@nestjs/common';
import {Prisma, User} from "../generated/prisma/client.js";
import {PrismaService} from "../prisma/prisma.service.js";

export type SafeUser = Omit<User, 'password'>

@Injectable()
export class UsersService {
    constructor(private db: PrismaService){}

    async findById(id: number): Promise<SafeUser | null> {
        return await this.db.user.findUnique({where : {id}, omit : {password : true}})
    }

    async findByEmail(email: string): Promise<User | null> {
        return await this.db.user.findUnique({where: {email}});
    }

    async create(email: string, username: string, passwordHash: string): Promise<SafeUser> {
        try {
            return await this.db.user.create({data: {email, username, password: passwordHash}, omit: {password: true}});
        } catch (e) {
            if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
                throw new ConflictException("Email or username is already taken");
            }
            throw e;
        }
    }
}
