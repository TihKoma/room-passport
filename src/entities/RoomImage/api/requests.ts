import { createGetUrl } from '@yandex-infradev/shared/api';

import { $api } from 'shared/api';

import { type TGetRoomImagesArgs, type TGetRoomImagesResponse } from './types';

const getRoomImagesUrl = createGetUrl(`confroom/photos`, { withTrailingSlash: true });

export const getRoomImages = ({ roomId }: TGetRoomImagesArgs) => {
  return $api.get<TGetRoomImagesResponse>(getRoomImagesUrl('', { confroom: roomId })).then((resp) => resp.data);
};
