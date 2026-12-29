import { Injectable } from '@nestjs/common';

import { AppNotFoundException } from '../../../common/exceptions/app-not-found.exception.js';
import { UserResponseDto } from '../dtos/user-response.dto.js';
import { UserRepository } from '../repository/user.repository.js';

@Injectable()
export class FindUserByIdUsecase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: string): Promise<UserResponseDto> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new AppNotFoundException('User not found', 'USER_NOT_FOUND');
    }

    return UserResponseDto.fromEntity(user);
  }
}
