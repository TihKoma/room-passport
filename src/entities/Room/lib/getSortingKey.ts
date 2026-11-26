import { type TableSortState } from '@gravity-ui/uikit';

import { SortingColumnKey } from '../api';

export const getSortingKey = (value: TableSortState) => {
  if (value.length === 0) {
    return '';
  }

  const sortKey = SortingColumnKey[value[0].column as keyof typeof SortingColumnKey];

  if (value[0].order === 'asc') {
    return sortKey;
  }

  if (value[0].order === 'desc') {
    return sortKey ? `-${sortKey}` : '';
  }

  return '';
};
