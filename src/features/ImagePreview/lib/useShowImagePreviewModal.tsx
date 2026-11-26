import { showModal } from '@yandex-infradev/show-modal';
import { type ReactNode, useCallback } from 'react';

import { type TWallpaperImage, getWallpaperImageDisplaySource } from 'entities/Wallpaper';

import { useTranslation } from '../ImagePreview.i18n';
import { ImagePreviewModal } from '../ui/ImagePreviewModal';

type TShowImagePreviewModalOptions = {
  withMask?: boolean;
  isWifiQrPresent?: boolean;
  actions?: (closeModal: () => void) => ReactNode | ReactNode[];
};

export const useShowImagePreviewModal = () => {
  const { t } = useTranslation();

  return useCallback(
    async (imageData: TWallpaperImage, options?: TShowImagePreviewModalOptions) => {
      await showModal({
        render: (resolve) => {
          const actions = options?.actions ? options.actions(resolve) : undefined;
          const isWifiQrPresent = options?.isWifiQrPresent ?? false;

          return (
            <ImagePreviewModal
              title={t('wallpaperImagePreviewTitle')}
              onClose={resolve}
              imageUrl={getWallpaperImageDisplaySource(imageData, isWifiQrPresent)}
              visible
              actions={actions}
              withMask={options?.withMask}
            />
          );
        },
      });
    },
    [t],
  );
};
