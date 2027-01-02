
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateCinemaDto } from './dto/create-cinema.dto.js';
import { UpdateCinemaDto } from './dto/update-cinema.dto.js';

@Injectable()
export class CinemasService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.cinema.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }

  async findOne(id: string) {
    const cinema = await this.prisma.cinema.findUnique({
      where: { id },
    });

    if (!cinema) {
      throw new NotFoundException('Bioskop tidak ditemukan');
    }

    return cinema;
  }

  async create(dto: CreateCinemaDto) {
    return this.prisma.cinema.create({
      data: {
        name: dto.name,
        address: dto.address,
        city: dto.city,
      },
    });
  }

  async update(id: string, dto: UpdateCinemaDto) {
    await this.findOne(id);

    return this.prisma.cinema.update({
      where: { id },
      data: {
        name: dto.name,
        address: dto.address,
        city: dto.city,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.cinema.delete({
      where: { id },
    });
  }
}

