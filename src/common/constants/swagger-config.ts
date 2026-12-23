
import { INestApplication } from '@nestjs/common';
import {
  DocumentBuilder,
  SwaggerModule,
} from '@nestjs/swagger';

import { API_TAGS } from './api-tags.constant.js';
import { SWAGGER_CONFIG } from './swagger-config.constant.js';

export class SwaggerConfig {
  static setup(app: INestApplication): void {
    const config = new DocumentBuilder()
      .setTitle(SWAGGER_CONFIG.info.title)
      .setDescription(SWAGGER_CONFIG.info.description!)
      .setVersion(SWAGGER_CONFIG.info.version)
      .addBearerAuth()
      .build();

    const document = SwaggerModule.createDocument(
      app,
      config,
    );

    document.tags = Object.values(API_TAGS).map(
      (tag) => ({ name: tag }),
    );

    SwaggerModule.setup('api/docs', app, document, {
      jsonDocumentUrl: 'api/docs-json',
      swaggerOptions: {
        persistAuthorization: true,
      },
    });
  }
}
