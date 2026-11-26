import { ArrowDownToLine } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import queryString from 'query-string';
import { type FC } from 'react';

import { useRoomListStore } from 'entities/Room';

import { useTranslation } from '../../i18n';

export const DownloadRoomsButton: FC = () => {
  const { t } = useTranslation();
  const { filter } = useRoomListStore();

  const onDownloadClick = () => {
    const query = queryString.stringify({
      format: 'csv',
      ...filter,
    });

    window.open(`/back/confroom/rooms/?${query}`);
  };

  return (
    <Button size={'l'} view={'normal'} onClick={onDownloadClick}>
      <Icon data={ArrowDownToLine} />
      {t('downloadDocument')}
    </Button>
  );
};
