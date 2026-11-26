import { LocalStorageService } from '@yandex-infradev/shared/LocalStorageService';

import { APP_NAME } from 'shared/const/env';

type TAsideHeaderState = {
  compact: boolean;
};

export const asideHeaderStorage = new LocalStorageService<TAsideHeaderState>({
  appName: APP_NAME,
  id: 'asideHeader',
  version: 1,
  initialState: {
    compact: false,
  },
});
