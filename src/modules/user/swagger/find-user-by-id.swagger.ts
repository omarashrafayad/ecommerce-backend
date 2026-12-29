import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiParam } from '@nestjs/swagger';

import { ApiErrorResponse } from '../../../common/decorators/api-error-response.decorator.js';
import { ApiSuccessResponse } from '../../../common/decorators/api-success-response.decorator.js';
import { UserResponseDto } from '../dtos/user-response.dto.js';

export function FindUserByIdSwagger(): MethodDecorator & ClassDecorator {
  return applyDecorators(
    ApiOperation({
      summary: 'Get user by ID',
      description: 'Retrieves a single user by UUID.',
    }),
    ApiParam({
      name: 'id',
      description: 'User UUID',
      format: 'uuid',
      example: '550e8400-e29b-41d4-a716-446655440000',
    }),
    ApiSuccessResponse(UserResponseDto, {
      description: 'User retrieved successfully.',
    }),
    ApiErrorResponse(400, 'Bad Request - Invalid UUID'),
    ApiErrorResponse(401, 'Unauthorized - Authentication is required'),
    ApiErrorResponse(403, 'Forbidden - Admin access required'),
    ApiErrorResponse(404, 'Not Found - User not found'),
    ApiErrorResponse(500, 'Internal Server Error'),
  );
}
