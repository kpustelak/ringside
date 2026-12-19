import {Body, Controller, DefaultValuePipe, Delete, Get, HttpCode, Param, ParseIntPipe, Post, Put, Query, UseGuards} from '@nestjs/common';
import {Public} from "@nestjs/authentication";
import {BoxersService} from "./boxers.service.js";
import type {BoxerInput, BoxerProfile, BoxerView} from "./boxers.service.js";
import type {FightView} from "../fights/fights.service.js";
import {toPageQuery} from "../common/pagination.js";
import type {Paginated} from "../common/pagination.js";
import {Roles} from "../auth/roles.decorator.js";
import {RolesGuard} from "../auth/roles.guard.js";
import {Role} from "../generated/prisma/enums.js";

@UseGuards(RolesGuard)
@Controller('boxers')
export class BoxersController {
    constructor(private readonly boxersService: BoxersService) {}

    @Public()
    @Get()
    async getAll(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
        @Query('search') search?: string,
        @Query('weightClassId', new ParseIntPipe({optional: true})) weightClassId?: number,
    ): Promise<Paginated<BoxerView>> {
        return this.boxersService.getAll({...toPageQuery(page, limit), search, weightClassId});
    }

    @Public()
    @Get(':id')
    async getById(@Param('id', ParseIntPipe) id: number): Promise<BoxerProfile> {
        return this.boxersService.getBoxer(id);
    }

    @Public()
    @Get(':id/fights')
    async getFights(
        @Param('id', ParseIntPipe) id: number,
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number,
    ): Promise<Paginated<FightView>> {
        return this.boxersService.getFights(id, toPageQuery(page, limit));
    }

    @Post()
    @Roles(Role.ADMIN)
    async create(@Body() body: BoxerInput): Promise<BoxerView> {
        return this.boxersService.createBoxer(body);
    }

    @Put(':id')
    @Roles(Role.ADMIN)
    async replace(@Param('id', ParseIntPipe) id: number, @Body() body: BoxerInput): Promise<BoxerView> {
        return this.boxersService.replaceBoxer(id, body);
    }

    @Delete(':id')
    @Roles(Role.ADMIN)
    @HttpCode(204)
    async delete(@Param('id', ParseIntPipe) id: number): Promise<void> {
        await this.boxersService.deleteBoxer(id);
    }
}
