import { applyDecorators } from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';

import { ApiErrorResponse } from '../../../common/decorators/api-error-response.decorator.js';
import { ApiSuccessResponse } from '../../../common/decorators/api-success-response.decorator.js';
import { PaginatedUsersResponseDto } from '../dtos/paginated-users-response.dto.js';

export function FindAllUsersSwagger(): MethodDecorator & ClassDecorator {
  return applyDecorators(
    ApiOperation({
      summary: 'List users',
      description: 'Returns a paginated list of users with optional filters.',
    }),
    ApiSuccessResponse(PaginatedUsersResponseDto, {
      description: 'Paginated users retrieved successfully.',
    }),
    ApiErrorResponse(400, 'Bad Request - Invalid query parameters'),
    ApiErrorResponse(401, 'Unauthorized - Authentication is required'),
    ApiErrorResponse(403, 'Forbidden - Admin access required'),
    ApiErrorResponse(500, 'Internal Server Error'),
  );
}
