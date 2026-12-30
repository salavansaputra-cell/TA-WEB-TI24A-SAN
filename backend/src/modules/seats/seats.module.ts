import { Module } from '@nestjs/common';

import { SeatsController } from './seats.controller.js';
import { SeatsService } from './seats.service.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [SeatsController],
  providers: [SeatsService],
  exports: [SeatsService],
})
export class SeatsModule {}