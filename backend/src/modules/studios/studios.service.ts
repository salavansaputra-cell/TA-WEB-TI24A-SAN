
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateStudioDto } from './dto/create-studio.dto.js';
import { UpdateStudioDto } from './dto/update-studio.dto.js';

@Injectable()
export class StudiosService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.studio.findMany({
      include: {
        cinema: true,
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
      },
    });

    if (!studio) {
      throw new NotFoundException('Studio tidak ditemukan');
    }

    return studio;
  }

  async create(dto: CreateStudioDto) {
    return this.prisma.studio.create({
      data: {
        cinemaId: dto.cinemaId,
        name: dto.name,
        capacity: dto.capacity,
      },
    });
  }

  async update(id: string, dto: UpdateStudioDto) {
    await this.findOne(id);

    return this.prisma.studio.update({
      where: { id },
      data: {
        cinemaId: dto.cinemaId,
        name: dto.name,
        capacity: dto.capacity,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.studio.delete({
      where: { id },
    });
  }
}

