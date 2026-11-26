import { useCallback, useEffect, useState } from 'react';

import { getLastDistribution } from 'entities/Wallpaper/api';
import type { TWallpaperLastDistribution } from 'entities/Wallpaper/api';
import { handleError } from 'shared/lib/handleError';

type TUseLastWallpaperDistributionResult = {
  data: TWallpaperLastDistribution | null;
  isLoading: boolean;
};

export const useLastWallpaperDistribution = (): TUseLastWallpaperDistributionResult => {
  const [data, setData] = useState<TWallpaperLastDistribution | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = useCallback(async () => {
    setIsLoading(true);

    try {
      const response = await getLastDistribution();

      setData(response.data);
    } catch (error) {
      setData(null);
      handleError({
        error,
        block: 'LastWallpaperDistribution',
      });
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchData();
  }, [fetchData]);

  return {
    data,
    isLoading,
  };
};
