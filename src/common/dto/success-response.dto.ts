import { ApiProperty } from '@nestjs/swagger';

export class SuccessResponseDto {
  @ApiProperty({
    example: true,
    description: 'Indicates whether the request succeeded.',
  })
  success!: boolean;

  @ApiProperty({
    example: 200,
    description: 'HTTP status code.',
  })
  statusCode!: number;

  @ApiProperty({
    example: 'Request completed successfully',
    description: 'Response message.',
  })
  message!: string;

  @ApiProperty({
    description: 'The response payload.',
  })
  data!: unknown;

  @ApiProperty({
    example: '2026-12-23T00:00:00.000Z',
    format: 'date-time',
    description: 'Response timestamp.',
  })
  timestamp!: string;

  @ApiProperty({
    example: '/api/welcome',
    description: 'Request path.',
  })
  path!: string;
}