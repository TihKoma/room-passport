import { Skeleton, Text } from '@gravity-ui/uikit';
import { format } from 'date-fns';
import { type FC } from 'react';

import { useLastWallpaperDistributionStore } from 'entities/Wallpaper/model';

import { useTranslation } from '../../LastWallpaperDistribution.i18n';

import s from './LastWallpaperDistribution.module.scss';

const formatDistributionTime = (runAt?: string | null) => (runAt ? format(new Date(runAt), 'HH:mm') : '-');

export const LastWallpaperDistribution: FC = () => {
  const { t } = useTranslation();
  const { data, isLoading } = useLastWallpaperDistributionStore();

  const lastDistributionDate = formatDistributionTime(data?.lastRunAt);
  const nextDistributionDate = formatDistributionTime(data?.nextRunAt);

  return (
    <div className={s.root}>
      {isLoading ? (
        <Skeleton style={{ width: 200, height: 14 }} />
      ) : (
        <Text variant={'body-short'} color={'secondary'}>
          {t('wallpaperUpdateOn', { date: lastDistributionDate, nextDate: nextDistributionDate })}
        </Text>
      )}
    </div>
  );
};
