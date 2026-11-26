import { handleError } from 'shared/lib/handleError';
import { createStore } from 'shared/lib/zustand';
import { type TRoomId } from 'shared/types';

import { type TRoom, type TUpdateRoomData, getRoom, updateRoom as runRoomUpdate } from '../../api';
import { t } from '../../lib';

type TCurrentRoomState = {
  roomById: Map<TRoomId, TRoom>;
  currentRoomId: TRoomId | null;
  isLoading: boolean;
  error: Error | null;
};

const initialState: TCurrentRoomState = {
  roomById: new Map<TRoomId, TRoom>(),
  currentRoomId: null,
  isLoading: false,
  error: null,
};

export const useCurrentRoomStore = createStore(initialState, (setState, getState) => {
  const fetchRoom = async (roomId: TRoomId) => {
    try {
      setState({ isLoading: true });
      const room = await getRoom({ roomId });

      setState((draft) => {
        draft.roomById.set(room.id, room);
        draft.isLoading = false;
      });
    } catch (error) {
      handleError({
        error,
        message: t('getRoomError'),
        block: 'entities.Room.useCurrentRoomStore.fetchRoom',
      });
      setState({
        isLoading: false,
        error: error as Error,
      });
    }
  };

  const prefetchRoom = async (roomId: TRoomId) => {
    const state = getState();

    if (!state.roomById.has(roomId)) {
      await fetchRoom(roomId);
    }
  };

  const setCurrentRoomId = async (roomId: TRoomId) => {
    setState({ currentRoomId: roomId });

    const state = getState();

    if (!state.roomById.has(roomId) && !state.isLoading) {
      await fetchRoom(roomId);
    }
  };

  const updateRoom = async (roomId: TRoomId, data: TUpdateRoomData) => {
    try {
      const room = await runRoomUpdate({ roomId, data });

      setState((draft) => {
        if (draft.roomById.has(room.id)) {
          draft.roomById.set(room.id, {
            ...draft.roomById.get(room.id)!,
            ...room,
          });
        }
      });
    } catch (error) {
      handleError({
        error,
        message: t('getRoomError'),
        block: 'entities.Room.useCurrentRoomStore.updateRoom',
      });
    }
  };

  return { setCurrentRoomId, prefetchRoom, updateRoom };
});

const { updateRoom, prefetchRoom, setCurrentRoomId } = useCurrentRoomStore.getState();

export const currentRoomModel = { updateRoom, prefetchRoom, setCurrentRoomId };
