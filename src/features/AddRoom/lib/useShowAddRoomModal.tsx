import { showModal } from '@yandex-infradev/show-modal';
import { useCallback } from 'react';

import { AddRoomModal } from '../ui/AddRoomModal';

export const useShowAddRoomModal = () => {
  return useCallback(async () => {
    await showModal({
      render: (resolve) => <AddRoomModal onClose={resolve} />,
    });
  }, []);
};
