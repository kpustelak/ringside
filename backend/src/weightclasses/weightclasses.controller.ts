import {Body, Controller, Delete, Get, HttpCode, NotFoundException, Param, ParseIntPipe, Patch, Post} from '@nestjs/common';
import {Public} from "@nestjs/authentication";
import {WeightclassesService} from "./weightclasses.service.js";
import type {WeightClassInput, WeightClassView} from "./weightclasses.service.js";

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
    async createWeightClass(@Body() body: WeightClassInput): Promise<WeightClassView> {
        return await this.weightclassesService.createWeightClass(body);
    }

    @Patch(':id')
    async editWeightClass(@Param('id', ParseIntPipe) id: number, @Body() body: Partial<WeightClassInput>): Promise<WeightClassView> {
        return await this.weightclassesService.editWeightClass(id, body);
    }

    @Delete(':id')
    @HttpCode(204)
    async deleteWeightClass(@Param('id', ParseIntPipe) id: number): Promise<void> {
        await this.weightclassesService.deleteWeightClass(id);
    }
}
