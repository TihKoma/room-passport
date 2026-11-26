import type { TWallpaper } from 'entities/Wallpaper';
import type { TWallpaperId } from 'shared/types';

export const getSortedWallpapers = (
  wallpapersList: TWallpaper[] | null,
  wallpaperPositions: TWallpaperId[] | null,
): TWallpaper[] => {
  if (!wallpapersList) {
    return [];
  }

  if (wallpaperPositions === null) {
    return wallpapersList.toSorted((a, b) => a.position - b.position);
  }

  const wallpaperMap = new Map(wallpapersList.map((w) => [w.id, w]));
  const sortedList: TWallpaper[] = [];

  for (const id of wallpaperPositions) {
    const wallpaper = wallpaperMap.get(id);

    if (wallpaper) {
      sortedList.push(wallpaper);
    }
  }

  return sortedList;
};
