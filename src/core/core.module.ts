import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { envSchemaValidation } from './configuration/env-schema-validation.js';
import configuration from './configuration/config-mapping.js';
import { PrismaModule } from './database/prisma.module.js';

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
  exports: [ConfigModule, PrismaModule],
})
export class CoreModule {}