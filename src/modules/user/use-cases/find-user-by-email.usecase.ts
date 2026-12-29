import { Injectable } from '@nestjs/common';

import { AppNotFoundException } from '../../../common/exceptions/app-not-found.exception.js';
import { UserResponseDto } from '../dtos/user-response.dto.js';
import { UserRepository } from '../repository/user.repository.js';

@Injectable()
export class FindUserByEmailUsecase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(email: string): Promise<UserResponseDto> {
    const normalizedEmail = email.trim().toLowerCase();
    const user = await this.userRepository.findByEmail(normalizedEmail);

    if (!user) {
      throw new AppNotFoundException('User not found', 'USER_NOT_FOUND');
    }

    return UserResponseDto.fromEntity(user);
  }
}
