import { Injectable } from '@nestjs/common';

import { PaginatedResult } from '../../../core/database/index.js';
import { FindAllUsersDto } from '../dtos/find-all-users.dto.js';
import { UserResponseDto } from '../dtos/user-response.dto.js';
import { UserRepository } from '../repository/user.repository.js';

@Injectable()
export class FindAllUsersUsecase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(
    query: FindAllUsersDto,
  ): Promise<PaginatedResult<UserResponseDto>> {
    const result = await this.userRepository.findPaginated(
      {
        role: query.role,
        status: query.status,
        search: query.search,
      },
      {
        page: query.page,
        limit: query.limit,
      },
    );

    return new PaginatedResult<UserResponseDto>(
      result.data.map((user) => UserResponseDto.fromEntity(user)),
      result.totalCount,
      result.page,
      result.limit,
    );
  }
}
