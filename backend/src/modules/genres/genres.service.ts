import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateGenreDto } from './dto/create-genre.dto.js';
import { UpdateGenreDto } from './dto/update-genre.dto.js';

@Injectable()
export class GenresService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll() {
    return this.prisma.genre.findMany({
      include: {
        _count: {
          select: {
            movies: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findOne(id: string) {
    const genre = await this.prisma.genre.findUnique({
      where: { id },
      include: {
        movies: {
          where: { isActive: true },
        },
      },
    });

    if (!genre) {
      throw new NotFoundException('Genre tidak ditemukan.');
    }

    return genre;
  }

  async create(dto: CreateGenreDto) {
    const name = dto.name.trim();

    const existing = await this.prisma.genre.findUnique({
      where: { name },
    });

    if (existing) {
      throw new ConflictException('Genre sudah tersedia.');
    }

    return this.prisma.genre.create({
      data: { name },
    });
  }

  async update(id: string, dto: UpdateGenreDto) {
    const existing = await this.prisma.genre.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException('Genre tidak ditemukan.');
    }

    if (dto.name === undefined) {
      return existing;
    }

    const name = dto.name.trim();

    const duplicate = await this.prisma.genre.findFirst({
      where: {
        name,
        NOT: { id },
      },
    });

    if (duplicate) {
      throw new ConflictException('Nama genre sudah digunakan.');
    }

    return this.prisma.genre.update({
      where: { id },
      data: { name },
    });
  }

  async remove(id: string) {
    const genre = await this.prisma.genre.findUnique({
      where: { id },
      include: {
        _count: {
          select: { movies: true },
        },
      },
    });

    if (!genre) {
      throw new NotFoundException('Genre tidak ditemukan.');
    }

    if (genre._count.movies > 0) {
      throw new ConflictException(
        'Genre tidak dapat dihapus karena masih digunakan oleh film.',
      );
    }

    await this.prisma.genre.delete({
      where: { id },
    });

    return {
      message: 'Genre berhasil dihapus.',
    };
  }
}
