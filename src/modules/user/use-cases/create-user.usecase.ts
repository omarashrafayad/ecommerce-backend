import { Injectable } from '@nestjs/common';

import { AppConflictException } from '../../../common/exceptions/app-conflict.exception.js';
import { hashPassword } from '../../../common/utils/password.util.js';
import { CreateUserDto } from '../dtos/create-user.dto.js';
import { UserResponseDto } from '../dtos/user-response.dto.js';
import { UserRepository } from '../repository/user.repository.js';

@Injectable()
export class CreateUserUsecase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(body: CreateUserDto): Promise<UserResponseDto> {
    const normalizedEmail = body.email.trim().toLowerCase();
    const existingUser = await this.userRepository.findByEmail(normalizedEmail);

    if (existingUser) {
      throw new AppConflictException(
        'User with this email already exists',
        'USER_EMAIL_ALREADY_EXISTS',
      );
    }

    const passwordHash = await hashPassword(body.password);

    const createdUser = await this.userRepository.create({
      email: normalizedEmail,
      passwordHash,
      firstName: body.firstName.trim(),
      lastName: body.lastName.trim(),
      ...(body.role !== undefined && { role: body.role }),
    });

    return UserResponseDto.fromEntity(createdUser);
  }
}
