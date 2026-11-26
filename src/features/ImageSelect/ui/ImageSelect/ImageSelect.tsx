import { Button, Select } from '@gravity-ui/uikit';
import { type FC, useState } from 'react';

import { type TWallpaperImage, galleryModel, getWallpaperImageDisplaySource } from 'entities/Wallpaper';
import { Gallery } from 'features/Gallery';
import { ImagePreviewButton } from 'features/ImagePreview';
import { showUploadImageModal } from 'features/UploadImage';
import { TEST_ID } from 'shared/const/testid';
import { WallpaperImage } from 'shared/ui';

import { useTranslation } from '../../ImageSelect.i18n';

import s from './ImageSelect.module.scss';

type TImageSelectProps = {
  selectedImage?: TWallpaperImage;
  onChange: (image: TWallpaperImage | null) => void;
  errorMessage?: string;
  withMask?: boolean;
  isWifiQrPresent?: boolean;
};

export const ImageSelect: FC<TImageSelectProps> = (props) => {
  const { onChange, selectedImage, errorMessage, withMask, isWifiQrPresent = false } = props;
  const { t } = useTranslation();

  const [open, setOpen] = useState(false);

  const onImageClick = (imageData: TWallpaperImage) => {
    onChange(imageData);
    setOpen(false);
  };

  const onAddImageClick = () => {
    showUploadImageModal(async (imageFile) => {
      const image = await galleryModel.uploadImage(imageFile);

      if (image) {
        onChange(image);
      }
    });
  };

  return (
    <div className={s.root} data-qa={TEST_ID.components.ImageSelect.root}>
      <Select
        className={s.select}
        popupClassName={s.popup}
        placeholder={selectedImage ? t('selectAnotherImage') : t('selectImage')}
        open={open}
        errorMessage={errorMessage}
        validationState={errorMessage ? 'invalid' : undefined}
        onOpenChange={setOpen}
        renderPopup={() => {
          return (
            <div className={s.imageSelectContainer}>
              <Gallery onImageClick={onImageClick} compact />
              <Button view={'normal'} size={'l'} onClick={onAddImageClick}>
                {t('uploadButton')}
              </Button>
            </div>
          );
        }}
      />
      {selectedImage ? (
        <WallpaperImage
          className={s.imagePreview}
          src={getWallpaperImageDisplaySource(selectedImage, isWifiQrPresent)}
          withMask={withMask}
          actions={<ImagePreviewButton image={selectedImage} withMask={withMask} isWifiQrPresent={isWifiQrPresent} />}
        />
      ) : null}
    </div>
  );
};
