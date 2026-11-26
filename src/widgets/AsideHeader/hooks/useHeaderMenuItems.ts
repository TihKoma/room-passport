import { Video } from '@gravity-ui/icons';
import { type MenuItem } from '@gravity-ui/navigation/build/esm/components/types';
import { useMemo } from 'react';

import { useTranslation } from 'app/i18n';
import { routes } from 'shared/const/routes';

export const useHeaderMenuItems = () => {
  const { t } = useTranslation();

  return useMemo<MenuItem[]>(
    () => [
      {
        id: 'room_passport',
        title: t('roomPassport'),
        icon: Video,
        link: routes.roomsList,
        current: true,
      },
    ],
    [t],
  );
};
