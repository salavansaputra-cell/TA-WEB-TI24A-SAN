import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';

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
}