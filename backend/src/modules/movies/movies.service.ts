
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateMovieDto } from './dto/create-movie.dto.js';
import { UpdateMovieDto } from './dto/update-movie.dto.js';

@Injectable()
export class MoviesService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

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

  async create(dto: CreateMovieDto) {
    if (dto.tmdbId !== undefined) {
      const existingMovie = await this.prisma.movie.findUnique({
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
          ? { releaseDate: releaseDate ? new Date(releaseDate) : null }
          : {}),
        genres: {
          connect: genreIds.map((id) => ({ id })),
        },
      },
      include: {
        genres: true,
      },
    });
  }

  async update(
    id: string,
    dto: UpdateMovieDto,
  ) {
    const existingMovie = await this.prisma.movie.findUnique({
      where: { id },
    });

    if (!existingMovie) {
      throw new NotFoundException(
        'Film tidak ditemukan.',
      );
    }

    if (dto.tmdbId !== undefined) {
      const duplicateMovie = await this.prisma.movie.findFirst({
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
          ? { releaseDate: releaseDate ? new Date(releaseDate) : null }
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
