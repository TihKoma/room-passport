import { useEvent } from '@yandex-infradev/shared/hooks';
import { useMemo, useState } from 'react';

import { type TUpdateRoomData } from 'entities/Room/api';
import { rum } from 'shared/lib/rum';

import { useCurrentRoomStore } from './useCurrentRoomStore';

const logError = (error: unknown) => {
  rum.logError({
    error,
    block: 'entities.Room.useCurrentRoom',
  });
};

export const useCurrentRoom = () => {
  const [isUpdateLoading, setIsUpdateLoading] = useState(false);
  const { currentRoomId, roomById, isLoading, updateRoom } = useCurrentRoomStore();

  const currentRoom = useMemo(() => (currentRoomId ? roomById.get(currentRoomId) : null), [currentRoomId, roomById]);

  const updateCurrentRoom = useEvent(async (data: TUpdateRoomData) => {
    if (currentRoomId === null) {
      logError(new Error('Попытка обновить переговорку при пустом currentRoomId'));

      return;
    }

    setIsUpdateLoading(true);
    try {
      await updateRoom(currentRoomId, data);
    } catch (error) {
      logError(error);
    } finally {
      setIsUpdateLoading(false);
    }
  });

  return { room: currentRoom, isLoading, updateCurrentRoom, isUpdateLoading };
};
