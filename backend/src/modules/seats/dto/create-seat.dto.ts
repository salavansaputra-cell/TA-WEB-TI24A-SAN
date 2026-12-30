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
  studioId!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(5)
  row!: string;

  @IsInt()
  @Min(1)
  @Max(100)
  number!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  seatType!: string;
}