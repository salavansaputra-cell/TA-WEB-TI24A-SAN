import { Module } from '@nestjs/common';

import { CinemasController } from './cinemas.controller.js';
import { CinemasService } from './cinemas.service.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [CinemasController],
  providers: [CinemasService],
  exports: [CinemasService],
})
export class CinemasModule {}
