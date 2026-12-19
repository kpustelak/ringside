import {BadRequestException, Body, Controller, DefaultValuePipe, Delete, Get, HttpCode, Param, ParseIntPipe, Post, Put, Query, UseGuards} from '@nestjs/common';
import {Public} from "@nestjs/authentication";
import {FIGHT_SORT_FIELDS, FightsService} from "./fights.service.js";
import type {FightInput, FightSortField, FightView, SortOrder} from "./fights.service.js";
import {toPageQuery} from "../common/pagination.js";
import type {Paginated} from "../common/pagination.js";
import {Roles} from "../auth/roles.decorator.js";
import {RolesGuard} from "../auth/roles.guard.js";
import {Role} from "../generated/prisma/enums.js";

@UseGuards(RolesGuard)
@Controller('fights')
export class FightsController {
    constructor(private readonly fightsService: FightsService) {}

    @Public()
    @Get()
    async getAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
        @Query('sort', new DefaultValuePipe('date')) sort: string,
        @Query('order', new DefaultValuePipe('desc')) order: string,
        @Query('search') search?: string,
        @Query('weightClassId', new ParseIntPipe({optional: true})) weightClassId?: number,
    ): Promise<Paginated<FightView>> {
        if (!FIGHT_SORT_FIELDS.includes(sort as FightSortField)) {
            throw new BadRequestException(`sort must be one of ${FIGHT_SORT_FIELDS.join(', ')}`);
        }
        if (order !== 'asc' && order !== 'desc') {
            throw new BadRequestException("order must be asc or desc");
        }
        return this.fightsService.getAll({
            ...toPageQuery(page, limit),
            sort: sort as FightSortField,
            order: order as SortOrder,
            search,
            weightClassId,
        });
    }

    @Public()
    @Get(':id')
    async getById(@Param('id', ParseIntPipe) id: number): Promise<FightView> {
        return this.fightsService.getFight(id);
    }

    @Post()
    @Roles(Role.ADMIN)
    async create(@Body() body: FightInput): Promise<FightView> {
        return this.fightsService.createFight(body);
    }

    @Put(':id')
    @Roles(Role.ADMIN)
    async replace(@Param('id', ParseIntPipe) id: number, @Body() body: FightInput): Promise<FightView> {
        return this.fightsService.replaceFight(id, body);
    }

    @Delete(':id')
    @Roles(Role.ADMIN)
    @HttpCode(204)
    async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
        await this.fightsService.deleteFight(id);
    }
}
