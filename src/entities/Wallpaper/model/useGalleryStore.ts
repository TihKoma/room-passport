import { handleError } from 'shared/lib/handleError';
import { createStore } from 'shared/lib/zustand';
import type { TWallpaperImageId } from 'shared/types';

import {
  type TGetWallpapersImagesListArgs,
  type TWallpaperImage,
  deleteWallpaperImage,
  getWallpaperImageList,
  postWallpaperImage,
} from '../api';
import { t } from '../lib';

type TGalleryState = {
  imagesList: TWallpaperImage[] | null;
  isLoading: boolean;
};

const initialState: TGalleryState = {
  imagesList: null,
  isLoading: false,
};

export const useGalleryStore = createStore(initialState, (setState, getState) => {
  const init = async () => {
    const state = getState();

    if (!state.isLoading && state.imagesList === null) {
      await fetchImagesList();
    }
  };

  const fetchImagesList = async (args?: TGetWallpapersImagesListArgs) => {
    setState({ isLoading: true });

    try {
      const data = await getWallpaperImageList(args ?? {});

      setState({
        imagesList: data.result ?? null,
        isLoading: false,
      });
    } catch (error) {
      handleError({
        error,
        message: t('getImagesListError'),
        block: 'entities.Wallpapers.useGalleryStore.fetchImages',
      });

      setState({ isLoading: false });
    }
  };

  const uploadImage = async (imageFile: File) => {
    setState({ isLoading: true });

    try {
      const data = await postWallpaperImage({ imageFile });

      setState((state) => ({
        imagesList: state.imagesList ? [data, ...state.imagesList] : [data],
        isLoading: false,
      }));

      return data;
    } catch (error) {
      handleError({
        error,
        message: t('uploadImageError'),
        block: 'entities.Wallpapers.useGalleryStore.uploadImage',
      });

      setState({ isLoading: false });

      throw error;
    }
  };

  const removeImage = async (id: TWallpaperImageId) => {
    setState({ isLoading: true });

    try {
      await deleteWallpaperImage({ id });

      setState((state) => ({
        imagesList: state.imagesList?.filter((wallpaper: TWallpaperImage) => wallpaper.id !== id) ?? null,
        isLoading: false,
      }));
    } catch (error) {
      handleError({
        error,
        message: t('deleteImageError'),
        block: 'entities.Wallpapers.useGalleryStore.removeWallpaper',
      });

      setState({ isLoading: false });
      throw error;
    }
  };

  return {
    fetchImagesList,
    uploadImage,
    removeImage,
    init,
  };
});

export const { fetchImagesList, uploadImage, removeImage, init } = useGalleryStore.getState();

export const galleryModel = {
  fetchImagesList,
  uploadImage,
  removeImage,
  init,
};
