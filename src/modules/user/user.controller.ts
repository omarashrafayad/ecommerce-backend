import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

import { API_TAGS } from '../../common/constants/api-tags.constant.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { Role } from '../../common/enums/role.enum.js';
import { PaginatedResult } from '../../core/database/index.js';
import { RolesGuard } from '../../core/guards/roles.guard.js';
import {
  CreateUserDto,
  FindAllUsersDto,
  UpdateUserDto,
  UserIdDto,
  UserResponseDto,
} from './dtos/index.js';
import {
  CreateUserSwagger,
  DeleteUserSwagger,
  FindAllUsersSwagger,
  FindUserByIdSwagger,
  UpdateUserSwagger,
} from './swagger/index.js';
import { UserService } from './user.service.js';

@ApiTags(API_TAGS.USERS)
@ApiBearerAuth()
@UseGuards(RolesGuard)
@Controller('api/users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @CreateUserSwagger()
  @Post()
  @Roles(Role.ADMIN)
  create(@Body() body: CreateUserDto): Promise<UserResponseDto> {
    return this.userService.create(body);
  }

  @FindAllUsersSwagger()
  @Get()
  @Roles(Role.ADMIN)
  findAll(
    @Query() query: FindAllUsersDto,
  ): Promise<PaginatedResult<UserResponseDto>> {
    return this.userService.findAll(query);
  }

  @FindUserByIdSwagger()
  @Get(':id')
  @Roles(Role.ADMIN)
  findById(@Param() param: UserIdDto): Promise<UserResponseDto> {
    return this.userService.findById(param.id);
  }

  @UpdateUserSwagger()
  @Patch(':id')
  @Roles(Role.ADMIN)
  updateById(
    @Param() param: UserIdDto,
    @Body() body: UpdateUserDto,
  ): Promise<UserResponseDto> {
    return this.userService.updateById(param.id, body);
  }

  @DeleteUserSwagger()
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Roles(Role.ADMIN)
  deactivateById(@Param() param: UserIdDto): Promise<void> {
    return this.userService.deactivateById(param.id);
  }
}
