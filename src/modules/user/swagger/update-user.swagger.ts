import { applyDecorators } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam } from '@nestjs/swagger';

import { ApiErrorResponse } from '../../../common/decorators/api-error-response.decorator.js';
import { ApiSuccessResponse } from '../../../common/decorators/api-success-response.decorator.js';
import { UpdateUserDto } from '../dtos/update-user.dto.js';
import { UserResponseDto } from '../dtos/user-response.dto.js';

export function UpdateUserSwagger(): MethodDecorator & ClassDecorator {
  return applyDecorators(
    ApiOperation({
      summary: 'Update a user',
      description: 'Updates user profile details, role, or status by UUID.',
    }),
    ApiParam({
      name: 'id',
      description: 'User UUID',
      format: 'uuid',
      example: '550e8400-e29b-41d4-a716-446655440000',
    }),
    ApiBody({ type: UpdateUserDto }),
    ApiSuccessResponse(UserResponseDto, {
      description: 'User updated successfully.',
    }),
    ApiErrorResponse(400, 'Bad Request - Validation failed'),
    ApiErrorResponse(401, 'Unauthorized - Authentication is required'),
    ApiErrorResponse(403, 'Forbidden - Admin access required'),
    ApiErrorResponse(404, 'Not Found - User not found'),
    ApiErrorResponse(409, 'Conflict - Email already exists'),
    ApiErrorResponse(500, 'Internal Server Error'),
  );
}
