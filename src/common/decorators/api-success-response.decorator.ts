
import { Type, applyDecorators } from '@nestjs/common';
import {
  ApiExtraModels,
  ApiOkResponse,
  getSchemaPath,
} from '@nestjs/swagger';

import { SuccessResponseDto } from '../dto/success-response.dto.js';

interface ApiSuccessResponseOptions {
  isArray?: boolean;
  description?: string;
}

type ResponseDataType =
  | Type<unknown>
  | StringConstructor
  | NumberConstructor
  | BooleanConstructor;

export function ApiSuccessResponse(
  dataType: ResponseDataType,
  options: ApiSuccessResponseOptions = {},
): MethodDecorator & ClassDecorator {
  const { isArray = false, description = 'Request completed successfully.' } =
    options;

  const isPrimitive =
    dataType === String ||
    dataType === Number ||
    dataType === Boolean;

  let dataSchema: Record<string, unknown>;

  if (dataType === String) {
    dataSchema = { type: 'string' };
  } else if (dataType === Number) {
    dataSchema = { type: 'number' };
  } else if (dataType === Boolean) {
    dataSchema = { type: 'boolean' };
  } else {
    dataSchema = { $ref: getSchemaPath(dataType) };
  }

  if (isArray) {
    dataSchema = {
      type: 'array',
      items: dataSchema,
    };
  }

  const responseSchema = {
    allOf: [
      { $ref: getSchemaPath(SuccessResponseDto) },
      {
        type: 'object',
        properties: {
          data: dataSchema,
        },
      },
    ],
  };

  if (isPrimitive) {
    return applyDecorators(
      ApiExtraModels(SuccessResponseDto),
      ApiOkResponse({
        description,
        schema: responseSchema,
      }),
    );
  }

  return applyDecorators(
    ApiExtraModels(SuccessResponseDto, dataType),
    ApiOkResponse({
      description,
      schema: responseSchema,
    }),
  );
}
