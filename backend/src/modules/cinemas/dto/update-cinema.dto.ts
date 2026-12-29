import { PartialType } from '@nestjs/mapped-types';
import { CreateCinemaDto } from './create-cinema.dto.js';

export class UpdateCinemaDto extends PartialType(
  CreateCinemaDto,
) {}
