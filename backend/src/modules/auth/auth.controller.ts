
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';

import type { Request, Response } from 'express';

import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';

type AuthenticatedRequest = Request & {
  user: {
    userId: string;
    email: string;
    role: 'ADMIN' | 'CUSTOMER';
  };
};

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  // Mengatur cookie autentikasi
  private setAuthCookie(
    response: Response,
    token: string,
  ) {
    response.cookie('sanflix_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 24 * 60 * 60 * 1000,
    });
  }

  // Endpoint Register
  @Post('register')
  async register(
    @Body() registerDto: RegisterDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.register(registerDto);

    this.setAuthCookie(response, result.accessToken);

    return {
      message: result.message,
      user: result.user,
    };
  }

  // Endpoint Login
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.authService.login(loginDto);

    this.setAuthCookie(response, result.accessToken);

    return {
      message: result.message,
      user: result.user,
    };
  }

  // Endpoint Logout
  @Post('logout')
  @HttpCode(HttpStatus.OK)
  logout(
    @Res({ passthrough: true }) response: Response,
  ) {
    response.clearCookie('sanflix_token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
    });

    return {
      message: 'Logout berhasil.',
    };
  }

  // Endpoint Profile
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  profile(
    @Req() request: AuthenticatedRequest,
  ) {
    return {
      message: 'Profil pengguna berhasil diambil.',
      user: request.user,
    };
  }
}
