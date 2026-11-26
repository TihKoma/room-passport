import { handleError } from 'shared/lib/handleError';
import { createStore } from 'shared/lib/zustand';
import type { TWallpaperId } from 'shared/types';

import {
  type TSetTreeSelectionRequestBody,
  type TWallpaperTreeNode,
  getSelectedTreeNodes,
  postTreeSelection,
} from '../api';

type TWallpaperLocationTreeState = {
  selectedNodes: TWallpaperTreeNode[] | null;
  isLoading: boolean;
};

const initialState: TWallpaperLocationTreeState = {
  selectedNodes: null,
  isLoading: false,
};

export const useWallpaperLocationTreeStore = createStore(initialState, (setState) => {
  const fetchSelectedTreeNodes = async (wallpaperId: TWallpaperId) => {
    setState({
      isLoading: true,
    });

    try {
      const response = await getSelectedTreeNodes({ wallpaperId });
      const nodes = response.result ?? [];

      setState({
        selectedNodes: nodes,
        isLoading: false,
      });
    } catch (error) {
      handleError({
        error,
        block: 'entities.WallpaperLocationTree.useWallpaperLocationTreeStore.fetchSelectedTreeNodes',
      });

      setState({
        isLoading: false,
      });

      throw error;
    }
  };

  const updateTreeSelection = async (wallpaperId: TWallpaperId, body: TSetTreeSelectionRequestBody) => {
    setState({
      isLoading: true,
    });

    try {
      await postTreeSelection({ wallpaperId, body });
      await fetchSelectedTreeNodes(wallpaperId);
    } catch (error) {
      handleError({
        error,
        block: 'entities.WallpaperLocationTree.useWallpaperLocationTreeStore.updateTreeSelection',
      });

      setState({
        isLoading: false,
      });

      throw error;
    }
  };

  const resetSelectedTreeNodes = () => {
    setState({
      selectedNodes: initialState.selectedNodes,
    });
  };

  return {
    fetchSelectedTreeNodes,
    updateTreeSelection,
    resetSelectedTreeNodes,
  };
});

export const { fetchSelectedTreeNodes, updateTreeSelection, resetSelectedTreeNodes } =
  useWallpaperLocationTreeStore.getState();

export const wallpaperLocationTreeModel = {
  fetchSelectedTreeNodes,
  updateTreeSelection,
  resetSelectedTreeNodes,
};
