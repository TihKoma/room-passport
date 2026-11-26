import { createWithHAR } from '@yandex-infradev/playwright-helpers';

import { HAR_FOLDER, IS_UPDATE_HAR_FILES, WEB_SERVER_URL } from '../constants';

const PATTERNS = ['*/back/**', '*/center.yandex-team.ru/**', '*/yastatic.net/**'];

export const withHAR = createWithHAR({
  patterns: PATTERNS,
  isUpdate: IS_UPDATE_HAR_FILES,
  harFolder: HAR_FOLDER,
  webServerUrl: WEB_SERVER_URL,
  keepResponseHeaders: ['content-type', 'content-length'],
});
