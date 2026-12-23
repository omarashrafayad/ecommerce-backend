
import { applyDecorators } from '@nestjs/common';
import {
  ApiExtraModels,
  ApiResponse,
  getSchemaPath,
} from '@nestjs/swagger';

import { ErrorResponseDto } from '../dto/error-response.dto.js';

export function ApiErrorResponse(
  statusCode: number,
  description: string,
): MethodDecorator & ClassDecorator {
  const isServerError = statusCode >= 500;

  const example = {
    statusCode,
    message: isServerError
      ? 'Internal server error'
      : 'Validation failed',
    ...(!isServerError && {
      errorCode: 'VALIDATION_FAILED',
      details: [
        'email must be an email',
        'password must be longer than or equal to 8 characters',
      ],
    }),
    timestamp: '2026-12-23T00:00:00.000Z',
    path: '/api/products',
  };

  return applyDecorators(
    ApiExtraModels(ErrorResponseDto),
    ApiResponse({
      status: statusCode,
      description,
      schema: {
        allOf: [
          { $ref: getSchemaPath(ErrorResponseDto) },
          {
            type: 'object',
            properties: {
              statusCode: {
                type: 'number',
                example: statusCode,
              },
              message: {
                type: 'string',
                example: example.message,
              },
            },
          },
        ],
        example,
      },
    }),
  );
}
