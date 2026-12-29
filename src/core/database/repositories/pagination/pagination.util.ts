import { PaginatedResult } from './paginated-result.js';
import type { PaginationOptions } from './pagination-options.interface.js';

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 100;

export interface ResolvedPagination {
  page: number;
  limit: number;
  skip: number;
}

export function resolvePagination(
  options: PaginationOptions = {},
): ResolvedPagination {
  const page = Math.max(DEFAULT_PAGE, Math.floor(options.page ?? DEFAULT_PAGE));
  const limit = Math.min(
    MAX_LIMIT,
    Math.max(1, Math.floor(options.limit ?? DEFAULT_LIMIT)),
  );
  const skip = (page - 1) * limit;

  return { page, limit, skip };
}

export async function paginate<T>(
  findItems: (pagination: ResolvedPagination) => Promise<T[]>,
  countItems: () => Promise<number>,
  options: PaginationOptions = {},
): Promise<PaginatedResult<T>> {
  const pagination = resolvePagination(options);

  const [data, totalCount] = await Promise.all([
    findItems(pagination),
    countItems(),
  ]);

  return new PaginatedResult<T>(
    data,
    totalCount,
    pagination.page,
    pagination.limit,
  );
}
