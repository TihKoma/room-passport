import { type FC, type ReactNode } from 'react';

import { TEST_ID } from 'shared/const/testid';
import { Modal, WallpaperImage } from 'shared/ui';

import s from './ImagePreviewModal.module.scss';

type TImagePreviewModalProps = {
  title: string;
  imageUrl: string;
  visible?: boolean;
  onClose: () => void;
  withMask?: boolean;
  actions?: ReactNode | ReactNode[];
};

export const ImagePreviewModal: FC<TImagePreviewModalProps> = ({
  title,
  imageUrl,
  visible,
  onClose,
  actions,
  withMask,
}) => {
  return (
    <Modal
      title={title}
      isOpen={visible}
      onOpenChange={onClose}
      actions={actions}
      fullScreen
      qa={TEST_ID.components.ImagePreview.root}
    >
      <div className={s.imageContainer}>
        <WallpaperImage src={imageUrl} className={s.image} withMask={withMask} />
      </div>
    </Modal>
  );
};
