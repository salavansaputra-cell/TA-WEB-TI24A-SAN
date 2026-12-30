import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { MoviesService } from './movies.service.js';
import { CreateMovieDto } from './dto/create-movie.dto.js';
import { UpdateMovieDto } from './dto/update-movie.dto.js';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('movies')
export class MoviesController {
  constructor(
    private readonly moviesService: MoviesService,
  ) {}

  // TMDB: film populer
  @Get('popular')
  getPopular(@Query('page') page?: string) {
    return this.moviesService.getPopular(page);
  }

  // TMDB: pencarian film
  @Get('search')
  searchMovies(
    @Query('query') query: string,
    @Query('page') page?: string,
  ) {
    return this.moviesService.searchMovies(query, page);
  }

  // TMDB: film berdasarkan genre
  @Get('discover')
  discoverMovies(
    @Query('genre') genre: string,
    @Query('page') page?: string,
  ) {
    return this.moviesService.discoverMovies(genre, page);
  }

  // TMDB: film sedang tayang
  @Get('now-playing')
  getNowPlaying() {
    return this.moviesService.getNowPlaying();
  }

  // TMDB: film mendatang
  @Get('upcoming')
  getUpcoming() {
    return this.moviesService.getUpcoming();
  }

  // TMDB: detail film
  @Get('tmdb/:id')
  getTmdbMovie(@Param('id') id: string) {
    return this.moviesService.getTmdbMovie(id);
  }

  // TMDB: sinkronisasi film ke database (ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Post('sync-tmdb/:id')
  syncTmdbMovie(@Param('id') id: string) {
    return this.moviesService.syncTmdbMovie(id);
  }

  // DATABASE: daftar film
  @Get()
  findAll() {
    return this.moviesService.findAll();
  }

  // DATABASE: detail film
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.moviesService.findOne(id);
  }

  // DATABASE: tambah film (ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Post()
  create(@Body() dto: CreateMovieDto) {
    return this.moviesService.create(dto);
  }

  // DATABASE: update film (ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateMovieDto,
  ) {
    return this.moviesService.update(id, dto);
  }

  // DATABASE: nonaktifkan film (ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.moviesService.remove(id);
  }
}