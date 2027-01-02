
import {
  Injectable,
  NotFoundException,
  BadGatewayException,
  ServiceUnavailableException,
  BadRequestException,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateMovieDto } from './dto/create-movie.dto.js';
import { UpdateMovieDto } from './dto/update-movie.dto.js';

@Injectable()
export class MoviesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  // ==========================================
  // TMDB API
  // ==========================================

  private async requestTmdb(path: string): Promise<unknown> {
    const token = this.configService.get<string>('TMDB_ACCESS_TOKEN');
    const baseUrl = this.configService.get<string>('TMDB_BASE_URL');

    if (!token || !baseUrl) {
      throw new ServiceUnavailableException(
        'Konfigurasi TMDB belum tersedia.',
      );
    }

    try {
      const response = await fetch(
        `${baseUrl.replace(/\/+$/, '')}${path}`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
          signal: AbortSignal.timeout(10000),
        },
      );

      if (!response.ok) {
        throw new BadGatewayException(
          `TMDB API mengalami kesalahan. Status: ${response.status}`,
        );
      }

      return await response.json();
    } catch (error) {
      if (
        error instanceof BadGatewayException ||
        error instanceof ServiceUnavailableException
      ) {
        throw error;
      }

      throw new BadGatewayException(
        'Tidak dapat terhubung ke layanan TMDB.',
      );
    }
  }

  // ==========================================
  // FILM POPULER TMDB
  // ==========================================

  async getPopular(page = '1') {
    const pageNumber = Math.max(
      1,
      Math.min(500, Number(page) || 1),
    );

    return this.requestTmdb(
      `/movie/popular?language=id-ID&page=${pageNumber}`,
    );
  }

  // ==========================================
  // PENCARIAN FILM TMDB
  // ==========================================

  async searchMovies(query: string, page = '1') {
    const keyword = query?.trim();

    if (!keyword) {
      throw new BadRequestException(
        'Kata kunci pencarian film wajib diisi.',
      );
    }

    const pageNumber = Math.max(
      1,
      Math.min(500, Number(page) || 1),
    );

    return this.requestTmdb(
      `/search/movie?query=${encodeURIComponent(keyword)}&language=id-ID&page=${pageNumber}&include_adult=false`,
    );
  }

  // ==========================================
  // FILTER FILM BERDASARKAN GENRE TMDB
  // ==========================================

  async discoverMovies(genre: string, page = '1') {
    if (!genre || !/^\d+$/.test(genre)) {
      throw new BadRequestException(
        'ID genre film tidak valid.',
      );
    }

    const genreId = Number(genre);

    if (!Number.isSafeInteger(genreId) || genreId <= 0) {
      throw new BadRequestException(
        'ID genre film tidak valid.',
      );
    }

    const pageNumber = Math.max(
      1,
      Math.min(500, Number(page) || 1),
    );

    return this.requestTmdb(
      `/discover/movie?include_adult=false&language=id-ID&page=${pageNumber}&region=ID&sort_by=popularity.desc&with_genres=${genreId}`,
    );
  }

  // ==========================================
  // FILM SEDANG TAYANG
  // ==========================================

  async getNowPlaying() {
    return this.requestTmdb(
      '/movie/now_playing?language=id-ID&page=1&region=ID',
    );
  }

  // ==========================================
  // FILM AKAN DATANG
  // ==========================================

  async getUpcoming() {
    return this.requestTmdb(
      '/movie/upcoming?language=id-ID&page=1&region=ID',
    );
  }

  // ==========================================
  // DETAIL FILM TMDB
  // ==========================================

  async getTmdbMovie(id: string) {
    if (!/^\d+$/.test(id)) {
      throw new BadRequestException(
        'ID film TMDB tidak valid.',
      );
    }

    return this.requestTmdb(
      `/movie/${encodeURIComponent(id)}?language=id-ID&append_to_response=credits,videos`,
    );
  }

  // ==========================================
  // SYNC TMDB TO POSTGRESQL
  // ==========================================

  async syncTmdbMovie(id: string) {
    if (!/^\d+$/.test(id)) {
      throw new NotFoundException(
        'ID film TMDB tidak valid.',
      );
    }

    const rawMovie = await this.getTmdbMovie(id);

    const movie = rawMovie as {
      id: number;
      title: string;
      overview: string;
      poster_path: string | null;
      backdrop_path: string | null;
      runtime: number | null;
      release_date: string;
      original_language: string;
    };

    if (!movie.id || !movie.title) {
      throw new NotFoundException(
        'Data film TMDB tidak ditemukan.',
      );
    }

    const data = {
      title: movie.title,
      synopsis: movie.overview || 'Sinopsis belum tersedia.',
      posterUrl: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : undefined,
      backdropUrl: movie.backdrop_path
        ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
        : undefined,
      duration: movie.runtime ?? 1,
      releaseDate: movie.release_date
        ? new Date(movie.release_date)
        : undefined,
      
    };

    const result = await this.prisma.movie.upsert({
      where: {
        tmdbId: movie.id,
      },
      create: {
        tmdbId: movie.id,
        ...data,
      },
      update: data,
    });

    return {
      message: 'Film berhasil disinkronkan ke SANFLIX.',
      movie: result,
    };
  }

  // ==========================================
  // MOVIES DATABASE - POSTGRESQL
  // ==========================================

  async findAll() {
    return this.prisma.movie.findMany({
      include: {
        genres: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const movie = await this.prisma.movie.findUnique({
      where: { id },
      include: {
        genres: true,
      },
    });

    if (!movie) {
      throw new NotFoundException(
        'Film tidak ditemukan.',
      );
    }

    return movie;
  }

  // ==========================================
  // TAMBAH FILM
  // ==========================================

  async create(dto: CreateMovieDto) {
    return this.prisma.movie.create({
      data: {
        tmdbId: dto.tmdbId,
        title: dto.title,
        synopsis: dto.synopsis,
        posterUrl: dto.posterPath,
        backdropUrl: dto.backdropPath,
        duration: dto.duration,
        releaseDate: dto.releaseDate
          ? new Date(dto.releaseDate)
          : undefined,
        
      },
    });
  }

  // ==========================================
  // UPDATE FILM
  // ==========================================

  async update(id: string, dto: UpdateMovieDto) {
    await this.findOne(id);

    return this.prisma.movie.update({
      where: { id },
      data: {
        tmdbId: dto.tmdbId,
        title: dto.title,
        synopsis: dto.synopsis,
        posterUrl: dto.posterPath,
        backdropUrl: dto.backdropPath,
        duration: dto.duration,
        releaseDate: dto.releaseDate
          ? new Date(dto.releaseDate)
          : undefined,
        
      },
    });
  }

  // ==========================================
  // HAPUS FILM
  // ==========================================

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.movie.delete({
      where: { id },
    });
  }
}




