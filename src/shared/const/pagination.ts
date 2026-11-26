import type { TPaginationArgs } from 'shared/types';

export const defaultPaginationArgs: Required<TPaginationArgs> = {
  page: 1,
  pageSize: 10,
};

export const paginationSizes = [10, 20, 50, 100];
