import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateGenreDto } from './dto/create-genre.dto.js';
import { UpdateGenreDto } from './dto/update-genre.dto.js';

@Injectable()
export class GenresService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // ==========================================
  // MENGAMBIL SEMUA GENRE
  // ==========================================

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

  // ==========================================
  // MENGAMBIL DETAIL GENRE
  // ==========================================

  async findOne(id: string) {
    const genre = await this.prisma.genre.findUnique({
      where: { id },
      include: {
        movies: true,
      },
    });

    if (!genre) {
      throw new NotFoundException(
        'Genre tidak ditemukan.',
      );
    }

    return genre;
  }

  // ==========================================
  // MENAMBAHKAN GENRE
  // ==========================================

  async create(dto: CreateGenreDto) {
    const name = dto.name.trim();

    if (!name) {
      throw new BadRequestException(
        'Nama genre wajib diisi.',
      );
    }

    const existingGenre = await this.prisma.genre.findUnique({
      where: { name },
    });

    if (existingGenre) {
      throw new ConflictException(
        'Genre tersebut sudah tersedia.',
      );
    }

    return this.prisma.genre.create({
      data: {
        name,
      },
    });
  }

  // ==========================================
  // MEMPERBARUI GENRE
  // ==========================================

  async update(id: string, dto: UpdateGenreDto) {
    await this.findOne(id);

    const name = dto.name?.trim();

    if (dto.name !== undefined && !name) {
      throw new BadRequestException(
        'Nama genre tidak boleh kosong.',
      );
    }

    if (name) {
      const existingGenre = await this.prisma.genre.findUnique({
        where: { name },
      });

      if (existingGenre && existingGenre.id !== id) {
        throw new ConflictException(
          'Nama genre sudah digunakan.',
        );
      }
    }

    return this.prisma.genre.update({
      where: { id },
      data: {
        name,
      },
    });
  }

  // ==========================================
  // MENGHAPUS GENRE
  // ==========================================

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.genre.delete({
      where: { id },
    });
  }
}