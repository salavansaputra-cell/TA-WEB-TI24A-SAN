
import {
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateMovieDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  tmdbId?: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title!: string;

  @IsOptional()
  @IsString()
  synopsis?: string | null;

  @IsOptional()
  @IsUrl({ require_protocol: true })
  posterUrl?: string | null;

  @IsOptional()
  @IsUrl({ require_protocol: true })
  backdropUrl?: string | null;

  @IsInt()
  @Min(1)
  duration!: number;

  @IsOptional()
  @IsDateString()
  releaseDate?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  ageRating?: string | null;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsString({ each: true })
  genreIds?: string[];
}
