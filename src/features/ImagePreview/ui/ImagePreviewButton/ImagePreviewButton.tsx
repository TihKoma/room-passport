import { ChevronsExpandUpRight } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { type TWallpaperImage } from 'entities/Wallpaper';

import { useTranslation } from '../../ImagePreview.i18n';
import { useShowImagePreviewModal } from '../../lib/useShowImagePreviewModal';

type TImagePreviewButtonProps = {
  image: TWallpaperImage;
  withMask?: boolean;
  isWifiQrPresent?: boolean;
};

export const ImagePreviewButton: FC<TImagePreviewButtonProps> = ({ image, withMask, isWifiQrPresent = false }) => {
  const { t } = useTranslation();
  const showImagePreviewModal = useShowImagePreviewModal();

  return (
    <Button
      view={'normal-contrast'}
      size={'s'}
      onClick={() => showImagePreviewModal(image, { withMask, isWifiQrPresent })}
    >
      {t('wallpaperImagePreviewButton')} <Icon data={ChevronsExpandUpRight} />
    </Button>
  );
};
