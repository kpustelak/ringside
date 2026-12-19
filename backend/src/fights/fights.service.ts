import {BadRequestException, Injectable, NotFoundException} from '@nestjs/common';
import {PrismaService} from "../prisma/prisma.service.js";
import {Prisma} from "../generated/prisma/client.js";
import {FightMethod} from "../generated/prisma/enums.js";
import {mapPrismaError} from "../common/prisma-error.js";
import {parseDate} from "../common/dates.js";
import {PageQuery, Paginated, searchTerms, skipTake} from "../common/pagination.js";

export const FIGHT_SORT_FIELDS = ['date', 'eventName', 'createdAt'] as const;
export type FightSortField = (typeof FIGHT_SORT_FIELDS)[number];
export type SortOrder = 'asc' | 'desc';

export type FightInput = {
    redBoxerId: number;
    blueBoxerId: number;
    eventName: string;
    city?: string | null;
    venue?: string | null;
    date: string;
    rounds: number;
    endRound?: number | null;
    isTitleFight?: boolean;
    winnerId?: number | null;
    method?: FightMethod | null;
};

export type FightListQuery = PageQuery & {
    sort: FightSortField;
    order: SortOrder;
    search?: string;
    weightClassId?: number;
    boxerId?: number;
};

const boxerSummary = {
    select: {id: true, firstName: true, lastName: true, country: true, weightClass: {select: {id: true, name: true}}},
} satisfies Prisma.BoxerDefaultArgs;

const fightInclude = {
    redBoxer: boxerSummary,
    blueBoxer: boxerSummary,
    winner: {select: {id: true, firstName: true, lastName: true}},
} satisfies Prisma.FightInclude;

type FightWithBoxers = Prisma.FightGetPayload<{ include: typeof fightInclude }>;
export type RatingSummary = { average: number | null; count: number };
export type FightView = FightWithBoxers & { rating: RatingSummary };

@Injectable()
export class FightsService {
    constructor(private db: PrismaService) {}

    async getAll(query: FightListQuery): Promise<Paginated<FightView>> {
        const where = this.buildWhere(query);
        const [fights, total] = await this.db.$transaction([
            this.db.fight.findMany({
                where,
                include: fightInclude,
                orderBy: [{[query.sort]: query.order}, {id: query.order}],
                ...skipTake(query),
            }),
            this.db.fight.count({where}),
        ]);
        return {items: await this.withRatings(fights), total, page: query.page, limit: query.limit};
    }

    async getFight(id: number): Promise<FightView> {
        const fight = await this.db.fight.findUnique({where: {id}, include: fightInclude});
        if (!fight) {
            throw new NotFoundException(`Fight ${id} not found`);
        }
        const [view] = await this.withRatings([fight]);
        return view;
    }

    async createFight(input: FightInput): Promise<FightView> {
        try {
            const fight = await this.db.fight.create({data: this.toData(input), include: fightInclude});
            return {...fight, rating: {average: null, count: 0}};
        } catch (e) {
            throw mapPrismaError(e, {P2003: new BadRequestException("Boxer does not exist")});
        }
    }

    async replaceFight(id: number, input: FightInput): Promise<FightView> {
        try {
            const fight = await this.db.fight.update({where: {id}, data: this.toData(input), include: fightInclude});
            const [view] = await this.withRatings([fight]);
            return view;
        } catch (e) {
            throw mapPrismaError(e, {
                P2003: new BadRequestException("Boxer does not exist"),
                P2025: new NotFoundException(`Fight ${id} not found`),
            });
        }
    }

    async deleteFight(id: number): Promise<void> {
        try {
            await this.db.fight.delete({where: {id}});
        } catch (e) {
            throw mapPrismaError(e, {P2025: new NotFoundException(`Fight ${id} not found`)});
        }
    }

    private buildWhere(query: FightListQuery): Prisma.FightWhereInput {
        const conditions: Prisma.FightWhereInput[] = searchTerms(query.search).map(term => ({
            OR: [
                {eventName: {contains: term, mode: 'insensitive'}},
                {redBoxer: {OR: [{firstName: {contains: term, mode: 'insensitive'}}, {lastName: {contains: term, mode: 'insensitive'}}]}},
                {blueBoxer: {OR: [{firstName: {contains: term, mode: 'insensitive'}}, {lastName: {contains: term, mode: 'insensitive'}}]}},
            ],
        }));
        if (query.weightClassId !== undefined) {
            conditions.push({OR: [
                {redBoxer: {weightClassId: query.weightClassId}},
                {blueBoxer: {weightClassId: query.weightClassId}},
            ]});
        }
        if (query.boxerId !== undefined) {
            conditions.push({OR: [{redBoxerId: query.boxerId}, {blueBoxerId: query.boxerId}]});
        }
        return {AND: conditions};
    }

    private async withRatings(fights: FightWithBoxers[]): Promise<FightView[]> {
        const stats = await this.db.rating.groupBy({
            by: ['fightId'],
            where: {fightId: {in: fights.map(fight => fight.id)}},
            _avg: {value: true},
            _count: {_all: true},
        });
        const byFight = new Map(stats.map(stat => [stat.fightId, stat]));
        return fights.map(fight => {
            const stat = byFight.get(fight.id);
            return {...fight, rating: {average: stat?._avg.value ?? null, count: stat?._count._all ?? 0}};
        });
    }

    private toData(input: FightInput) {
        const winnerId = input.winnerId ?? null;
        const method = input.method ?? null;
        const endRound = input.endRound ?? null;
        if (input.redBoxerId === input.blueBoxerId) {
            throw new BadRequestException("A boxer cannot fight themselves");
        }
        if (winnerId !== null && winnerId !== input.redBoxerId && winnerId !== input.blueBoxerId) {
            throw new BadRequestException("winnerId must be one of the fight's boxers");
        }
        if (winnerId !== null && (method === 'DRAW' || method === 'NC')) {
            throw new BadRequestException(`A fight ending in ${method} cannot have a winner`);
        }
        if (method !== null && !Object.values(FightMethod).includes(method)) {
            throw new BadRequestException(`method must be one of ${Object.values(FightMethod).join(', ')}`);
        }
        if (endRound !== null && (!Number.isInteger(endRound) || endRound < 1 || endRound > input.rounds)) {
            throw new BadRequestException("endRound must be a whole number from 1 to rounds");
        }
        return {
            redBoxerId: input.redBoxerId,
            blueBoxerId: input.blueBoxerId,
            eventName: input.eventName,
            city: input.city ?? null,
            venue: input.venue ?? null,
            date: parseDate(input.date, 'date'),
            rounds: input.rounds,
            endRound,
            isTitleFight: input.isTitleFight ?? false,
            winnerId,
            method,
        };
    }
}
