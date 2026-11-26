import type { TPaginator, TPhotoId, TRoomId } from 'shared/types';

export type TGetRoomImagesArgs = {
  roomId: TRoomId;
};

export type TRoomImage = {
  id: TPhotoId;
  imageFile: string;
  previewFile: string;
  isCover: boolean;
  confroom: TRoomId;
};

export type TGetRoomImagesResponse = TPaginator<TRoomImage>;
