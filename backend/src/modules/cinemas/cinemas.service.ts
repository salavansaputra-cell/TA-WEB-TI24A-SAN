
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateCinemaDto } from './dto/create-cinema.dto.js';
import { UpdateCinemaDto } from './dto/update-cinema.dto.js';

@Injectable()
export class CinemasService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.cinema.findMany({
      include: {
        _count: {
          select: {
            studios: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findOne(id: string) {
    const cinema = await this.prisma.cinema.findUnique({
      where: { id },
      include: {
        studios: {
          orderBy: {
            name: 'asc',
          },
        },
        _count: {
          select: {
            studios: true,
          },
        },
      },
    });

    if (!cinema) {
      throw new NotFoundException('Bioskop tidak ditemukan.');
    }

    return cinema;
  }

  async create(dto: CreateCinemaDto) {
    const name = dto.name.trim();
    const address = dto.address.trim();
    const city = dto.city.trim();

    if (!name || !address || !city) {
      throw new BadRequestException(
        'Nama, alamat, dan kota bioskop wajib diisi.',
      );
    }

    return this.prisma.cinema.create({
      data: {
        name,
        address,
        city,
      },
    });
  }

  async update(id: string, dto: UpdateCinemaDto) {
    await this.findOne(id);

    const data = {
      name: dto.name?.trim(),
      address: dto.address?.trim(),
      city: dto.city?.trim(),
    };

    if (
      (dto.name !== undefined && !data.name) ||
      (dto.address !== undefined && !data.address) ||
      (dto.city !== undefined && !data.city)
    ) {
      throw new BadRequestException(
        'Nama, alamat, dan kota tidak boleh kosong.',
      );
    }

    return this.prisma.cinema.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    const cinema = await this.prisma.cinema.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            studios: true,
          },
        },
      },
    });

    if (!cinema) {
      throw new NotFoundException('Bioskop tidak ditemukan.');
    }

    if (cinema._count.studios > 0) {
      throw new ConflictException(
        'Bioskop tidak dapat dihapus karena masih memiliki studio.',
      );
    }

    return this.prisma.cinema.delete({
      where: { id },
    });
  }
}
