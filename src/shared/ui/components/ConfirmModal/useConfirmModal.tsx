import { showModal } from '@yandex-infradev/show-modal';
import { useCallback } from 'react';

import { ConfirmModal, type TConfirmModalProps } from './ConfirmModal';

export const useConfirmModal = () => {
  return useCallback(async (props: Omit<TConfirmModalProps, 'onClose' | 'visible'>) => {
    return await showModal({
      render: (resolve: (isConfirmed: boolean) => void) => <ConfirmModal {...props} onClose={resolve} />,
    });
  }, []);
};
