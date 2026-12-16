import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateSeatDto } from './dto/create-seat.dto.js';
import { UpdateSeatDto } from './dto/update-seat.dto.js';

@Injectable()
export class SeatsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(studioId?: string) {
    return this.prisma.seat.findMany({
      where: studioId ? { studioId } : undefined,
      include: {
        studio: {
          include: {
            cinema: true,
          },
        },
      },
      orderBy: [{ row: 'asc' }, { number: 'asc' }],
    });
  }

  async findOne(id: string) {
    const seat = await this.prisma.seat.findUnique({
      where: { id },
      include: {
        studio: {
          include: {
            cinema: true,
          },
        },
      },
    });

    if (!seat) {
      throw new NotFoundException('Kursi tidak ditemukan.');
    }

    return seat;
  }

  async create(dto: CreateSeatDto) {
    const row = dto.row.trim().toUpperCase();
    const seatType = dto.seatType?.trim().toUpperCase() ?? 'REGULAR';

    if (!row || !seatType) {
      throw new BadRequestException(
        'Baris dan jenis kursi wajib diisi.',
      );
    }

    const studio = await this.prisma.studio.findUnique({
      where: { id: dto.studioId },
    });

    if (!studio) {
      throw new NotFoundException('Studio tidak ditemukan.');
    }

    const existingSeat = await this.prisma.seat.findUnique({
      where: {
        studioId_row_number: {
          studioId: dto.studioId,
          row,
          number: dto.number,
        },
      },
    });

    if (existingSeat) {
      throw new ConflictException(
        'Nomor kursi tersebut sudah tersedia pada baris ini.',
      );
    }

    return this.prisma.seat.create({
      data: {
        studioId: dto.studioId,
        row,
        number: dto.number,
        seatType,
      },
      include: {
        studio: true,
      },
    });
  }

  async update(id: string, dto: UpdateSeatDto) {
    await this.findOne(id);

    const studioId = dto.studioId;
    const row = dto.row?.trim().toUpperCase();
    const seatType = dto.seatType?.trim().toUpperCase();

    if (dto.row !== undefined && !row) {
      throw new BadRequestException('Baris kursi tidak boleh kosong.');
    }

    if (dto.seatType !== undefined && !seatType) {
      throw new BadRequestException(
        'Jenis kursi tidak boleh kosong.',
      );
    }

    if (studioId) {
      const studio = await this.prisma.studio.findUnique({
        where: { id: studioId },
      });

      if (!studio) {
        throw new NotFoundException('Studio tidak ditemukan.');
      }
    }

    const currentSeat = await this.prisma.seat.findUniqueOrThrow({
      where: { id },
    });

    const targetStudioId = studioId ?? currentSeat.studioId;
    const targetRow = row ?? currentSeat.row;
    const targetNumber = dto.number ?? currentSeat.number;

    const existingSeat = await this.prisma.seat.findUnique({
      where: {
        studioId_row_number: {
          studioId: targetStudioId,
          row: targetRow,
          number: targetNumber,
        },
      },
    });

    if (existingSeat && existingSeat.id !== id) {
      throw new ConflictException(
        'Nomor kursi tersebut sudah digunakan.',
      );
    }

    return this.prisma.seat.update({
      where: { id },
      data: {
        studioId,
        row,
        number: dto.number,
        seatType,
      },
      include: {
        studio: true,
      },
    });
  }

  async remove(id: string) {
    const seat = await this.prisma.seat.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            showtimeSeats: true,
          },
        },
      },
    });

    if (!seat) {
      throw new NotFoundException('Kursi tidak ditemukan.');
    }

    if (seat._count.showtimeSeats > 0) {
      throw new ConflictException(
        'Kursi tidak dapat dihapus karena sudah terhubung dengan jadwal tayang.',
      );
    }

    return this.prisma.seat.delete({
      where: { id },
    });
  }
}