import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateSeatDto } from './dto/create-seat.dto.js';
import { UpdateSeatDto } from './dto/update-seat.dto.js';

@Injectable()
export class SeatsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.seat.findMany({
      include: {
        studio: {
          include: {
            cinema: true,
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
      },
    });

    if (!seat) {
      throw new NotFoundException('Seat tidak ditemukan');
    }

    return seat;
  }

  async create(dto: CreateSeatDto) {
    const studio = await this.prisma.studio.findUnique({
      where: { id: dto.studioId },
    });

    if (!studio) {
      throw new NotFoundException('Studio tidak ditemukan');
    }

    const existingSeat = await this.prisma.seat.findFirst({
      where: {
        studioId: dto.studioId,
        row: dto.rowLabel,
        number: dto.seatNumber,
      },
    });

    if (existingSeat) {
      throw new ConflictException('Kursi sudah tersedia');
    }

    return this.prisma.seat.create({
      data: {
        studioId: dto.studioId,
        row: dto.rowLabel,
        number: dto.seatNumber,
      },
    });
  }

  async update(id: string, dto: UpdateSeatDto) {
    await this.findOne(id);

    const currentSeat = await this.prisma.seat.findUniqueOrThrow({
      where: { id },
    });

    const targetStudioId = dto.studioId ?? currentSeat.studioId;
    const targetRow = dto.rowLabel ?? currentSeat.row;
    const targetNumber = dto.seatNumber ?? currentSeat.number;

    if (dto.studioId) {
      const studio = await this.prisma.studio.findUnique({
        where: { id: dto.studioId },
      });

      if (!studio) {
        throw new NotFoundException('Studio tidak ditemukan');
      }
    }

    const duplicate = await this.prisma.seat.findFirst({
      where: {
        id: { not: id },
        studioId: targetStudioId,
        row: targetRow,
        number: targetNumber,
      },
    });

    if (duplicate) {
      throw new ConflictException('Kombinasi kursi sudah digunakan');
    }

    return this.prisma.seat.update({
      where: { id },
      data: {
        studioId: dto.studioId,
        row: dto.rowLabel,
        number: dto.seatNumber,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.seat.delete({
      where: { id },
    });
  }
}
