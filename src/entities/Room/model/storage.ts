import { LocalStorageService } from '@yandex-infradev/shared/LocalStorageService';

import { APP_NAME } from 'shared/const/env';
import { defaultPaginationArgs } from 'shared/const/pagination';

import { type TPaginationStorage } from './types';

type TLocalStorageState = {
  pagination: TPaginationStorage;
};

export const storage = new LocalStorageService<TLocalStorageState>({
  appName: APP_NAME,
  id: 'roomsListPagination',
  version: 1,
  initialState: {
    pagination: {
      pageSize: defaultPaginationArgs.pageSize,
    },
  },
});
