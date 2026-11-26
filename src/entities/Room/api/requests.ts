import { createGetUrl } from '@yandex-infradev/shared/api';
import { type AxiosResponse } from 'axios';

import { $api } from 'shared/api';

import { getSortingKey } from '../lib/getSortingKey';

import type {
  TCreateRoomArgs,
  TGetRoomArgs,
  TRoom,
  TRoomList,
  TRoomListArgs,
  TRoomListResponse,
  TUpdateRoomArgs,
} from './types';

const getUrl = createGetUrl(`confroom/rooms`, { withTrailingSlash: false });
// Ручка получения списка хочет trailing slash, иначе возвращает 302, что крашит тесты. Остальные ручки отдают 404 с trailing slash
const getUrlWithSlash = createGetUrl(`confroom/rooms`, { withTrailingSlash: true });

export const getRoomList = ({ page, pageSize, signal, filter, sorting, search }: TRoomListArgs) => {
  return $api
    .get<TRoomListResponse>(
      getUrlWithSlash('', {
        _page: page,
        _limit: pageSize,
        ordering: getSortingKey(sorting ?? []),
        search: search?.trim() || undefined,
        ...filter,
      }),
      { signal },
    )
    .then((resp) => {
      const formattedResp: AxiosResponse<TRoomList> = {
        ...resp,
        data: {
          ...resp.data,
          result: resp.data.result.map((item) => {
            return {
              id: item.id,
              bc: item.bc.name,
              floor: item.floor.number,
              roomNumber: item.roomNumber,
              name: item.name,
            };
          }),
        },
      };

      return formattedResp;
    });
};

export const getRoom = ({ roomId }: TGetRoomArgs) => {
  return $api.get<TRoom>(getUrl(`${roomId}`)).then((resp) => resp.data);
};

export const updateRoom = ({ roomId, data }: TUpdateRoomArgs) => {
  return $api.patch<TRoom>(getUrl(`${roomId}`), data).then((resp) => resp.data);
};

export const createRoom = ({ data }: TCreateRoomArgs) => {
  return $api.post<TRoom>(getUrlWithSlash(''), data).then((resp) => resp.data);
};
