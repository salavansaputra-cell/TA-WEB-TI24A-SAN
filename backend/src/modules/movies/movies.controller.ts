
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
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  // ==========================================
  // TMDB ENDPOINTS
  // ==========================================

  // Mengambil film populer berdasarkan halaman TMDB
  @Get('popular')
  getPopular(@Query('page') page?: string) {
    return this.moviesService.getPopular(page);
  }

  // Mencari film berdasarkan judul melalui TMDB
  @Get('search')
  searchMovies(
    @Query('query') query: string,
    @Query('page') page?: string,
  ) {
    return this.moviesService.searchMovies(query, page);
  }

  // Mengambil film berdasarkan genre melalui TMDB
  @Get('discover')
  discoverMovies(
    @Query('genre') genre: string,
    @Query('page') page?: string,
  ) {
    return this.moviesService.discoverMovies(genre, page);
  }

  // Mengambil film yang sedang tayang
  @Get('now-playing')
  getNowPlaying() {
    return this.moviesService.getNowPlaying();
  }

  // Mengambil film yang akan datang
  @Get('upcoming')
  getUpcoming() {
    return this.moviesService.getUpcoming();
  }

  // Mengambil detail film dari TMDB
  @Get('tmdb/:id')
  getTmdbMovie(@Param('id') id: string) {
    return this.moviesService.getTmdbMovie(id);
  }

  // Sinkronisasi film TMDB ke database SANFLIX (ADMIN)
  @Post('sync-tmdb/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  syncTmdbMovie(@Param('id') id: string) {
    return this.moviesService.syncTmdbMovie(id);
  }

  // ==========================================
  // POSTGRESQL ENDPOINTS
  // ==========================================

  // Mengambil semua film dari database SANFLIX
  @Get()
  findAll() {
    return this.moviesService.findAll();
  }

  // Mengambil detail film dari database SANFLIX
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.moviesService.findOne(id);
  }

  // Menambahkan film (ADMIN)
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  create(@Body() dto: CreateMovieDto) {
    return this.moviesService.create(dto);
  }

  // Memperbarui film (ADMIN)
  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateMovieDto,
  ) {
    return this.moviesService.update(id, dto);
  }

  // Menghapus film (ADMIN)
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  remove(@Param('id') id: string) {
    return this.moviesService.remove(id);
  }
}

