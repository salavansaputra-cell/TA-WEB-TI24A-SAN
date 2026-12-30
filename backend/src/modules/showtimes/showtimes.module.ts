import { Module } from '@nestjs/common';

import { ShowtimesController } from './showtimes.controller.js';
import { ShowtimesService } from './showtimes.service.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [ShowtimesController],
  providers: [ShowtimesService],
  exports: [ShowtimesService],
})
export class ShowtimesModule {}