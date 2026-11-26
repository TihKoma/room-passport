import { TrashBin } from '@gravity-ui/icons';
import { Button, type ButtonProps, Icon } from '@gravity-ui/uikit';
import { type FC, useCallback } from 'react';

import { galleryModel, useGalleryStore } from 'entities/Wallpaper';
import { notifySuccess } from 'shared/lib/notify';
import type { TWallpaperImageId } from 'shared/types';
import { useConfirmModal } from 'shared/ui';

import { useTranslation } from '../DeleteImageButton.i18n';

type TDeleteImageButtonProps = {
  imageId: TWallpaperImageId;
  buttonProps?: ButtonProps;
  onDeleteConfirm?: () => void;
};

export const DeleteImageButton: FC<TDeleteImageButtonProps> = (props) => {
  const { imageId, onDeleteConfirm, buttonProps } = props;
  const { t } = useTranslation();

  const { isLoading } = useGalleryStore();
  const confirmModal = useConfirmModal();

  const onOpenConfirmModal = useCallback(async () => {
    const isConfirmed = await confirmModal({
      title: t('deleteConfirmTitle'),
      message: t('deleteConfirmMessage'),
      confirmText: t('deleteButton'),
      cancelText: t('close'),
      loading: isLoading,
    });

    if (isConfirmed) {
      await galleryModel.removeImage(imageId).then(() => {
        notifySuccess(t('deleteSuccess'));
        onDeleteConfirm?.();
      });
    }
  }, [confirmModal, imageId, isLoading, onDeleteConfirm, t]);

  return (
    <Button view={'flat'} size={'l'} onClick={onOpenConfirmModal} {...buttonProps}>
      <Icon data={TrashBin} />
    </Button>
  );
};
