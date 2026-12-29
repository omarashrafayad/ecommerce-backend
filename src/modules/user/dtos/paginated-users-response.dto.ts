import { ApiProperty } from '@nestjs/swagger';

import { UserResponseDto } from './user-response.dto.js';

export class PaginatedUsersResponseDto {
  @ApiProperty({
    description: 'List of users for the current page',
    type: [UserResponseDto],
  })
  data: UserResponseDto[];

  @ApiProperty({
    description: 'Total number of matching users',
    example: 42,
  })
  totalCount: number;

  @ApiProperty({
    description: 'Current page number',
    example: 1,
  })
  page: number;

  @ApiProperty({
    description: 'Items per page',
    example: 10,
  })
  limit: number;

  @ApiProperty({
    description: 'Total number of pages',
    example: 5,
  })
  pageCount: number;
}
