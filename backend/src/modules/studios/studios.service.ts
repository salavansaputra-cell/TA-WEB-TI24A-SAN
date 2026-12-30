
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateStudioDto } from './dto/create-studio.dto.js';
import { UpdateStudioDto } from './dto/update-studio.dto.js';

@Injectable()
export class StudiosService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll() {
    return this.prisma.studio.findMany({
      include: {
        cinema: true,
        _count: {
          select: {
            seats: true,
            showtimes: true,
          },
        },
      },
      orderBy: [
        { cinema: { name: 'asc' } },
        { name: 'asc' },
      ],
    });
  }

  async findOne(id: string) {
    const studio = await this.prisma.studio.findUnique({
      where: { id },
      include: {
        cinema: true,
        seats: {
          orderBy: [
            { row: 'asc' },
            { number: 'asc' },
          ],
        },
        _count: {
          select: {
            seats: true,
            showtimes: true,
          },
        },
      },
    });

    if (!studio) {
      throw new NotFoundException(
        'Studio tidak ditemukan.',
      );
    }

    return studio;
  }

  async create(dto: CreateStudioDto) {
    const name = dto.name.trim();

    if (!name) {
      throw new BadRequestException(
        'Nama studio tidak boleh kosong.',
      );
    }

    const cinema = await this.prisma.cinema.findUnique({
      where: {
        id: dto.cinemaId,
      },
    });

    if (!cinema || !cinema.isActive) {
      throw new NotFoundException(
        'Bioskop tidak ditemukan atau tidak aktif.',
      );
    }

    const existingStudio =
      await this.prisma.studio.findUnique({
        where: {
          cinemaId_name: {
            cinemaId: dto.cinemaId,
            name,
          },
        },
      });

    if (existingStudio) {
      throw new ConflictException(
        'Nama studio sudah digunakan pada bioskop ini.',
      );
    }

    return this.prisma.studio.create({
      data: {
        cinemaId: dto.cinemaId,
        name,
        capacity: dto.capacity,
      },
      include: {
        cinema: true,
        _count: {
          select: {
            seats: true,
            showtimes: true,
          },
        },
      },
    });
  }

  async update(
    id: string,
    dto: UpdateStudioDto,
  ) {
    const studio = await this.findOne(id);

    const name =
      dto.name !== undefined
        ? dto.name.trim()
        : studio.name;

    if (!name) {
      throw new BadRequestException(
        'Nama studio tidak boleh kosong.',
      );
    }

    const cinemaId =
      dto.cinemaId ?? studio.cinemaId;

    if (dto.cinemaId !== undefined) {
      const cinema =
        await this.prisma.cinema.findUnique({
          where: {
            id: dto.cinemaId,
          },
        });

      if (!cinema || !cinema.isActive) {
        throw new NotFoundException(
          'Bioskop tujuan tidak ditemukan atau tidak aktif.',
        );
      }
    }

    const existingStudio =
      await this.prisma.studio.findUnique({
        where: {
          cinemaId_name: {
            cinemaId,
            name,
          },
        },
      });

    if (
      existingStudio &&
      existingStudio.id !== id
    ) {
      throw new ConflictException(
        'Nama studio sudah digunakan pada bioskop tersebut.',
      );
    }

    if (
      dto.capacity !== undefined &&
      dto.capacity < studio._count.seats
    ) {
      throw new BadRequestException(
        'Kapasitas tidak boleh lebih kecil dari jumlah kursi yang terdaftar.',
      );
    }

    if (
      dto.cinemaId !== undefined &&
      dto.cinemaId !== studio.cinemaId &&
      studio._count.showtimes > 0
    ) {
      throw new ConflictException(
        'Studio yang sudah memiliki jadwal tayang tidak dapat dipindahkan ke bioskop lain.',
      );
    }

    return this.prisma.studio.update({
      where: { id },
      data: {
        ...(dto.cinemaId !== undefined
          ? { cinemaId }
          : {}),
        ...(dto.name !== undefined
          ? { name }
          : {}),
        ...(dto.capacity !== undefined
          ? { capacity: dto.capacity }
          : {}),
      },
      include: {
        cinema: true,
        _count: {
          select: {
            seats: true,
            showtimes: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const studio = await this.findOne(id);

    if (
      studio._count.seats > 0 ||
      studio._count.showtimes > 0
    ) {
      throw new ConflictException(
        'Studio tidak dapat dihapus karena masih memiliki kursi atau jadwal tayang.',
      );
    }

    await this.prisma.studio.delete({
      where: { id },
    });

    return {
      message: 'Studio berhasil dihapus.',
    };
  }
}
