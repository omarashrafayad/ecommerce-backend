import { applyDecorators } from '@nestjs/common';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiExtraModels,
  ApiOperation,
  getSchemaPath,
} from '@nestjs/swagger';

import { ApiErrorResponse } from '../../../common/decorators/api-error-response.decorator.js';
import { SuccessResponseDto } from '../../../common/dto/success-response.dto.js';
import { CreateUserDto } from '../dtos/create-user.dto.js';
import { UserResponseDto } from '../dtos/user-response.dto.js';

export function CreateUserSwagger(): MethodDecorator & ClassDecorator {
  return applyDecorators(
    ApiOperation({
      summary: 'Create a user',
      description: 'Creates a new user account.',
    }),
    ApiBody({ type: CreateUserDto }),
    ApiExtraModels(SuccessResponseDto, UserResponseDto),
    ApiCreatedResponse({
      description: 'User created successfully.',
      schema: {
        allOf: [
          { $ref: getSchemaPath(SuccessResponseDto) },
          {
            type: 'object',
            properties: {
              statusCode: { type: 'number', example: 201 },
              data: { $ref: getSchemaPath(UserResponseDto) },
            },
          },
        ],
      },
    }),
    ApiErrorResponse(400, 'Bad Request - Validation failed'),
    ApiErrorResponse(401, 'Unauthorized - Authentication is required'),
    ApiErrorResponse(403, 'Forbidden - Admin access required'),
    ApiErrorResponse(409, 'Conflict - Email already exists'),
    ApiErrorResponse(500, 'Internal Server Error'),
  );
}
