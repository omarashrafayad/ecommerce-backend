import { applyDecorators } from '@nestjs/common';
import {
  ApiNoContentResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';

import { ApiErrorResponse } from '../../../common/decorators/api-error-response.decorator.js';

export function DeleteUserSwagger(): MethodDecorator & ClassDecorator {
  return applyDecorators(
    ApiOperation({
      summary: 'Deactivate a user',
      description: 'Marks a user account as INACTIVE (soft deactivation).',
    }),
    ApiParam({
      name: 'id',
      description: 'User UUID',
      format: 'uuid',
      example: '550e8400-e29b-41d4-a716-446655440000',
    }),
    ApiNoContentResponse({
      description: 'User deactivated successfully.',
    }),
    ApiErrorResponse(400, 'Bad Request - Invalid UUID'),
    ApiErrorResponse(401, 'Unauthorized - Authentication is required'),
    ApiErrorResponse(403, 'Forbidden - Admin access required'),
    ApiErrorResponse(404, 'Not Found - User not found'),
    ApiErrorResponse(500, 'Internal Server Error'),
  );
}
