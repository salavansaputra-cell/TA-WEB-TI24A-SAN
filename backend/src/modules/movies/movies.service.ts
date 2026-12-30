import {
  BadGatewayException,
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateMovieDto } from './dto/create-movie.dto.js';
import { UpdateMovieDto } from './dto/update-movie.dto.js';

interface TmdbGenre {
  id: number;
  name: string;
}

export interface TmdbMovie {
  id: number;
  title: string;
  overview?: string;
  poster_path?: string | null;
  backdrop_path?: string | null;
  runtime?: number | null;
  release_date?: string;
  genres?: TmdbGenre[];
}

@Injectable()
export class MoviesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  // ==========================================
  // TMDB REQUEST
  // ==========================================

  private async requestTmdb<T>(path: string): Promise<T> {
    const token = this.configService.get<string>(
      'TMDB_ACCESS_TOKEN',
    );

    const baseUrl =
      this.configService.get<string>('TMDB_BASE_URL') ||
      'https://api.themoviedb.org/3';

    if (!token) {
      throw new ServiceUnavailableException(
        'Token TMDB belum dikonfigurasi.',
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
          `TMDB mengalami kesalahan. Status: ${response.status}`,
        );
      }

      return (await response.json()) as T;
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

  private normalizePage(page?: string): number {
    const value = Number(page || 1);

    if (!Number.isInteger(value) || value < 1) {
      return 1;
    }

    return Math.min(value, 500);
  }

  // ==========================================
  // TMDB: FILM POPULER
  // ==========================================

  async getPopular(page?: string) {
    const pageNumber = this.normalizePage(page);

    return this.requestTmdb(
      `/movie/popular?language=id-ID&page=${pageNumber}`,
    );
  }

  // ==========================================
  // TMDB: PENCARIAN FILM
  // ==========================================

  async searchMovies(query: string, page?: string) {
    const keyword = query?.trim();

    if (!keyword) {
      throw new BadRequestException(
        'Kata kunci pencarian film wajib diisi.',
      );
    }

    const pageNumber = this.normalizePage(page);

    return this.requestTmdb(
      `/search/movie?query=${encodeURIComponent(keyword)}&language=id-ID&page=${pageNumber}&include_adult=false`,
    );
  }

  // ==========================================
  // TMDB: FILTER GENRE
  // ==========================================

  async discoverMovies(genre: string, page?: string) {
    if (!genre || !/^\d+$/.test(genre)) {
      throw new BadRequestException(
        'ID genre TMDB tidak valid.',
      );
    }

    const genreId = Number(genre);

    if (!Number.isSafeInteger(genreId) || genreId <= 0) {
      throw new BadRequestException(
        'ID genre TMDB tidak valid.',
      );
    }

    const pageNumber = this.normalizePage(page);

    return this.requestTmdb(
      `/discover/movie?include_adult=false&language=id-ID&page=${pageNumber}&region=ID&sort_by=popularity.desc&with_genres=${genreId}`,
    );
  }

  // ==========================================
  // TMDB: FILM SEDANG TAYANG
  // ==========================================

  async getNowPlaying() {
    return this.requestTmdb(
      '/movie/now_playing?language=id-ID&page=1&region=ID',
    );
  }

  // ==========================================
  // TMDB: FILM MENDATANG
  // ==========================================

  async getUpcoming() {
    return this.requestTmdb(
      '/movie/upcoming?language=id-ID&page=1&region=ID',
    );
  }

  // ==========================================
  // TMDB: DETAIL FILM
  // ==========================================

  async getTmdbMovie(id: string) {
    if (!/^\d+$/.test(id)) {
      throw new BadRequestException(
        'ID film TMDB tidak valid.',
      );
    }

    return this.requestTmdb<TmdbMovie>(
      `/movie/${encodeURIComponent(id)}?language=id-ID&append_to_response=credits,videos`,
    );
  }

  // ==========================================
  // TMDB: SINKRONISASI KE DATABASE
  // ==========================================

  async syncTmdbMovie(id: string) {
    if (!/^\d+$/.test(id)) {
      throw new BadRequestException(
        'ID film TMDB tidak valid.',
      );
    }

    const movie = await this.getTmdbMovie(id);

    if (!movie.id || !movie.title) {
      throw new NotFoundException(
        'Data film TMDB tidak ditemukan.',
      );
    }

    // Genre TMDB disesuaikan dengan tabel Genre TA.
    const genreRecords = await Promise.all(
      (movie.genres ?? []).map((genre) =>
        this.prisma.genre.upsert({
          where: {
            name: genre.name,
          },
          create: {
            name: genre.name,
          },
          update: {},
        }),
      ),
    );

    const releaseDate =
      movie.release_date &&
      !Number.isNaN(Date.parse(movie.release_date))
        ? new Date(movie.release_date)
        : null;

    const posterUrl = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : null;

    const backdropUrl = movie.backdrop_path
      ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
      : null;

    const duration =
      movie.runtime && movie.runtime > 0
        ? movie.runtime
        : 1;

    const genreIds = genreRecords.map(
      (genre) => ({ id: genre.id }),
    );

    const result = await this.prisma.movie.upsert({
      where: {
        tmdbId: movie.id,
      },
      create: {
        tmdbId: movie.id,
        title: movie.title,
        synopsis:
          movie.overview || 'Sinopsis belum tersedia.',
        posterUrl,
        backdropUrl,
        duration,
        releaseDate,
        genres: {
          connect: genreIds,
        },
      },
      update: {
        title: movie.title,
        synopsis:
          movie.overview || 'Sinopsis belum tersedia.',
        posterUrl,
        backdropUrl,
        duration,
        releaseDate,
        genres: {
          set: genreIds,
        },
      },
      include: {
        genres: true,
      },
    });

    return {
      message: 'Film berhasil disinkronkan ke SANFLIX.',
      movie: result,
    };
  }

  // ==========================================
  // DATABASE: DAFTAR FILM
  // ==========================================

  async findAll() {
    return this.prisma.movie.findMany({
      where: {
        isActive: true,
      },
      include: {
        genres: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // ==========================================
  // DATABASE: DETAIL FILM
  // ==========================================

  async findOne(id: string) {
    const movie = await this.prisma.movie.findFirst({
      where: {
        id,
        isActive: true,
      },
      include: {
        genres: true,
        _count: {
          select: {
            showtimes: true,
          },
        },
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
  // DATABASE: TAMBAH FILM
  // ==========================================

  async create(dto: CreateMovieDto) {
    if (dto.tmdbId !== undefined) {
      const existingMovie =
        await this.prisma.movie.findUnique({
          where: {
            tmdbId: dto.tmdbId,
          },
        });

      if (existingMovie) {
        throw new ConflictException(
          'ID TMDB sudah digunakan.',
        );
      }
    }

    const genreIds = dto.genreIds ?? [];

    await this.validateGenres(genreIds);

    const {
      genreIds: _genreIds,
      releaseDate,
      ...movieData
    } = dto;

    return this.prisma.movie.create({
      data: {
        ...movieData,
        ...(releaseDate !== undefined
          ? {
              releaseDate: releaseDate
                ? new Date(releaseDate)
                : null,
            }
          : {}),
        genres: {
          connect: genreIds.map((genreId) => ({
            id: genreId,
          })),
        },
      },
      include: {
        genres: true,
      },
    });
  }

  // ==========================================
  // DATABASE: UPDATE FILM
  // ==========================================

  async update(
    id: string,
    dto: UpdateMovieDto,
  ) {
    const existingMovie =
      await this.prisma.movie.findUnique({
        where: { id },
      });

    if (!existingMovie) {
      throw new NotFoundException(
        'Film tidak ditemukan.',
      );
    }

    if (dto.tmdbId !== undefined) {
      const duplicateMovie =
        await this.prisma.movie.findFirst({
          where: {
            tmdbId: dto.tmdbId,
            NOT: { id },
          },
        });

      if (duplicateMovie) {
        throw new ConflictException(
          'ID TMDB sudah digunakan film lain.',
        );
      }
    }

    if (dto.genreIds !== undefined) {
      await this.validateGenres(dto.genreIds);
    }

    const {
      genreIds,
      releaseDate,
      ...movieData
    } = dto;

    return this.prisma.movie.update({
      where: { id },
      data: {
        ...movieData,
        ...(releaseDate !== undefined
          ? {
              releaseDate: releaseDate
                ? new Date(releaseDate)
                : null,
            }
          : {}),
        ...(genreIds !== undefined
          ? {
              genres: {
                set: genreIds.map((genreId) => ({
                  id: genreId,
                })),
              },
            }
          : {}),
      },
      include: {
        genres: true,
      },
    });
  }

  // ==========================================
  // DATABASE: NONAKTIFKAN FILM
  // ==========================================

  async remove(id: string) {
    const movie = await this.prisma.movie.findUnique({
      where: { id },
    });

    if (!movie) {
      throw new NotFoundException(
        'Film tidak ditemukan.',
      );
    }

    if (!movie.isActive) {
      throw new ConflictException(
        'Film sudah dinonaktifkan.',
      );
    }

    await this.prisma.movie.update({
      where: { id },
      data: {
        isActive: false,
      },
    });

    return {
      message: 'Film berhasil dinonaktifkan.',
    };
  }

  // ==========================================
  // VALIDASI GENRE
  // ==========================================

  private async validateGenres(
    genreIds: string[],
  ): Promise<void> {
    if (genreIds.length === 0) {
      return;
    }

    const count = await this.prisma.genre.count({
      where: {
        id: {
          in: genreIds,
        },
      },
    });

    if (count !== genreIds.length) {
      throw new NotFoundException(
        'Satu atau beberapa genre tidak ditemukan.',
      );
    }
  }
}