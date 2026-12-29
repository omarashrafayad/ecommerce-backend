
export class PaginatedResult<T> {
  data: T[];

  totalCount: number;

  page: number;

  limit: number | undefined;

  pageCount: number;

  constructor(
    data: T[],
    totalCount: number,
    page = 1,
    limit?: number,
  ) {
    this.data = data;
    this.totalCount = totalCount;
    this.page = page;
    this.limit = limit;

    this.pageCount = limit
      ? Math.ceil(totalCount / limit)
      : totalCount > 0
        ? 1
        : 0;
  }
}
