import {BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException} from '@nestjs/common';
import {PrismaService} from "../prisma/prisma.service.js";
import {Prisma} from "../generated/prisma/client.js";
import {mapPrismaError} from "../common/prisma-error.js";
import type {SafeUser} from "../users/users.service.js";

export const MIN_RATING = 1;
export const MAX_RATING = 5;
export const MAX_COMMENT_LENGTH = 500;

export type RatingInput = { value: number; comment?: string | null };

const ratingSelect = {
    id: true,
    userId: true,
    user: {select: {id: true, username: true}},
    fightId: true,
    value: true,
    comment: true,
    createdAt: true,
} satisfies Prisma.RatingSelect;

const fightSummary = {
    select: {
        id: true,
        eventName: true,
        date: true,
        redBoxer: {select: {id: true, firstName: true, lastName: true}},
        blueBoxer: {select: {id: true, firstName: true, lastName: true}},
    },
} satisfies Prisma.FightDefaultArgs;

export type RatingView = Prisma.RatingGetPayload<{ select: typeof ratingSelect }>;
export type UserRatingView = Prisma.RatingGetPayload<{ select: typeof ratingSelect & { fight: typeof fightSummary } }>;

@Injectable()
export class RatingsService {
    constructor(private db: PrismaService) {}

    async getForFight(fightId: number): Promise<RatingView[]> {
        const fight = await this.db.fight.count({where: {id: fightId}});
        if (!fight) {
            throw new NotFoundException(`Fight ${fightId} not found`);
        }
        return this.db.rating.findMany({where: {fightId}, select: ratingSelect, orderBy: {createdAt: 'desc'}});
    }

    async getForUser(userId: number): Promise<UserRatingView[]> {
        return this.db.rating.findMany({
            where: {userId},
            select: {...ratingSelect, fight: fightSummary},
            orderBy: {createdAt: 'desc'},
        });
    }

    async create(userId: number, fightId: number, input: RatingInput): Promise<RatingView> {
        const comment = input.comment?.trim() || null;
        if (!Number.isInteger(input.value) || input.value < MIN_RATING || input.value > MAX_RATING) {
            throw new BadRequestException(`value must be a whole number from ${MIN_RATING} to ${MAX_RATING}`);
        }
        if (comment !== null && comment.length > MAX_COMMENT_LENGTH) {
            throw new BadRequestException(`comment can be at most ${MAX_COMMENT_LENGTH} characters`);
        }
        try {
            return await this.db.rating.create({data: {userId, fightId, value: input.value, comment}, select: ratingSelect});
        } catch (e) {
            throw mapPrismaError(e, {
                P2002: new ConflictException(`You have already rated fight ${fightId}`),
                P2003: new NotFoundException(`Fight ${fightId} not found`),
            });
        }
    }

    async delete(id: number, user: SafeUser): Promise<void> {
        const rating = await this.db.rating.findUnique({where: {id}, select: {userId: true}});
        if (!rating) {
            throw new NotFoundException(`Rating ${id} not found`);
        }
        if (rating.userId !== user.id && user.role !== 'ADMIN') {
            throw new ForbiddenException("You can only delete your own ratings");
        }
        await this.db.rating.delete({where: {id}});
    }
}
