import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { SeatsService } from './seats.service.js';
import { CreateSeatDto } from './dto/create-seat.dto.js';
import { UpdateSeatDto } from './dto/update-seat.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('seats')
export class SeatsController {
  constructor(
    private readonly seatsService: SeatsService,
  ) {}

  @Get()
  findAll() {
    return this.seatsService.findAll();
  }

  @Get('studio/:studioId')
  findByStudio(
    @Param('studioId') studioId: string,
  ) {
    return this.seatsService.findByStudio(studioId);
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.seatsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Post()
  create(
    @Body() dto: CreateSeatDto,
  ) {
    return this.seatsService.create(dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateSeatDto,
  ) {
    return this.seatsService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Delete(':id')
  remove(
    @Param('id') id: string,
  ) {
    return this.seatsService.remove(id);
  }
}