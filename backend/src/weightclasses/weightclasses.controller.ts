import {Body, Controller, Delete, Get, HttpCode, NotFoundException, Param, ParseIntPipe, Patch, Post, UseGuards} from '@nestjs/common';
import {Public} from "@nestjs/authentication";
import {WeightclassesService} from "./weightclasses.service.js";
import type {WeightClassInput, WeightClassView} from "./weightclasses.service.js";
import {Roles} from "../auth/roles.decorator.js";
import {RolesGuard} from "../auth/roles.guard.js";
import {Role} from "../generated/prisma/enums.js";

@UseGuards(RolesGuard)
@Controller('weight-classes')
export class WeightclassesController {
    constructor(private readonly weightclassesService: WeightclassesService) {}

    @Public()
    @Get()
    async get(): Promise<WeightClassView[]>{
        return this.weightclassesService.getAll();
    }

    @Public()
    @Get(':id')
    async getById(@Param('id', ParseIntPipe) id: number): Promise<WeightClassView> {
        const weightClass = await this.weightclassesService.getWeightClass(id);
        if (!weightClass) {
            throw new NotFoundException(`Weight class ${id} not found`);
        }
        return weightClass;
    }

    @Post()
    @Roles(Role.ADMIN)
    async createWeightClass(@Body() body: WeightClassInput): Promise<WeightClassView> {
        return await this.weightclassesService.createWeightClass(body);
    }

    @Patch(':id')
    @Roles(Role.ADMIN)
    async editWeightClass(@Param('id', ParseIntPipe) id: number, @Body() body: Partial<WeightClassInput>): Promise<WeightClassView> {
        return await this.weightclassesService.editWeightClass(id, body);
    }

    @Delete(':id')
    @Roles(Role.ADMIN)
    @HttpCode(204)
    async deleteWeightClass(@Param('id', ParseIntPipe) id: number): Promise<void> {
        await this.weightclassesService.deleteWeightClass(id);
    }
}
