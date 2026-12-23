
import type { OpenAPIObject } from '@nestjs/swagger';

export const SWAGGER_CONFIG: Omit<
  OpenAPIObject,
  'paths' | 'components' | 'webhooks'
> = {
  openapi: '3.0.0',
  info: {
    title: 'E-commerce API',
    description:
      'RESTful API documentation for the E-commerce platform.',
    version: '1.0.0',
  },
  tags: [],
};
