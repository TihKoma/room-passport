import { handleError } from 'shared/lib/handleError';
import { createStore } from 'shared/lib/zustand';
import type { TWallpaperId } from 'shared/types';

import {
  type TCreateWallpaperArgs,
  type TUpdateWallpaperArgs,
  type TWallpaper,
  createWallpaper,
  deleteWallpaper,
  getWallpaperList,
  updateWallpaper,
  updateWallpaperPriorities,
} from '../api';
import { t } from '../lib';

type TWallpaperState = {
  wallpapersList: TWallpaper[] | null;
  isLoading: boolean;
  wallpaperDetails: {
    submitMap: Map<TWallpaperId, boolean>;
  };
  wallpaperPositions: TWallpaperId[] | null;
  wallpaperActiveChanges: Record<TWallpaperId, boolean> | null;
};

const initialState: TWallpaperState = {
  wallpapersList: null,
  isLoading: false,
  wallpaperDetails: {
    submitMap: new Map<TWallpaperId, boolean>(),
  },
  wallpaperPositions: null,
  wallpaperActiveChanges: null,
};

export const useWallpaperStore = createStore(initialState, (setState, getState) => {
  const init = async () => {
    const state = getState();

    if (!state.isLoading && state.wallpapersList === null) {
      await fetchWallpaperList();
    }
  };

  const fetchWallpaperList = async () => {
    if (getState().isLoading) {
      return;
    }

    setState({ isLoading: true });

    try {
      const data = await getWallpaperList();

      setState({
        wallpapersList: data,
        isLoading: false,
      });
    } catch (error) {
      handleError({
        error,
        message: t('getWallpaperListError'),
        block: 'entities.Wallpaper.useWallpaperStore.fetchWallpaperList',
      });

      setState({ isLoading: false });
    }
  };

  const createWallpaperItem = async (args: TCreateWallpaperArgs) => {
    setState({ isLoading: true });

    try {
      const data = await createWallpaper(args);

      setState((state) => ({
        wallpapersList: state.wallpapersList ? [...state.wallpapersList, data] : [data],
        isLoading: false,
      }));

      return data;
    } catch (error) {
      handleError({
        error,
        message: t('createWallpaperError'),
        block: 'entities.Wallpaper.useWallpaperStore.createWallpaperItem',
      });

      setState({ isLoading: false });
      throw error;
    }
  };

  const updateWallpaperItem = async (args: TUpdateWallpaperArgs) => {
    setState((state) => {
      state.isLoading = true;
      state.wallpaperDetails.submitMap.set(args.id, true);

      return state;
    });

    try {
      const data = await updateWallpaper(args);

      setState((state) => {
        state.wallpapersList =
          state.wallpapersList?.map((wallpaper) => (wallpaper.id === args.id ? data : wallpaper)) ?? null;
        state.isLoading = false;
        state.wallpaperDetails.submitMap.delete(args.id);

        return state;
      });

      return data;
    } catch (error) {
      handleError({
        error,
        message: t('updateWallpaperError'),
        block: 'entities.Wallpaper.useWallpaperStore.updateWallpaperItem',
      });

      setState((state) => {
        state.isLoading = false;
        state.wallpaperDetails.submitMap.delete(args.id);

        return state;
      });

      throw error;
    }
  };

  const removeWallpaper = async (id: TWallpaperId) => {
    setState({ isLoading: true });

    try {
      await deleteWallpaper({ id });

      setState((state) => ({
        wallpapersList: state.wallpapersList?.filter((wallpaper) => wallpaper.id !== id) ?? null,
        isLoading: false,
      }));
    } catch (error) {
      handleError({
        error,
        message: t('deleteWallpaperError'),
        block: 'entities.Wallpaper.useWallpaperStore.removeWallpaper',
      });

      setState({ isLoading: false });
      throw error;
    }
  };

  const updatePriorities = async () => {
    const state = getState();

    if (!state.wallpaperPositions || !state.wallpapersList) {
      return;
    }

    const indexById = Object.fromEntries(state.wallpapersList.map(({ id }, index) => [id, index]));

    const changedPriorities = state.wallpaperPositions.reduce<{ id: TWallpaperId; position: number }[]>(
      (accumulator, id, index) => {
        if (indexById[id] !== index) {
          return [...accumulator, { id, position: index }];
        }

        return accumulator;
      },
      [],
    );

    if (changedPriorities.length === 0) {
      setState({ wallpaperPositions: null });

      return;
    }

    const savedOrder = [...state.wallpaperPositions];

    setState({ isLoading: true });

    try {
      await updateWallpaperPriorities({
        priorities: changedPriorities,
      });

      if (state.wallpapersList) {
        const byIdMap = new Map(state.wallpapersList.map((wallpaper) => [wallpaper.id, wallpaper]));
        const reorderedList = savedOrder.flatMap((id, index) => {
          const wallpaper = byIdMap.get(id);

          return wallpaper ? [{ ...wallpaper, position: index }] : [];
        });

        setState({ wallpapersList: reorderedList, wallpaperPositions: null });
      } else {
        setState({ wallpaperPositions: null });
      }
    } catch (error) {
      handleError({
        error,
        message: t('updatePrioritiesError'),
        block: 'entities.Wallpaper.useWallpaperStore.updatePriorities',
      });

      setState({ isLoading: false });
      throw error;
    }
  };

  const setWallpaperPositions = (positions: TWallpaperId[]) => {
    setState({ wallpaperPositions: positions });
  };

  const resetWallpaperPositions = () => {
    setState({ wallpaperPositions: null });
  };

  const setWallpaperActiveChanges = (id: TWallpaperId, isActive: boolean) => {
    setState((state) => {
      const wallpaper = state.wallpapersList?.find((item) => item.id === id);
      const activeChanges = state.wallpaperActiveChanges ? { ...state.wallpaperActiveChanges } : {};

      if (wallpaper?.isActive === isActive) {
        delete activeChanges[id];

        return { wallpaperActiveChanges: Object.keys(activeChanges).length > 0 ? activeChanges : null };
      }

      activeChanges[id] = isActive;

      return { wallpaperActiveChanges: activeChanges };
    });
  };

  const resetWallpaperActiveChanges = () => {
    setState({ wallpaperActiveChanges: null });
  };

  return {
    init,
    fetchWallpaperList,
    createWallpaperItem,
    updateWallpaperItem,
    removeWallpaper,
    updatePriorities,
    setWallpaperPositions,
    resetWallpaperPositions,
    setWallpaperActiveChanges,
    resetWallpaperActiveChanges,
  };
});

export const {
  fetchWallpaperList,
  createWallpaperItem,
  updateWallpaperItem,
  removeWallpaper,
  updatePriorities,
  init,
  setWallpaperPositions,
  resetWallpaperPositions,
  setWallpaperActiveChanges,
  resetWallpaperActiveChanges,
} = useWallpaperStore.getState();

export const wallpaperModel = {
  init,
  fetchWallpaperList,
  createWallpaperItem,
  updateWallpaperItem,
  removeWallpaper,
  updatePriorities,
  setWallpaperPositions,
  resetWallpaperPositions,
  setWallpaperActiveChanges,
  resetWallpaperActiveChanges,
};
