
import {
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
  Max,
  MaxLength,
} from 'class-validator';

export class CreateStudioDto {
  @IsString()
  @IsNotEmpty()
  cinemaId!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;

  @IsInt()
  @Min(1)
  @Max(1000)
  capacity!: number;
}
