
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';

import databaseConfig from './config/database.config.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';

import { HealthModule } from './modules/health/health.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { AdminModule } from './modules/admin/admin.module.js';
import { MoviesModule } from './modules/movies/movies.module.js';
import { GenresModule } from './modules/genres/genres.module.js';
import { CinemasModule } from './modules/cinemas/cinemas.module.js';
import { StudiosModule } from './modules/studios/studios.module.js';
import { SeatsModule } from './modules/seats/seats.module.js';
import { ShowtimesModule } from './modules/showtimes/showtimes.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      cache: true,
      load: [databaseConfig],
      validationSchema: Joi.object({
        PORT: Joi.number().port().default(4000),

        DB_HOST: Joi.string().default('localhost'),
        DB_PORT: Joi.number().port().default(5432),
        DB_USERNAME: Joi.string().default('postgres'),
        DB_PASSWORD: Joi.string().allow('').default(''),
        DB_DATABASE: Joi.string().default('sanflix_db'),
        DATABASE_URL: Joi.string().required(),

        JWT_SECRET: Joi.string().min(32).required(),
        JWT_EXPIRES_IN: Joi.string().default('1d'),
      }),
    }),

    PrismaModule,
    HealthModule,
    AuthModule,
    AdminModule,
    MoviesModule,
    GenresModule,
    CinemasModule,
    StudiosModule,
    SeatsModule,
    ShowtimesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
