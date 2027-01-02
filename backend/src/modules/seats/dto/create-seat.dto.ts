import {
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateSeatDto {
  @IsString()
  @IsNotEmpty()
  studioId: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(5)
  rowLabel: string;

  @IsInt()
  @Min(1)
  @Max(100)
  seatNumber: number;
}
