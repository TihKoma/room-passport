import { Alert, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import { type TWallpaper, getWallpaperImageDisplaySource } from 'entities/Wallpaper';
import { ImagePreviewButton } from 'features/ImagePreview';
import { LocationsTreeCheckbox } from 'features/LocationsTreeCheckbox/ui/LocationsTreeCheckbox';
import { FormField } from 'shared/ui/components';
import { WallpaperImage } from 'shared/ui/components/WallpaperImage';

import { useTranslation } from '../../WallpaperDetails.i18n';

import s from './WallpaperDetails.module.scss';

export type TWallpaperDetailsProps = {
  wallpaper: TWallpaper | null;
  className?: string;
};

export const WallpaperDetails: FC<TWallpaperDetailsProps> = ({ wallpaper, className }) => {
  const { t } = useTranslation();

  if (wallpaper === null) {
    return null;
  }

  const isWifiQrPresent = wallpaper.isWifiQrPresent ?? false;

  return (
    <div className={clsx(className, s.details)}>
      <FormField label={t('titleLabel')} variant={'horizontal'} className={s.field}>
        <Text>{wallpaper.title}</Text>
      </FormField>

      <FormField label={t('descriptionLabel')} variant={'horizontal'} className={s.field}>
        <Text>{wallpaper.description}</Text>
      </FormField>

      <FormField label={t('imageLabel')} className={s.field} variant={'horizontal'}>
        <WallpaperImage
          src={getWallpaperImageDisplaySource(wallpaper.imageData, isWifiQrPresent)}
          title={wallpaper.title}
          className={s.imageField}
          actions={<ImagePreviewButton image={wallpaper.imageData} isWifiQrPresent={isWifiQrPresent} />}
        />
      </FormField>

      {wallpaper.imageData ? (
        <FormField label={t('wifiQrToggleLabel')} variant={'horizontal'} className={clsx(s.field, s.wifiQrField)}>
          {isWifiQrPresent ? t('wifiQrEnabledLabel') : t('wifiQrDisabledLabel')}
        </FormField>
      ) : null}

      {wallpaper.isDefault ? (
        <Alert theme={'info'} message={t('defaultWallpaperInfoMessage')} />
      ) : (
        <FormField label={t('locationsTreeLabel')} variant={'horizontal'} className={s.field}>
          <LocationsTreeCheckbox readonly />
        </FormField>
      )}
    </div>
  );
};
