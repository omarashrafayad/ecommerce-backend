
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ErrorResponseDto {
  @ApiProperty({
    example: 400,
    description: 'HTTP status code.',
  })
  statusCode!: number;

   @ApiProperty({
    description: 'Error message.',
    oneOf: [
      { type: 'string', example: 'Validation failed' },
      {
        type: 'array',
        items: { type: 'string' },
        example: [
          'email must be an email',
          'password must be longer than or equal to 8 characters',
        ],
      },
    ],
  })
  message!: string | string[];
  @ApiPropertyOptional({
    example: 'VALIDATION_FAILED',
    description: 'Application-specific error code.',
  })
  errorCode?: string;


  @ApiProperty({
    example: '2026-12-23T00:00:00.000Z',
    format: 'date-time',
    description: 'Error timestamp.',
  })
  timestamp!: string;

  @ApiProperty({
    example: '/api/products',
    description: 'Request path.',
  })
  path!: string;
   @ApiPropertyOptional({
    description: 'Additional error details.',
    type: 'object',
    additionalProperties: true,
  })
  details?: unknown;
}
