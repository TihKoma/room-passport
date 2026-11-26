import { handleError } from 'shared/lib/handleError';
import { createStore } from 'shared/lib/zustand';

import { type TRoomImage, getRoomImages } from '../api';
import { t } from '../lib';

import { type TGetRoomImagesArgs } from './types';

type TRoomImageState = {
  images: TRoomImage[] | null;
  isLoading: boolean;
};

const initialState: TRoomImageState = {
  images: null,
  isLoading: true,
};

export const useRoomImageStore = createStore(initialState, (setState) => {
  const fetchRoomImages = async ({ roomId }: TGetRoomImagesArgs) => {
    setState({ isLoading: true });

    try {
      const data = await getRoomImages({ roomId });

      setState({
        images: data.result ?? null,
        isLoading: false,
      });
    } catch (error) {
      handleError({ error, message: t('getImageError'), block: 'entities.RoomImage.useRoomImageStore.fetchImage' });

      setState({ isLoading: false });
    }
  };

  return { fetchRoomImages };
});

export const { fetchRoomImages } = useRoomImageStore.getState();

export const roomImageModel = { fetchRoomImages };
