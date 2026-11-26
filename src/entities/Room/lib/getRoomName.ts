import { getLanguage } from 'shared/lib/i18n';

import type { TRoom } from '../api';

export const getRoomName = (room: TRoom): string => {
  const language = getLanguage();

  return language === 'ru' ? room.nameRu : room.nameEn;
};
