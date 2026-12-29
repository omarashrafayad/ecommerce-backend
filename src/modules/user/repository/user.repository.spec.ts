import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { DbClient, PrismaService } from '../../../core/database/index.js';
import { UserRole, UserStatus } from '../../../generated/prisma/client.js';
import type { User } from '../../../generated/prisma/client.js';
import { UserRepository } from './user.repository.js';

function createMockUser(overrides: Partial<User> = {}): User {
  return {
    id: '550e8400-e29b-41d4-a716-446655440000',
    email: 'ahmed@example.com',
    passwordHash: 'salt:hashed',
    firstName: 'Ahmed',
    lastName: 'Ali',
    role: UserRole.CUSTOMER,
    status: UserStatus.ACTIVE,
    createdAt: new Date('2026-12-29T00:00:00.000Z'),
    updatedAt: new Date('2026-12-29T00:00:00.000Z'),
    ...overrides,
  };
}

describe('UserRepository', () => {
  let userRepository: UserRepository;
  let prismaMock: {
    user: {
      create: ReturnType<typeof vi.fn>;
      findUnique: ReturnType<typeof vi.fn>;
      findMany: ReturnType<typeof vi.fn>;
      count: ReturnType<typeof vi.fn>;
      update: ReturnType<typeof vi.fn>;
    };
  };

  beforeEach(() => {
    prismaMock = {
      user: {
        create: vi.fn(),
        findUnique: vi.fn(),
        findMany: vi.fn(),
        count: vi.fn(),
        update: vi.fn(),
      },
    };

    userRepository = new UserRepository(
      prismaMock as unknown as PrismaService,
    );
  });

  it('finds a user by id using default prisma client', async () => {
    const user = createMockUser();
    prismaMock.user.findUnique.mockResolvedValue(user);

    const result = await userRepository.findById(user.id);

    expect(result).toEqual(user);
    expect(prismaMock.user.findUnique).toHaveBeenCalledWith({
      where: { id: user.id },
    });
  });

  it('uses provided transaction client when tx is passed', async () => {
    const user = createMockUser();
    const txMock = {
      user: {
        findUnique: vi.fn().mockResolvedValue(user),
      },
    };

    const result = await userRepository.findByEmail(
      user.email,
      txMock as unknown as DbClient,
    );

    expect(result).toEqual(user);
    expect(txMock.user.findUnique).toHaveBeenCalledWith({
      where: { email: user.email },
    });
    expect(prismaMock.user.findUnique).not.toHaveBeenCalled();
  });

  it('builds filters and paginates users', async () => {
    const users = [createMockUser()];
    prismaMock.user.findMany.mockResolvedValue(users);
    prismaMock.user.count.mockResolvedValue(1);

    const result = await userRepository.findPaginated(
      {
        role: UserRole.CUSTOMER,
        status: UserStatus.ACTIVE,
        search: 'ahmed',
      },
      { page: 1, limit: 10 },
    );

    expect(prismaMock.user.findMany).toHaveBeenCalledWith({
      where: {
        role: UserRole.CUSTOMER,
        status: UserStatus.ACTIVE,
        OR: [
          { email: { contains: 'ahmed', mode: 'insensitive' } },
          { firstName: { contains: 'ahmed', mode: 'insensitive' } },
          { lastName: { contains: 'ahmed', mode: 'insensitive' } },
        ],
      },
      skip: 0,
      take: 10,
      orderBy: { createdAt: 'desc' },
    });
    expect(result).toMatchObject({
      data: users,
      totalCount: 1,
      page: 1,
      limit: 10,
      pageCount: 1,
    });
  });
});
