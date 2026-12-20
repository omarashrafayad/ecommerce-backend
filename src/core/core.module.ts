
import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER } from '@nestjs/core';

import { envSchemaValidation } from './configuration/env-schema-validation.js';
import configuration from './configuration/config-mapping.js';
import { PrismaModule } from './database/prisma.module.js';
import { CustomExceptionFilter } from './filters/custom-exception.filter.js';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [configuration],
      validationSchema: envSchemaValidation,
    }),

    PrismaModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: CustomExceptionFilter,
    },
  ],
  exports: [ConfigModule, PrismaModule],
})
export class CoreModule {}
