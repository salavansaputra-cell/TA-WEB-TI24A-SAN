
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateShowtimeDto } from './dto/create-showtime.dto.js';
import { UpdateShowtimeDto } from './dto/update-showtime.dto.js';

@Injectable()
export class ShowtimesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(filters: {
    movieId?: string;
    studioId?: string;
    cinemaId?: string;
  }) {
    return this.prisma.showtime.findMany({
      where: {
        movieId: filters.movieId,
        studioId: filters.studioId,
        studio: filters.cinemaId
          ? { cinemaId: filters.cinemaId }
          : undefined,
      },
      include: {
        movie: true,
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
      orderBy: {
        startTime: 'asc',
      },
    });
  }

  async findOne(id: string) {
    const showtime = await this.prisma.showtime.findUnique({
      where: { id },
      include: {
        movie: true,
        studio: {
          include: {
            cinema: true,
            seats: true,
          },
        },
        _count: {
          select: {
            showtimeSeats: true,
          },
        },
      },
    });

    if (!showtime) {
      throw new NotFoundException('Jadwal tayang tidak ditemukan.');
    }

    return showtime;
  }

  private async validateSchedule(
    studioId: string,
    startTime: Date,
    endTime: Date,
    excludeId?: string,
  ) {
    if (
      Number.isNaN(startTime.getTime()) ||
      Number.isNaN(endTime.getTime()) ||
      startTime >= endTime
    ) {
      throw new BadRequestException(
        'Waktu mulai dan selesai jadwal tidak valid.',
      );
    }

    const conflict = await this.prisma.showtime.findFirst({
      where: {
        studioId,
        id: excludeId ? { not: excludeId } : undefined,
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
    });

    if (conflict) {
      throw new ConflictException(
        'Jadwal studio bertabrakan dengan jadwal tayang lain.',
      );
    }
  }

  async create(dto: CreateShowtimeDto) {
    const startTime = new Date(dto.startTime);
    const endTime = new Date(dto.endTime);

    if (!Number.isFinite(dto.price) || dto.price <= 0) {
      throw new BadRequestException('Harga tiket harus lebih dari nol.');
    }

    const movie = await this.prisma.movie.findUnique({
      where: { id: dto.movieId },
    });

    if (!movie) {
      throw new NotFoundException('Film tidak ditemukan.');
    }

    const studio = await this.prisma.studio.findUnique({
      where: { id: dto.studioId },
      include: { seats: true },
    });

    if (!studio) {
      throw new NotFoundException('Studio tidak ditemukan.');
    }

    if (studio.seats.length === 0) {
      throw new BadRequestException(
        'Studio belum memiliki data kursi.',
      );
    }

    await this.validateSchedule(
      dto.studioId,
      startTime,
      endTime,
    );

    return this.prisma.$transaction(async (tx) => {
      const showtime = await tx.showtime.create({
        data: {
          movieId: dto.movieId,
          studioId: dto.studioId,
          startTime,
          endTime,
          price: dto.price,
        },
      });

      await tx.showtimeSeat.createMany({
        data: studio.seats.map((seat) => ({
          showtimeId: showtime.id,
          seatId: seat.id,
        })),
      });

      return tx.showtime.findUnique({
        where: { id: showtime.id },
        include: {
          movie: true,
          studio: {
            include: {
              cinema: true,
            },
          },
          showtimeSeats: true,
        },
      });
    });
  }

  async update(id: string, dto: UpdateShowtimeDto) {
    const current = await this.findOne(id);

    const movieId = dto.movieId ?? current.movieId;
    const studioId = dto.studioId ?? current.studioId;
    const startTime = dto.startTime
      ? new Date(dto.startTime)
      : current.startTime;
    const endTime = dto.endTime
      ? new Date(dto.endTime)
      : current.endTime;

    if (
      dto.price !== undefined &&
      (!Number.isFinite(dto.price) || dto.price <= 0)
    ) {
      throw new BadRequestException('Harga tiket harus lebih dari nol.');
    }

    const movie = await this.prisma.movie.findUnique({
      where: { id: movieId },
    });

    if (!movie) {
      throw new NotFoundException('Film tidak ditemukan.');
    }

    const studio = await this.prisma.studio.findUnique({
      where: { id: studioId },
      include: { seats: true },
    });

    if (!studio) {
      throw new NotFoundException('Studio tidak ditemukan.');
    }

    if (studioId !== current.studioId) {
      if (current._count.showtimeSeats > 0) {
        throw new ConflictException(
          'Studio tidak dapat diganti karena jadwal sudah memiliki data kursi.',
        );
      }
    }

    await this.validateSchedule(
      studioId,
      startTime,
      endTime,
      id,
    );

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.showtime.update({
        where: { id },
        data: {
          movieId,
          studioId,
          startTime,
          endTime,
          price: dto.price,
        },
      });

      if (studioId !== current.studioId) {
        await tx.showtimeSeat.createMany({
          data: studio.seats.map((seat) => ({
            showtimeId: id,
            seatId: seat.id,
          })),
        });
      }

      return tx.showtime.findUnique({
        where: { id: updated.id },
        include: {
          movie: true,
          studio: {
            include: {
              cinema: true,
            },
          },
          showtimeSeats: true,
        },
      });
    });
  }

  async remove(id: string) {
    const showtime = await this.prisma.showtime.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            bookings: true,
          },
        },
      },
    });

    if (!showtime) {
      throw new NotFoundException('Jadwal tayang tidak ditemukan.');
    }

    if (showtime._count.bookings > 0) {
      throw new ConflictException(
        'Jadwal tidak dapat dihapus karena sudah memiliki pemesanan.',
      );
    }

    return this.prisma.$transaction(async (tx) => {
      await tx.showtimeSeat.deleteMany({
        where: { showtimeId: id },
      });

      return tx.showtime.delete({
        where: { id },
      });
    });
  }
}
