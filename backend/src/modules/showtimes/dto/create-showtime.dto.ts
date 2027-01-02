
import {
  IsString,
  IsDateString,
  IsNumber,
  Min,
  Max,
} from 'class-validator';

export class CreateShowtimeDto {
  @IsString()
  movieId: string;

  @IsString()
  studioId: string;

  @IsDateString()
  startTime: string;

  @IsDateString()
  endTime: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(1)
  @Max(1000000)
  price: number;
}


