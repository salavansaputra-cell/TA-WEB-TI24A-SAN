import {
  IsDateString,
  IsNotEmpty,
  IsNumber,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateShowtimeDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  movieId!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  studioId!: string;

  @IsDateString()
  startTime!: string;

  @IsDateString()
  endTime!: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(1)
  @Max(1000000)
  price!: number;
}