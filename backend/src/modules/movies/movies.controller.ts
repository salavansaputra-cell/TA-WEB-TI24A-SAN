import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';

import { MoviesService } from './movies.service.js';
import { CreateMovieDto } from './dto/create-movie.dto.js';
import { UpdateMovieDto } from './dto/update-movie.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  // TMDB ENDPOINTS

  @Get('popular')
  getPopular(@Query('page') page?: string) {
    return this.moviesService.getPopular(page);
  }

  @Get('search')
  searchMovies(
    @Query('query') query: string,
    @Query('page') page?: string,
  ) {
    return this.moviesService.searchMovies(query, page);
  }

  @Get('discover')
  discoverMovies(
    @Query('genre') genre: string,
    @Query('page') page?: string,
  ) {
    return this.moviesService.discoverMovies(genre, page);
  }

  @Get('now-playing')
  getNowPlaying() {
    return this.moviesService.getNowPlaying();
  }

  @Get('upcoming')
  getUpcoming() {
    return this.moviesService.getUpcoming();
  }

  @Get('tmdb/:id')
  getTmdbMovie(@Param('id') id: string) {
    return this.moviesService.getTmdbMovie(id);
  }

  @Post('sync-tmdb/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  syncTmdbMovie(@Param('id') id: string) {
    return this.moviesService.syncTmdbMovie(id);
  }

  // POSTGRESQL ENDPOINTS

  @Get()
  findAll() {
    return this.moviesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.moviesService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  create(@Body() dto: CreateMovieDto) {
    return this.moviesService.create(dto);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateMovieDto,
  ) {
    return this.moviesService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  remove(@Param('id') id: string) {
    return this.moviesService.remove(id);
  }
}
