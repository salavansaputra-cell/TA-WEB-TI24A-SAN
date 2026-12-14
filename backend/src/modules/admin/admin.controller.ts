
import {
  Controller,
  Get,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../../common/guards/roles.guard.js';
import { Roles } from '../../common/decorators/roles.decorator.js';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class AdminController {
  @Get('dashboard')
  getDashboard() {
    return {
      message: 'Selamat datang di dashboard admin SANFLIX.',
      role: 'ADMIN',
      access: 'GRANTED',
    };
  }
}
