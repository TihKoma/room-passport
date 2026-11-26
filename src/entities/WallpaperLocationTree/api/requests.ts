import { createGetUrl } from '@yandex-infradev/shared/api';

import { $api } from 'shared/api';

import { LOCATION_TREE_PAGE_SIZE } from '../const';

import type { TGetSelectedTreeNodesArgs, TSelectedTreeNodesResponse, TSetTreeSelectionArgs } from './types';

const getUrl = createGetUrl('wallpaper', { withTrailingSlash: true });

export const getSelectedTreeNodes = ({ wallpaperId }: TGetSelectedTreeNodesArgs) => {
  return $api
    .get<TSelectedTreeNodesResponse>(
      getUrl(`wallpapers/${wallpaperId}/tree/selected`, { _limit: LOCATION_TREE_PAGE_SIZE }),
    )
    .then((resp) => resp.data);
};

export const postTreeSelection = ({ wallpaperId, body }: TSetTreeSelectionArgs) => {
  return $api.post(getUrl(`wallpapers/${wallpaperId}/tree/set`), body);
};
