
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

  async findAll() {
    return this.prisma.showtime.findMany({
      include: {
        movie: true,
        studio: {
          include: {
            cinema: true,
          },
        },
        showtimeSeats: {
          include: {
            seat: true,
          },
        },
      },
      orderBy: {
        startTime: 'asc',
      },
    });
  }


async findByTmdbId(tmdbId: string) {
  const id = Number(tmdbId);

  if (!Number.isInteger(id) || id <= 0) {
    throw new BadRequestException('TMDB ID tidak valid');
  }

  return this.prisma.showtime.findMany({
    where: {
      movie: {
        tmdbId: id,
      },
    },
    include: {
      movie: true,
      studio: {
        include: {
          cinema: true,
        },
      },
      showtimeSeats: {
        include: {
          seat: true,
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
          },
        },
        showtimeSeats: {
          include: {
            seat: true,
          },
        },
      },
    });

    if (!showtime) {
      throw new NotFoundException('Jadwal tayang tidak ditemukan');
    }

    return showtime;
  }

  private async validateRelations(
    movieId: string,
    studioId: string,
    startTime: Date,
    endTime: Date,
    excludeId?: string,
  ) {
    const movie = await this.prisma.movie.findUnique({
      where: { id: movieId },
    });

    if (!movie) {
      throw new NotFoundException('Film tidak ditemukan');
    }

    const studio = await this.prisma.studio.findUnique({
      where: { id: studioId },
      include: { seats: true },
    });

    if (!studio) {
      throw new NotFoundException('Studio tidak ditemukan');
    }

    if (endTime <= startTime) {
      throw new BadRequestException(
        'Waktu selesai harus setelah waktu mulai',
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
        'Jadwal tayang bertabrakan dengan jadwal lain di studio ini',
      );
    }

    return studio;
  }

  async create(dto: CreateShowtimeDto) {
    const startTime = new Date(dto.startTime);
    const endTime = new Date(dto.endTime);

    const studio = await this.validateRelations(
      dto.movieId,
      dto.studioId,
      startTime,
      endTime,
    );

    if (studio.seats.length === 0) {
      throw new BadRequestException(
        'Studio belum memiliki kursi',
      );
    }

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
            include: { cinema: true },
          },
          showtimeSeats: {
            include: { seat: true },
          },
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

    const studio = await this.validateRelations(
      movieId,
      studioId,
      startTime,
      endTime,
      id,
    );

    const changingStudio = studioId !== current.studioId;

    if (changingStudio && studio.seats.length === 0) {
      throw new BadRequestException(
        'Studio tujuan belum memiliki kursi',
      );
    }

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

      if (changingStudio) {
        await tx.showtimeSeat.deleteMany({
          where: { showtimeId: id },
        });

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
            include: { cinema: true },
          },
          showtimeSeats: {
            include: { seat: true },
          },
        },
      });
    });
  }

  async remove(id: string) {
    const showtime = await this.prisma.showtime.findUnique({
      where: { id },
      include: {
        bookings: true,
        showtimeSeats: {
          include: {
            bookingSeats: true,
          },
        },
      },
    });

    if (!showtime) {
      throw new NotFoundException(
        'Jadwal tayang tidak ditemukan',
      );
    }

    const hasBookings =
      showtime.bookings.length > 0 ||
      showtime.showtimeSeats.some(
        (seat) => seat.bookingSeats.length > 0,
      );

    if (hasBookings) {
      throw new ConflictException(
        'Jadwal tidak dapat dihapus karena sudah memiliki transaksi booking',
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





