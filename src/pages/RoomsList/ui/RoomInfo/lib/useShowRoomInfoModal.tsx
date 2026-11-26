import { showModal } from '@yandex-infradev/show-modal';
import { useCallback } from 'react';

import { type TRoomId } from 'shared/types';

import { RoomInfoModal } from '../ui/RoomInfoModal';

export const useShowRoomInfoModal = () => {
  return useCallback(async (roomId: TRoomId) => {
    await showModal({
      render: (resolve) => <RoomInfoModal onClose={resolve} roomId={roomId} />,
    });
  }, []);
};
