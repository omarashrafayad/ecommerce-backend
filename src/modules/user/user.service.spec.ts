import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AppConflictException } from '../../common/exceptions/app-conflict.exception.js';
import { AppNotFoundException } from '../../common/exceptions/app-not-found.exception.js';
import { verifyPassword } from '../../common/utils/password.util.js';
import { PaginatedResult } from '../../core/database/index.js';
import { UserRole, UserStatus } from '../../generated/prisma/client.js';
import type { User } from '../../generated/prisma/client.js';
import { UserRepository } from './repository/user.repository.js';
import {
  CreateUserUsecase,
  DeactivateUserUsecase,
  FindAllUsersUsecase,
  FindUserByEmailUsecase,
  FindUserByIdUsecase,
  UpdateUserUsecase,
} from './use-cases/index.js';
import { UserService } from './user.service.js';

function createUserEntity(overrides: Partial<User> = {}): User {
  return {
    id: '550e8400-e29b-41d4-a716-446655440000',
    email: 'ahmed@example.com',
    passwordHash: 'salt:secret-hash',
    firstName: 'Ahmed',
    lastName: 'Ali',
    role: UserRole.CUSTOMER,
    status: UserStatus.ACTIVE,
    createdAt: new Date('2026-12-29T00:00:00.000Z'),
    updatedAt: new Date('2026-12-29T00:00:00.000Z'),
    ...overrides,
  };
}

describe('UserService', () => {
  let userService: UserService;
  let userRepositoryMock: {
    create: ReturnType<typeof vi.fn>;
    findById: ReturnType<typeof vi.fn>;
    findByEmail: ReturnType<typeof vi.fn>;
    findPaginated: ReturnType<typeof vi.fn>;
    updateById: ReturnType<typeof vi.fn>;
    updateStatusById: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    userRepositoryMock = {
      create: vi.fn(),
      findById: vi.fn(),
      findByEmail: vi.fn(),
      findPaginated: vi.fn(),
      updateById: vi.fn(),
      updateStatusById: vi.fn(),
    };

    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        { provide: UserRepository, useValue: userRepositoryMock },
        CreateUserUsecase,
        FindUserByIdUsecase,
        FindUserByEmailUsecase,
        FindAllUsersUsecase,
        UpdateUserUsecase,
        DeactivateUserUsecase,
        UserService,
      ],
    }).compile();

    userService = moduleRef.get<UserService>(UserService);
  });

  describe('create', () => {
    it('hashes the password, creates the user, and omits passwordHash in response', async () => {
      userRepositoryMock.findByEmail.mockResolvedValue(null);
      userRepositoryMock.create.mockImplementation(
        async (input: {
          email: string;
          passwordHash: string;
          firstName: string;
          lastName: string;
          role?: UserRole;
        }) =>
          createUserEntity({
            email: input.email,
            passwordHash: input.passwordHash,
            firstName: input.firstName,
            lastName: input.lastName,
            role: input.role ?? UserRole.CUSTOMER,
          }),
      );

      const response = await userService.create({
        email: '  Ahmed@Example.com ',
        password: 'StrongPassword123!',
        firstName: ' Ahmed ',
        lastName: ' Ali ',
      });

      expect(userRepositoryMock.findByEmail).toHaveBeenCalledWith(
        'ahmed@example.com',
      );
      const createdPayload = userRepositoryMock.create.mock.calls[0][0] as {
        passwordHash: string;
      };
      expect(createdPayload.passwordHash).not.toBe('StrongPassword123!');
      await expect(
        verifyPassword('StrongPassword123!', createdPayload.passwordHash),
      ).resolves.toBe(true);

      expect(response.email).toBe('ahmed@example.com');
      expect(response.firstName).toBe('Ahmed');
      expect('passwordHash' in response).toBe(false);
    });

    it('throws AppConflictException when email already exists', async () => {
      userRepositoryMock.findByEmail.mockResolvedValue(createUserEntity());

      await expect(
        userService.create({
          email: 'ahmed@example.com',
          password: 'StrongPassword123!',
          firstName: 'Ahmed',
          lastName: 'Ali',
        }),
      ).rejects.toThrow(AppConflictException);
    });
  });

  describe('findById', () => {
    it('throws AppNotFoundException when user does not exist', async () => {
      userRepositoryMock.findById.mockResolvedValue(null);

      await expect(
        userService.findById('550e8400-e29b-41d4-a716-446655440000'),
      ).rejects.toThrow(AppNotFoundException);
    });

    it('returns sanitized user response when found', async () => {
      const entity = createUserEntity();
      userRepositoryMock.findById.mockResolvedValue(entity);

      const result = await userService.findById(entity.id);

      expect(result.id).toBe(entity.id);
      expect('passwordHash' in result).toBe(false);
    });
  });

  describe('findAll', () => {
    it('returns paginated sanitized users', async () => {
      const entity = createUserEntity();
      userRepositoryMock.findPaginated.mockResolvedValue(
        new PaginatedResult([entity], 1, 1, 10),
      );

      const result = await userService.findAll({ page: 1, limit: 10 });

      expect(result.totalCount).toBe(1);
      expect(result.data).toHaveLength(1);
      expect(result.data[0].id).toBe(entity.id);
      expect('passwordHash' in result.data[0]).toBe(false);
    });
  });

  describe('updateById', () => {
    it('throws AppConflictException when changing to an email already used', async () => {
      const entity = createUserEntity();
      userRepositoryMock.findById.mockResolvedValue(entity);
      userRepositoryMock.findByEmail.mockResolvedValue(
        createUserEntity({
          id: '660e8400-e29b-41d4-a716-446655440000',
          email: 'taken@example.com',
        }),
      );

      await expect(
        userService.updateById(entity.id, { email: 'taken@example.com' }),
      ).rejects.toThrow(AppConflictException);
    });

    it('updates user and returns sanitized response', async () => {
      const entity = createUserEntity();
      const updated = createUserEntity({ firstName: 'Omar' });
      userRepositoryMock.findById.mockResolvedValue(entity);
      userRepositoryMock.updateById.mockResolvedValue(updated);

      const result = await userService.updateById(entity.id, {
        firstName: 'Omar',
      });

      expect(result.firstName).toBe('Omar');
      expect('passwordHash' in result).toBe(false);
    });
  });

  describe('deactivateById', () => {
    it('sets user status to INACTIVE', async () => {
      const entity = createUserEntity();
      userRepositoryMock.findById.mockResolvedValue(entity);
      userRepositoryMock.updateStatusById.mockResolvedValue(
        createUserEntity({ status: UserStatus.INACTIVE }),
      );

      await userService.deactivateById(entity.id);

      expect(userRepositoryMock.updateStatusById).toHaveBeenCalledWith(
        entity.id,
        UserStatus.INACTIVE,
      );
    });
  });
});
