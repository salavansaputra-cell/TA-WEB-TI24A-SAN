import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class GenresService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.genre.findMany({
      include: {
        movies: true,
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
        movies: true,
      },
    });

    if (!genre) {
      throw new NotFoundException('Genre tidak ditemukan');
    }

    return genre;
  }

  async create(name: string) {
    const existing = await this.prisma.genre.findUnique({
      where: { name },
    });

    if (existing) {
      throw new ConflictException('Genre sudah terdaftar');
    }

    return this.prisma.genre.create({
      data: { name },
    });
  }

  async update(id: string, name?: string) {
    await this.findOne(id);

    if (name) {
      const existing = await this.prisma.genre.findUnique({
        where: { name },
      });

      if (existing && existing.id !== id) {
        throw new ConflictException('Nama genre sudah digunakan');
      }
    }

    return this.prisma.genre.update({
      where: { id },
      data: { name },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.genre.delete({
      where: { id },
    });
  }
}
