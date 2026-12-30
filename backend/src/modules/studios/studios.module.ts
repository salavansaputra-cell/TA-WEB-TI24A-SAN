
import { Module } from '@nestjs/common';

import { StudiosController } from './studios.controller.js';
import { StudiosService } from './studios.service.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [StudiosController],
  providers: [StudiosService],
  exports: [StudiosService],
})
export class StudiosModule {}
