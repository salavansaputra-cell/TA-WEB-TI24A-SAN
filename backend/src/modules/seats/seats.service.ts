import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateSeatDto } from './dto/create-seat.dto.js';
import { UpdateSeatDto } from './dto/update-seat.dto.js';

@Injectable()
export class SeatsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll() {
    return this.prisma.seat.findMany({
      include: {
        studio: {
          include: {
            cinema: true,
          },
        },
        _count: {
          select: {
            showtimeSeats: true,
          },
        },
      },
      orderBy: [
        { studioId: 'asc' },
        { row: 'asc' },
        { number: 'asc' },
      ],
    });
  }

  async findByStudio(studioId: string) {
    const studio = await this.prisma.studio.findUnique({
      where: { id: studioId },
    });

    if (!studio) {
      throw new NotFoundException(
        'Studio tidak ditemukan.',
      );
    }

    return this.prisma.seat.findMany({
      where: { studioId },
      include: {
        _count: {
          select: {
            showtimeSeats: true,
          },
        },
      },
      orderBy: [
        { row: 'asc' },
        { number: 'asc' },
      ],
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
        _count: {
          select: {
            showtimeSeats: true,
          },
        },
      },
    });

    if (!seat) {
      throw new NotFoundException(
        'Kursi tidak ditemukan.',
      );
    }

    return seat;
  }

  async create(dto: CreateSeatDto) {
    const row = dto.row.trim().toUpperCase();
    const seatType = dto.seatType.trim().toUpperCase();

    if (!row || !seatType) {
      throw new BadRequestException(
        'Baris dan tipe kursi tidak boleh kosong.',
      );
    }

    const studio = await this.prisma.studio.findUnique({
      where: { id: dto.studioId },
      include: {
        _count: {
          select: {
            seats: true,
          },
        },
      },
    });

    if (!studio) {
      throw new NotFoundException(
        'Studio tidak ditemukan.',
      );
    }

    if (studio._count.seats >= studio.capacity) {
      throw new BadRequestException(
        'Jumlah kursi sudah mencapai kapasitas studio.',
      );
    }

    const existingSeat =
      await this.prisma.seat.findUnique({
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
        'Nomor kursi tersebut sudah digunakan pada studio ini.',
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
        studio: {
          include: {
            cinema: true,
          },
        },
      },
    });
  }

  async update(
    id: string,
    dto: UpdateSeatDto,
  ) {
    const seat = await this.findOne(id);

    const row =
      dto.row !== undefined
        ? dto.row.trim().toUpperCase()
        : seat.row;

    const seatType =
      dto.seatType !== undefined
        ? dto.seatType.trim().toUpperCase()
        : seat.seatType;

    const studioId =
      dto.studioId ?? seat.studioId;

    const number =
      dto.number ?? seat.number;

    if (!row || !seatType) {
      throw new BadRequestException(
        'Baris dan tipe kursi tidak boleh kosong.',
      );
    }

    const identityChanged =
      studioId !== seat.studioId ||
      row !== seat.row ||
      number !== seat.number;

    if (
      identityChanged &&
      seat._count.showtimeSeats > 0
    ) {
      throw new ConflictException(
        'Identitas kursi tidak dapat diubah karena sudah terhubung dengan jadwal tayang.',
      );
    }

    if (dto.studioId !== undefined) {
      const studio =
        await this.prisma.studio.findUnique({
          where: { id: studioId },
          include: {
            _count: {
              select: {
                seats: true,
              },
            },
          },
        });

      if (!studio) {
        throw new NotFoundException(
          'Studio tujuan tidak ditemukan.',
        );
      }

      if (
        studioId !== seat.studioId &&
        studio._count.seats >= studio.capacity
      ) {
        throw new BadRequestException(
          'Kapasitas studio tujuan sudah penuh.',
        );
      }
    }

    if (identityChanged) {
      const duplicate =
        await this.prisma.seat.findUnique({
          where: {
            studioId_row_number: {
              studioId,
              row,
              number,
            },
          },
        });

      if (duplicate && duplicate.id !== id) {
        throw new ConflictException(
          'Kombinasi baris dan nomor kursi sudah digunakan.',
        );
      }
    }

    return this.prisma.seat.update({
      where: { id },
      data: {
        ...(dto.studioId !== undefined
          ? { studioId }
          : {}),
        ...(dto.row !== undefined
          ? { row }
          : {}),
        ...(dto.number !== undefined
          ? { number }
          : {}),
        ...(dto.seatType !== undefined
          ? { seatType }
          : {}),
      },
      include: {
        studio: {
          include: {
            cinema: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const seat = await this.findOne(id);

    if (seat._count.showtimeSeats > 0) {
      throw new ConflictException(
        'Kursi tidak dapat dihapus karena sudah terhubung dengan jadwal tayang.',
      );
    }

    await this.prisma.seat.delete({
      where: { id },
    });

    return {
      message: 'Kursi berhasil dihapus.',
    };
  }
}