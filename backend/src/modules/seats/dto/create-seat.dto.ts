import {
  IsInt,
  IsNotEmpty,
  IsOptional,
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
  @Max(1000)
  number!: number;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  seatType?: string;
}