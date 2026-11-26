import { Skeleton, Text } from '@gravity-ui/uikit';
import { useEvent } from '@yandex-infradev/shared/hooks';
import { clsx } from 'clsx';
import { type FC, type ReactEventHandler, type ReactNode, useEffect, useRef, useState } from 'react';

import { TEST_ID } from 'shared/const/testid';
import ImagePlaceholder from 'shared/images/image_placeholder.svg?react';
import previewMaskSrc from 'shared/images/preview_mask.svg?url';
import { rum } from 'shared/lib/rum';

import s from './WallpaperImage.module.scss';

type TWallpaperImageProps = {
  src: string;
  withMask?: boolean;
  title?: string;
  className?: string;
  badge?: string;
  actions?: ReactNode | ReactNode[];
};

export const WallpaperImage: FC<TWallpaperImageProps> = (props) => {
  const { className, title, src, badge, withMask = false, actions } = props;
  const [hasError, setHasError] = useState(false);
  const [previewMaskHasError, setPreviewMaskHasError] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(() => Boolean(src));
  const imgRef = useRef<HTMLImageElement>(null);

  const onError = useEvent<ReactEventHandler<HTMLImageElement>>(() => {
    rum.logError({
      block: 'shared.ui.WallpaperImage',
      error: new Error(`Can't load image for src ${src}`),
    });
    setIsImageLoading(false);
    setHasError(true);
  });

  const onLoad = useEvent<ReactEventHandler<HTMLImageElement>>(() => {
    setIsImageLoading(false);
  });

  const maskOnError = useEvent<ReactEventHandler<HTMLImageElement>>(() => {
    rum.logError({
      block: 'shared.ui.WallpaperImage',
      error: new Error(`Can't load image for src ${previewMaskSrc}`),
    });
    setPreviewMaskHasError(true);
  });

  useEffect(() => {
    setHasError(false);
    setIsImageLoading(Boolean(src));
  }, [src]);

  return (
    <div className={clsx(className, s.root)} data-qa={TEST_ID.components.WallpaperImage.image}>
      {src && !hasError ? (
        <>
          {actions && !isImageLoading ? <div className={s.actions}>{actions}</div> : null}
          <div className={s.imageFrame}>
            <img
              ref={imgRef}
              src={src}
              alt={title}
              className={clsx(s.image, isImageLoading && s.imageHidden)}
              onError={onError}
              onLoad={onLoad}
            />
            {isImageLoading ? <Skeleton className={s.skeleton} /> : null}
          </div>
        </>
      ) : (
        <ImagePlaceholder className={s.imagePlaceholder} />
      )}
      {withMask && !previewMaskHasError ? (
        <img src={previewMaskSrc} className={s.imageMask} onError={maskOnError} alt={'image mask'} />
      ) : null}
      {badge ? <Text className={s.badge}>{badge}</Text> : null}
    </div>
  );
};
