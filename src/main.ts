
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import type { ValidationError } from 'class-validator';
import helmet from 'helmet';

import { AppModule } from './app.module.js';
import { AppBadRequestException } from './common/exceptions/app-bad-request.exception.js';
import { SwaggerConfig } from './common/constants/swagger-config.js';

function flattenValidationErrors(
  errors: ValidationError[],
): string[] {
  return errors.flatMap((error) => {
    const currentErrors = Object.values(
      error.constraints ?? {},
    );

    const nestedErrors = flattenValidationErrors(
      error.children ?? [],
    );

    return [...currentErrors, ...nestedErrors];
  });
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable graceful shutdown hooks.
  app.enableShutdownHooks();

  const configService = app.get(ConfigService);

  const isProduction =
    configService.get<string>('app.environment') === 'production';

  app.use(
    helmet({
      strictTransportSecurity: isProduction
        ? {
            maxAge: 31536000,
            includeSubDomains: true,
          }
        : false,
    }),
  );

  const port = configService.get<number>('app.port', 3000);

  const frontendUrl = configService.getOrThrow<string>(
    'app.frontendUrl',
  );

  app.enableCors({
    origin: frontendUrl,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,

      exceptionFactory: (errors: ValidationError[]) => {
        const validationMessages =
          flattenValidationErrors(errors);

        return new AppBadRequestException(
          'Validation failed',
          'VALIDATION_FAILED',
          validationMessages,
        );
      },
    }),
  );

  SwaggerConfig.setup(app);

  await app.listen(port);
}

await bootstrap();
