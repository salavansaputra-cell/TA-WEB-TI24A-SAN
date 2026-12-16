
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateStudioDto } from './dto/create-studio.dto.js';
import { UpdateStudioDto } from './dto/update-studio.dto.js';

@Injectable()
export class StudiosService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(cinemaId?: string) {
    return this.prisma.studio.findMany({
      where: cinemaId ? { cinemaId } : undefined,
      include: {
        cinema: true,
        _count: {
          select: {
            seats: true,
            showtimes: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findOne(id: string) {
    const studio = await this.prisma.studio.findUnique({
      where: { id },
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

    if (!studio) {
      throw new NotFoundException('Studio tidak ditemukan.');
    }

    return studio;
  }

  async create(dto: CreateStudioDto) {
    const name = dto.name.trim();

    if (!name) {
      throw new BadRequestException('Nama studio wajib diisi.');
    }

    const cinema = await this.prisma.cinema.findUnique({
      where: { id: dto.cinemaId },
    });

    if (!cinema) {
      throw new NotFoundException('Bioskop tidak ditemukan.');
    }

    const existingStudio = await this.prisma.studio.findUnique({
      where: {
        cinemaId_name: {
          cinemaId: dto.cinemaId,
          name,
        },
      },
    });

    if (existingStudio) {
      throw new ConflictException(
        'Nama studio sudah digunakan pada bioskop tersebut.',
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
      },
    });
  }

  async update(id: string, dto: UpdateStudioDto) {
    await this.findOne(id);

    const cinemaId = dto.cinemaId;
    const name = dto.name?.trim();

    if (dto.name !== undefined && !name) {
      throw new BadRequestException('Nama studio tidak boleh kosong.');
    }

    if (cinemaId) {
      const cinema = await this.prisma.cinema.findUnique({
        where: { id: cinemaId },
      });

      if (!cinema) {
        throw new NotFoundException('Bioskop tidak ditemukan.');
      }
    }

    const currentStudio = await this.prisma.studio.findUniqueOrThrow({
      where: { id },
    });

    const targetCinemaId = cinemaId ?? currentStudio.cinemaId;
    const targetName = name ?? currentStudio.name;

    const existingStudio = await this.prisma.studio.findUnique({
      where: {
        cinemaId_name: {
          cinemaId: targetCinemaId,
          name: targetName,
        },
      },
    });

    if (existingStudio && existingStudio.id !== id) {
      throw new ConflictException(
        'Nama studio sudah digunakan pada bioskop tersebut.',
      );
    }

    return this.prisma.studio.update({
      where: { id },
      data: {
        cinemaId,
        name,
        capacity: dto.capacity,
      },
      include: {
        cinema: true,
      },
    });
  }

  async remove(id: string) {
    const studio = await this.prisma.studio.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            seats: true,
            showtimes: true,
          },
        },
      },
    });

    if (!studio) {
      throw new NotFoundException('Studio tidak ditemukan.');
    }

    if (studio._count.seats > 0 || studio._count.showtimes > 0) {
      throw new ConflictException(
        'Studio tidak dapat dihapus karena masih memiliki kursi atau jadwal tayang.',
      );
    }

    return this.prisma.studio.delete({
      where: { id },
    });
  }
}
