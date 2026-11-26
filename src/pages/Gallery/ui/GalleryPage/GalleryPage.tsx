import { Plus } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { useCallback } from 'react';

import { type TWallpaperImage, galleryModel } from 'entities/Wallpaper';
import { DeleteImageButton } from 'features/DeleteImageButton';
import { Gallery } from 'features/Gallery';
import { useShowImagePreviewModal } from 'features/ImagePreview';
import { showUploadImageModal } from 'features/UploadImage';
import { routes } from 'shared/const/routes';
import { TEST_ID } from 'shared/const/testid';
import { PageLayout } from 'shared/ui';

import { useTranslation } from '../../lib';

const onAddImageClick = () => {
  showUploadImageModal((imageFile) => {
    galleryModel.uploadImage(imageFile);
  });
};

export const GalleryPage = () => {
  const { t } = useTranslation();
  const showImagePreviewModal = useShowImagePreviewModal();

  const onImageClick = useCallback(
    (imageData: TWallpaperImage) => {
      showImagePreviewModal(imageData, {
        actions: (closeModal) => <DeleteImageButton imageId={imageData.id} onDeleteConfirm={closeModal} />,
      });
    },
    [showImagePreviewModal],
  );

  return (
    <PageLayout
      title={t('gallery')}
      actions={
        <Button size={'l'} onClick={onAddImageClick} qa={TEST_ID.galleryPage.addImageButton}>
          <Icon data={Plus} />
          {t('addImage')}
        </Button>
      }
      backButtonRoute={routes.wallpapers}
    >
      <Gallery onImageClick={onImageClick} />
    </PageLayout>
  );
};
