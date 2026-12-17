import {BadRequestException, ConflictException, Injectable, NotFoundException} from '@nestjs/common';
import {PrismaService} from "../prisma/prisma.service.js";
import {Prisma} from "../generated/prisma/client.js";
import {mapPrismaError} from "../common/prisma-error.js";
import {parseDate} from "../common/dates.js";
import {PageQuery, Paginated, searchTerms, skipTake} from "../common/pagination.js";
import {FightsService, FightView} from "../fights/fights.service.js";

export type BoxerInput = {
    firstName: string;
    lastName: string;
    country: string;
    birthDate: string;
    weightClassId?: number | null;
};

export type BoxerListQuery = PageQuery & { search?: string; weightClassId?: number };

const boxerSelect = {
    id: true,
    firstName: true,
    lastName: true,
    country: true,
    birthDate: true,
    createdAt: true,
    weightClass: {select: {id: true, name: true}},
} satisfies Prisma.BoxerSelect;

export type BoxerView = Prisma.BoxerGetPayload<{ select: typeof boxerSelect }>;
export type BoxerRecord = { wins: number; losses: number; draws: number };
export type BoxerProfile = BoxerView & { record: BoxerRecord };

@Injectable()
export class BoxersService {
    constructor(private db: PrismaService, private fights: FightsService) {}

    async getAll(query: BoxerListQuery): Promise<Paginated<BoxerView>> {
        const where: Prisma.BoxerWhereInput = {
            weightClassId: query.weightClassId,
            AND: searchTerms(query.search).map(term => ({
                OR: [
                    {firstName: {contains: term, mode: 'insensitive'}},
                    {lastName: {contains: term, mode: 'insensitive'}},
                ],
            })),
        };
        const [items, total] = await this.db.$transaction([
            this.db.boxer.findMany({
                where,
                select: boxerSelect,
                orderBy: [{lastName: 'asc'}, {firstName: 'asc'}],
                ...skipTake(query),
            }),
            this.db.boxer.count({where}),
        ]);
        return {items, total, page: query.page, limit: query.limit};
    }

    async getBoxer(id: number): Promise<BoxerProfile> {
        const boxer = await this.db.boxer.findUnique({where: {id}, select: boxerSelect});
        if (!boxer) {
            throw new NotFoundException(`Boxer ${id} not found`);
        }
        return {...boxer, record: await this.getRecord(id)};
    }

    async getFights(id: number, page: PageQuery): Promise<Paginated<FightView>> {
        await this.ensureExists(id);
        return this.fights.getAll({...page, boxerId: id, sort: 'date', order: 'desc'});
    }

    async createBoxer(input: BoxerInput): Promise<BoxerView> {
        try {
            return await this.db.boxer.create({data: this.toData(input), select: boxerSelect});
        } catch (e) {
            throw mapPrismaError(e, {
                P2003: new BadRequestException(`Weight class ${input.weightClassId} does not exist`),
            });
        }
    }

    async replaceBoxer(id: number, input: BoxerInput): Promise<BoxerView> {
        try {
            return await this.db.boxer.update({where: {id}, data: this.toData(input), select: boxerSelect});
        } catch (e) {
            throw mapPrismaError(e, {
                P2003: new BadRequestException(`Weight class ${input.weightClassId} does not exist`),
                P2025: new NotFoundException(`Boxer ${id} not found`),
            });
        }
    }

    async deleteBoxer(id: number): Promise<void> {
        await this.ensureExists(id);
        const fights = await this.db.fight.count({where: {OR: [{redBoxerId: id}, {blueBoxerId: id}]}});
        if (fights > 0) {
            throw new ConflictException(`Boxer ${id} has ${fights} fights; delete them first`);
        }
        await this.db.boxer.delete({where: {id}});
    }

    private async getRecord(id: number): Promise<BoxerRecord> {
        const foughtIn: Prisma.FightWhereInput = {OR: [{redBoxerId: id}, {blueBoxerId: id}]};
        const [wins, losses, draws] = await this.db.$transaction([
            this.db.fight.count({where: {winnerId: id}}),
            this.db.fight.count({where: {...foughtIn, winnerId: {not: null}, NOT: {winnerId: id}}}),
            this.db.fight.count({where: {...foughtIn, method: 'DRAW'}}),
        ]);
        return {wins, losses, draws};
    }

    private async ensureExists(id: number): Promise<void> {
        const exists = await this.db.boxer.count({where: {id}});
        if (!exists) {
            throw new NotFoundException(`Boxer ${id} not found`);
        }
    }

    private toData(input: BoxerInput) {
        return {
            firstName: input.firstName,
            lastName: input.lastName,
            country: input.country,
            birthDate: parseDate(input.birthDate, 'birthDate'),
            weightClassId: input.weightClassId ?? null,
        };
    }
}
