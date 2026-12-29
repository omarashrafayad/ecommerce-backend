import { Module } from '@nestjs/common';

import { UserRepository } from './repository/user.repository.js';
import {
  CreateUserUsecase,
  DeactivateUserUsecase,
  FindAllUsersUsecase,
  FindUserByEmailUsecase,
  FindUserByIdUsecase,
  UpdateUserUsecase,
} from './use-cases/index.js';
import { UserController } from './user.controller.js';
import { UserService } from './user.service.js';

const USER_USE_CASES = [
  CreateUserUsecase,
  FindUserByIdUsecase,
  FindUserByEmailUsecase,
  FindAllUsersUsecase,
  UpdateUserUsecase,
  DeactivateUserUsecase,
];

@Module({
  controllers: [UserController],
  providers: [UserRepository, ...USER_USE_CASES, UserService],
  exports: [UserService, UserRepository],
})
export class UserModule {}
