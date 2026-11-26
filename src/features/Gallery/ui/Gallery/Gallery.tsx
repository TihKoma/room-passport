import { Skeleton } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, useEffect } from 'react';

import { type TWallpaperImage, galleryModel, useGalleryStore } from 'entities/Wallpaper';
import { TEST_ID } from 'shared/const/testid';
import EmptyStateImage from 'shared/images/not_found_image.svg?react';
import { EmptyState, WallpaperImage } from 'shared/ui';

import { useTranslation } from '../../Gallery.i18n';

import s from './Gallery.module.scss';

type TGalleryProps = {
  onImageClick?: (imageData: TWallpaperImage) => void;
  compact?: boolean;
};

export const Gallery: FC<TGalleryProps> = (props) => {
  const { compact = false, onImageClick } = props;
  const { t } = useTranslation();

  const { imagesList, isLoading } = useGalleryStore();

  useEffect(() => {
    void galleryModel.init();
  }, []);

  if (isLoading) {
    return (
      <div className={clsx(s.loader, { [s.compact]: compact })}>
        {Array.from({ length: compact ? 6 : 8 }).map((_, index) => (
          <Skeleton className={s.skeleton} key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className={clsx(s.root, { [s.compact]: compact })} data-qa={TEST_ID.galleryPage.root}>
      {imagesList && imagesList.length > 0 ? (
        <div className={s.grid}>
          {imagesList.map((image) => (
            <div
              key={image.id}
              className={s.imageContainer}
              onClick={() => onImageClick?.(image)}
              data-qa={TEST_ID.galleryPage.galleryImage}
            >
              <WallpaperImage src={image.imageFile} className={s.image} />
            </div>
          ))}
        </div>
      ) : (
        <EmptyState image={<EmptyStateImage />} description={t('emptyState')} />
      )}
    </div>
  );
};
