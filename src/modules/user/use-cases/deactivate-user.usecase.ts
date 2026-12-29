import { Injectable } from '@nestjs/common';

import { AppNotFoundException } from '../../../common/exceptions/app-not-found.exception.js';
import { UserStatus } from '../../../generated/prisma/client.js';
import { UserRepository } from '../repository/user.repository.js';

@Injectable()
export class DeactivateUserUsecase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: string): Promise<void> {
    const existingUser = await this.userRepository.findById(id);

    if (!existingUser) {
      throw new AppNotFoundException('User not found', 'USER_NOT_FOUND');
    }

    await this.userRepository.updateStatusById(id, UserStatus.INACTIVE);
  }
}
