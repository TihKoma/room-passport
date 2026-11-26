import { Loader } from '@gravity-ui/uikit';
import { type FC, useState } from 'react';

import { notifySuccess } from 'shared/lib/notify';
import { FileDropZone, FormDialog } from 'shared/ui/components';

import { useTranslation } from '../UploadImage.i18n';

import s from './UploadImageModal.module.scss';

type TUploadImageModal = {
  onSubmit: (imageFile: File) => void;
  onClose: () => void;
};

export const UploadImageModal: FC<TUploadImageModal> = (props) => {
  const { onSubmit, onClose } = props;
  const { t } = useTranslation();

  const [open, setOpen] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageFiles, setImageFiles] = useState<File[] | null>(null);

  const onOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      onClose();
    }

    setOpen(nextOpen);
  };

  const onImageChange = (files: File[] | null) => {
    setImageFiles(files);
  };

  const onImageUpload = async () => {
    if (!imageFiles) {
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit(imageFiles[0]);
      notifySuccess(t('imageUploaded'));
    } finally {
      setOpen(false);
    }
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t('title')}
      submitButtonText={t('submit')}
      submitDisabled={!imageFiles || imageFiles?.length === 0}
      loading={isSubmitting}
      onSubmit={onImageUpload}
    >
      {isSubmitting ? (
        <div className={s.loader}>
          <Loader />
        </div>
      ) : (
        <FileDropZone
          dropZoneClassName={s.dropZone}
          previewContainerClassName={s.previewContainer}
          accept={['png', 'jpg', 'webp']}
          placeholder={t('placeholder')}
          value={imageFiles}
          onChange={onImageChange}
        />
      )}
    </FormDialog>
  );
};
