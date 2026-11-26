import { createGetUrl } from '@yandex-infradev/shared/api';

import { $api } from 'shared/api';

import {
  type TCreateWallpaperArgs,
  type TCreateWallpaperImageArgs,
  type TDeleteWallpaperArgs,
  type TDeleteWallpaperImageArgs,
  type TGetWallpaperArgs,
  type TGetWallpapersImagesListArgs,
  type TGetWallpapersImagesListResponse,
  type TUpdateWallpaperArgs,
  type TUpdateWallpaperPrioritiesArgs,
  type TWallpaper,
  type TWallpaperImage,
  type TWallpaperLastDistribution,
  type TWallpaperListResponse,
  type TWallpaperPriorityUpdate,
} from './types';

export const getUrl = createGetUrl('wallpaper', { withTrailingSlash: true });

export const getWallpaperImageList = ({ page, limit }: TGetWallpapersImagesListArgs) => {
  return $api
    .get<TGetWallpapersImagesListResponse>(getUrl('images', { _page: page, _limit: limit }))
    .then((resp) => resp.data);
};

export const postWallpaperImage = ({ imageFile }: TCreateWallpaperImageArgs) => {
  const formData = new FormData();

  formData.append('imageFile', imageFile);

  return $api
    .post<TWallpaperImage>(getUrl('images'), formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then((resp) => resp.data);
};

export const deleteWallpaperImage = ({ id }: TDeleteWallpaperImageArgs) => {
  return $api.delete(getUrl(`images/${id}`));
};

export const getWallpaperList = async (): Promise<TWallpaper[]> => {
  const response = await $api.get<TWallpaperListResponse>(getUrl('wallpapers', { _limit: 1000 }));

  return response.data.result;
};

export const getWallpaper = ({ id }: TGetWallpaperArgs) => {
  return $api.get<TWallpaper>(getUrl(`wallpapers/${id}`)).then((resp) => resp.data);
};

export const createWallpaper = ({ data }: TCreateWallpaperArgs) => {
  return $api.post<TWallpaper>(getUrl('wallpapers'), data).then((resp) => resp.data);
};

export const updateWallpaper = ({ id, data }: TUpdateWallpaperArgs) => {
  return $api.patch<TWallpaper>(getUrl(`wallpapers/${id}`), data).then((resp) => resp.data);
};

export const deleteWallpaper = ({ id }: TDeleteWallpaperArgs) => {
  return $api.delete(getUrl(`wallpapers/${id}`));
};

export const updateWallpaperPriorities = ({ priorities }: TUpdateWallpaperPrioritiesArgs) => {
  return $api.patch<TWallpaperPriorityUpdate[]>(getUrl('wallpapers/priorities'), priorities);
};

export const getLastDistribution = () => {
  return $api.get<TWallpaperLastDistribution>(getUrl('wallpapers/last_distribution'));
};
