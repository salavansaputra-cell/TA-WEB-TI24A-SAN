
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2, { message: 'Nama minimal 2 karakter.' })
  @MaxLength(100, { message: 'Nama maksimal 100 karakter.' })
  name!: string;

  @IsEmail({}, { message: 'Format email tidak valid.' })
  @MaxLength(254)
  email!: string;

  @IsString()
  @MinLength(8, { message: 'Password minimal 8 karakter.' })
  @MaxLength(72, { message: 'Password maksimal 72 karakter.' })
  password!: string;
}
