import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { CreateStudioDto } from './dto/create-studio.dto.js';
import { UpdateStudioDto } from './dto/update-studio.dto.js';
import { PrismaService } from '../../prisma/prisma.service.js';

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
}