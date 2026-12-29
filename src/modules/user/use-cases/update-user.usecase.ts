import { Injectable } from '@nestjs/common';

import { AppConflictException } from '../../../common/exceptions/app-conflict.exception.js';
import { AppNotFoundException } from '../../../common/exceptions/app-not-found.exception.js';
import { UpdateUserDto } from '../dtos/update-user.dto.js';
import { UserResponseDto } from '../dtos/user-response.dto.js';
import { UserRepository } from '../repository/user.repository.js';

@Injectable()
export class UpdateUserUsecase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: string, body: UpdateUserDto): Promise<UserResponseDto> {
    const existingUser = await this.userRepository.findById(id);

    if (!existingUser) {
      throw new AppNotFoundException('User not found', 'USER_NOT_FOUND');
    }

    const normalizedEmail = body.email?.trim().toLowerCase();

    if (normalizedEmail && normalizedEmail !== existingUser.email) {
      const emailOwner = await this.userRepository.findByEmail(normalizedEmail);

      if (emailOwner) {
        throw new AppConflictException(
          'User with this email already exists',
          'USER_EMAIL_ALREADY_EXISTS',
        );
      }
    }

    const updatedUser = await this.userRepository.updateById(id, {
      ...(normalizedEmail !== undefined && { email: normalizedEmail }),
      ...(body.firstName !== undefined && {
        firstName: body.firstName.trim(),
      }),
      ...(body.lastName !== undefined && { lastName: body.lastName.trim() }),
      ...(body.role !== undefined && { role: body.role }),
      ...(body.status !== undefined && { status: body.status }),
    });

    return UserResponseDto.fromEntity(updatedUser);
  }
}
