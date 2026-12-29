import { describe, expect, it, vi } from 'vitest';

import {
  DEFAULT_LIMIT,
  DEFAULT_PAGE,
  MAX_LIMIT,
  paginate,
  resolvePagination,
} from './pagination.util.js';

describe('pagination.util', () => {
  describe('resolvePagination', () => {
    it('uses default page and limit when omitted', () => {
      expect(resolvePagination()).toEqual({
        page: DEFAULT_PAGE,
        limit: DEFAULT_LIMIT,
        skip: 0,
      });
    });

    it('calculates skip and clamps out-of-range values', () => {
      expect(resolvePagination({ page: 3, limit: 20 })).toEqual({
        page: 3,
        limit: 20,
        skip: 40,
      });

      expect(resolvePagination({ page: 0, limit: 500 })).toEqual({
        page: 1,
        limit: MAX_LIMIT,
        skip: 0,
      });
    });
  });

  describe('paginate', () => {
    it('runs findItems and countItems and returns a PaginatedResult', async () => {
      const findItems = vi.fn().mockResolvedValue(['a', 'b']);
      const countItems = vi.fn().mockResolvedValue(25);

      const result = await paginate(findItems, countItems, {
        page: 2,
        limit: 10,
      });

      expect(findItems).toHaveBeenCalledWith({ page: 2, limit: 10, skip: 10 });
      expect(countItems).toHaveBeenCalledTimes(1);
      expect(result).toMatchObject({
        data: ['a', 'b'],
        totalCount: 25,
        page: 2,
        limit: 10,
        pageCount: 3,
      });
    });
  });
});
