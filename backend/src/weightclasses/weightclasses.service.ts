import {ConflictException, Injectable, NotFoundException} from '@nestjs/common';
import {PrismaService} from "../prisma/prisma.service.js";
import {WeightClass} from "../generated/prisma/client.js";
import {mapPrismaError} from "../common/prisma-error.js";

export type WeightClassView = Omit<WeightClass, 'limitKg'> & { limitKg: number | null };
export type WeightClassInput = { name: string; limitKg?: number | null };

const toView = (weightClass: WeightClass): WeightClassView => ({
    ...weightClass,
    limitKg: weightClass.limitKg === null ? null : weightClass.limitKg.toNumber(),
});

@Injectable()
export class WeightclassesService {
    constructor(private db: PrismaService){}

    async getAll(): Promise<WeightClassView[]> {
        const weightClasses = await this.db.weightClass.findMany({
            orderBy: {limitKg: {sort: 'asc', nulls: 'last'}},
        });
        return weightClasses.map(toView);
    }

    async getWeightClass(id: number): Promise<WeightClassView | null> {
        const weightClass = await this.db.weightClass.findUnique({where: {id}});
        return weightClass ? toView(weightClass) : null;
    }

    async createWeightClass(input: WeightClassInput): Promise<WeightClassView> {
        try {
            return toView(await this.db.weightClass.create({data: input}));
        } catch (e) {
            throw mapPrismaError(e, {
                P2002: new ConflictException(`Weight class "${input.name}" already exists`),
            });
        }
    }

    async editWeightClass(id: number, input: Partial<WeightClassInput>): Promise<WeightClassView> {
        try {
            return toView(await this.db.weightClass.update({where: {id}, data: input}));
        } catch (e) {
            throw mapPrismaError(e, {
                P2002: new ConflictException(`Weight class "${input.name}" already exists`),
                P2025: new NotFoundException(`Weight class ${id} not found`),
            });
        }
    }

    async deleteWeightClass(id: number): Promise<void> {
        try {
            await this.db.weightClass.delete({where: {id}});
        } catch (e) {
            throw mapPrismaError(e, {P2025: new NotFoundException(`Weight class ${id} not found`)});
        }
    }
}
