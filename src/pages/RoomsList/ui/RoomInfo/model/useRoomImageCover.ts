import { useEffect, useMemo } from 'react';

import { type TRoomImage, roomImageModel, useRoomImageStore } from 'entities/RoomImage';
import { type TRoomId } from 'shared/types';

const getCoverImage = (images?: TRoomImage[] | null) => {
  return images && images.length > 0 ? (images.find((image) => image.isCover) ?? images[0]) : null;
};

export const useRoomImageCover = (roomId: TRoomId) => {
  const { images, isLoading } = useRoomImageStore();

  const roomImageCover = useMemo(() => {
    return getCoverImage(images);
  }, [images]);

  useEffect(() => {
    roomImageModel.fetchRoomImages({ roomId });
  }, [roomId]);

  return {
    roomImageCover,
    isLoading,
  };
};
