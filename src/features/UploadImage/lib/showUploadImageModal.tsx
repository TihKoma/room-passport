import { showModal } from '@yandex-infradev/show-modal';

import { UploadImageModal } from '../ui/UploadImageModal';

export const showUploadImageModal = (onSubmit: (imageFile: File) => void) =>
  showModal({
    render: (onClose) => <UploadImageModal onSubmit={onSubmit} onClose={onClose} />,
    delayBeforeUnmount: 500,
  });
