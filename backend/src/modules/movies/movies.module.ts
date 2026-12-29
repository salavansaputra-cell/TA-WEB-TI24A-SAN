
import { Module } from '@nestjs/common';

import { MoviesController } from './movies.controller.js';
import { MoviesService } from './movies.service.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [MoviesController],
  providers: [MoviesService],
  exports: [MoviesService],
})
export class MoviesModule {}
