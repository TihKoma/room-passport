import { createTranslation } from '@yandex-infradev/shared/i18next';

import { en } from './en';
import { ru } from './ru';

export const { t, useTranslation } = createTranslation<typeof ru>({ ru, en });
