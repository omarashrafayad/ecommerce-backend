import { Injectable } from '@nestjs/common';

import { PaginatedResult } from '../../core/database/index.js';
import {
  CreateUserDto,
  FindAllUsersDto,
  UpdateUserDto,
  UserResponseDto,
} from './dtos/index.js';
import {
  CreateUserUsecase,
  DeactivateUserUsecase,
  FindAllUsersUsecase,
  FindUserByEmailUsecase,
  FindUserByIdUsecase,
  UpdateUserUsecase,
} from './use-cases/index.js';

@Injectable()
export class UserService {
  constructor(
    private readonly createUserUsecase: CreateUserUsecase,
    private readonly findUserByIdUsecase: FindUserByIdUsecase,
    private readonly findUserByEmailUsecase: FindUserByEmailUsecase,
    private readonly findAllUsersUsecase: FindAllUsersUsecase,
    private readonly updateUserUsecase: UpdateUserUsecase,
    private readonly deactivateUserUsecase: DeactivateUserUsecase,
  ) {}

  create(body: CreateUserDto): Promise<UserResponseDto> {
    return this.createUserUsecase.execute(body);
  }

  findById(id: string): Promise<UserResponseDto> {
    return this.findUserByIdUsecase.execute(id);
  }

  findByEmail(email: string): Promise<UserResponseDto> {
    return this.findUserByEmailUsecase.execute(email);
  }

  findAll(
    query: FindAllUsersDto,
  ): Promise<PaginatedResult<UserResponseDto>> {
    return this.findAllUsersUsecase.execute(query);
  }

  updateById(id: string, body: UpdateUserDto): Promise<UserResponseDto> {
    return this.updateUserUsecase.execute(id, body);
  }

  deactivateById(id: string): Promise<void> {
    return this.deactivateUserUsecase.execute(id);
  }
}
