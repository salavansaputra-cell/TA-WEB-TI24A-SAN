import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateCinemaDto } from './dto/create-cinema.dto.js';
import { UpdateCinemaDto } from './dto/update-cinema.dto.js';

@Injectable()
export class CinemasService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll() {
    return this.prisma.cinema.findMany({
      where: {
        isActive: true,
      },
      include: {
        _count: {
          select: {
            studios: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const cinema = await this.prisma.cinema.findFirst({
      where: {
        id,
        isActive: true,
      },
      include: {
        studios: true,
        _count: {
          select: {
            studios: true,
          },
        },
      },
    });

    if (!cinema) {
      throw new NotFoundException(
        'Bioskop tidak ditemukan.',
      );
    }

    return cinema;
  }

  async create(dto: CreateCinemaDto) {
    const data = {
      name: dto.name.trim(),
      address: dto.address.trim(),
      city: dto.city.trim(),
    };

    return this.prisma.cinema.create({
      data,
      include: {
        _count: {
          select: {
            studios: true,
          },
        },
      },
    });
  }

  async update(
    id: string,
    dto: UpdateCinemaDto,
  ) {
    const cinema = await this.prisma.cinema.findUnique({
      where: { id },
    });

    if (!cinema || !cinema.isActive) {
      throw new NotFoundException(
        'Bioskop tidak ditemukan.',
      );
    }

    return this.prisma.cinema.update({
      where: { id },
      data: {
        ...(dto.name !== undefined
          ? { name: dto.name.trim() }
          : {}),
        ...(dto.address !== undefined
          ? { address: dto.address.trim() }
          : {}),
        ...(dto.city !== undefined
          ? { city: dto.city.trim() }
          : {}),
      },
      include: {
        _count: {
          select: {
            studios: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const cinema = await this.prisma.cinema.findUnique({
      where: { id },
    });

    if (!cinema) {
      throw new NotFoundException(
        'Bioskop tidak ditemukan.',
      );
    }

    if (!cinema.isActive) {
      throw new ConflictException(
        'Bioskop sudah dinonaktifkan.',
      );
    }

    await this.prisma.cinema.update({
      where: { id },
      data: {
        isActive: false,
      },
    });

    return {
      message: 'Bioskop berhasil dinonaktifkan.',
    };
  }
}
