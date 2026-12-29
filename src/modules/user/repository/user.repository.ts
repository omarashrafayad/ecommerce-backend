import { Injectable } from '@nestjs/common';

import {
  PaginatedResult,
  PrismaService,
  paginate,
} from '../../../core/database/index.js';
import type {
  DbClient,
  PaginationOptions,
} from '../../../core/database/index.js';
import type {
  Prisma,
  User,
  UserRole,
  UserStatus,
} from '../../../generated/prisma/client.js';

export interface FindUsersFilter {
  role?: UserRole;
  status?: UserStatus;
  search?: string;
}

@Injectable()
export class UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  private getClient(tx?: DbClient): DbClient {
    return tx ?? this.prisma;
  }

  create(data: Prisma.UserCreateInput, tx?: DbClient): Promise<User> {
    return this.getClient(tx).user.create({ data });
  }

  findById(id: string, tx?: DbClient): Promise<User | null> {
    return this.getClient(tx).user.findUnique({ where: { id } });
  }

  findByEmail(email: string, tx?: DbClient): Promise<User | null> {
    return this.getClient(tx).user.findUnique({ where: { email } });
  }

  findPaginated(
    filters: FindUsersFilter,
    options: PaginationOptions,
    tx?: DbClient,
  ): Promise<PaginatedResult<User>> {
    const client = this.getClient(tx);
    const where: Prisma.UserWhereInput = {
      ...(filters.role && { role: filters.role }),
      ...(filters.status && { status: filters.status }),
      ...(filters.search && {
        OR: [
          { email: { contains: filters.search, mode: 'insensitive' } },
          { firstName: { contains: filters.search, mode: 'insensitive' } },
          { lastName: { contains: filters.search, mode: 'insensitive' } },
        ],
      }),
    };

    return paginate(
      ({ skip, limit }) =>
        client.user.findMany({
          where,
          skip,
          take: limit,
          orderBy: { createdAt: 'desc' },
        }),
      () => client.user.count({ where }),
      options,
    );
  }

  updateById(
    id: string,
    data: Prisma.UserUpdateInput,
    tx?: DbClient,
  ): Promise<User> {
    return this.getClient(tx).user.update({
      where: { id },
      data,
    });
  }

  updateStatusById(
    id: string,
    status: UserStatus,
    tx?: DbClient,
  ): Promise<User> {
    return this.getClient(tx).user.update({
      where: { id },
      data: { status },
    });
  }
}
