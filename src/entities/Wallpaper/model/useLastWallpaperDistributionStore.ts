import { handleError } from 'shared/lib/handleError';
import { createStore } from 'shared/lib/zustand';

import { type TWallpaperLastDistribution, getLastDistribution } from '../api';

type TLastWallpaperDistributionState = {
  data: TWallpaperLastDistribution | null;
  isLoading: boolean;
};

const initialState: TLastWallpaperDistributionState = {
  data: null,
  isLoading: false,
};

export const useLastWallpaperDistributionStore = createStore(initialState, (setState) => {
  const fetchLastWallpaperDistribution = async () => {
    setState({ isLoading: true });

    try {
      const response = await getLastDistribution();

      setState({
        data: response.data,
        isLoading: false,
      });
    } catch (error) {
      handleError({
        error,
        block: 'LastWallpaperDistribution',
      });

      setState({
        data: null,
        isLoading: false,
      });
    }
  };

  return {
    fetchLastWallpaperDistribution,
  };
});

export const { fetchLastWallpaperDistribution } = useLastWallpaperDistributionStore.getState();

export const lastWallpaperDistributionModel = {
  fetchLastWallpaperDistribution,
};
