import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
  MaxLength,
} from 'class-validator';

export class CreateMovieDto {
  @IsInt()
  @Min(1)
  tmdbId!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title!: string;

  @IsString()
  @IsNotEmpty()
  synopsis!: string;

  @IsOptional()
  @IsUrl()
  posterPath?: string;

  @IsOptional()
  @IsUrl()
  backdropPath?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(500)
  duration?: number;

  @IsOptional()
  @IsString()
  releaseDate?: string;

  @IsOptional()
  @IsString()
  language?: string;
}
