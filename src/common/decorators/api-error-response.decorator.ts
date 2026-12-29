
import { applyDecorators } from '@nestjs/common';
import {
  ApiExtraModels,
  ApiResponse,
  getSchemaPath,
} from '@nestjs/swagger';

import { ErrorResponseDto } from '../dto/error-response.dto.js';

interface ApiErrorExample {
  message: string;
  errorCode?: string;
  details?: unknown;
}

function getErrorExample(statusCode: number): ApiErrorExample {
  switch (statusCode) {
    case 400:
      return {
        message: 'Validation failed',
        errorCode: 'VALIDATION_FAILED',
        details: [
          'email must be an email',
          'password must be longer than or equal to 8 characters',
        ],
      };

    case 401:
      return {
        message: 'Authentication is required.',
        errorCode: 'AUTHENTICATION_REQUIRED',
      };

    case 403:
      return {
        message: 'You do not have permission to perform this action.',
        errorCode: 'FORBIDDEN',
      };

    case 404:
      return {
        message: 'The requested resource was not found.',
        errorCode: 'RESOURCE_NOT_FOUND',
      };

    case 409:
      return {
        message: 'A resource conflict occurred.',
        errorCode: 'RESOURCE_CONFLICT',
      };

    case 500:
      return {
        message: 'Internal server error',
      };

    default:
      return {
        message: 'An unexpected error occurred.',
      };
  }
}

export function ApiErrorResponse(
  statusCode: number,
  description: string,
): MethodDecorator & ClassDecorator {
  const errorExample = getErrorExample(statusCode);

  const example = {
    statusCode,
    message: errorExample.message,
    ...(errorExample.errorCode && {
      errorCode: errorExample.errorCode,
    }),
    ...(errorExample.details !== undefined && {
      details: errorExample.details,
    }),
    timestamp: '2026-12-23T00:00:00.000Z',
    path: '/api/example',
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
                example: errorExample.message,
              },
            },
          },
        ],
        example,
      },
    }),
  );
}
