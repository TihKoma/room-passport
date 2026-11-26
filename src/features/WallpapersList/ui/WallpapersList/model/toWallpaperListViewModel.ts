import type { TRoomCounter, TWallpaper } from 'entities/Wallpaper';
import { filterMap } from 'shared/lib/array';
import { OptionsEntity, type TEntityOption } from 'shared/lib/entityOptions/types';
import { getLanguage } from 'shared/lib/i18n';

import type { TRoomCounterViewModel, TWallpaperListItemViewModel } from './types';

const nodeKindByEntity: Record<string, string> = {
  [OptionsEntity.LOCATIONS_OFFICES]: 'office',
  [OptionsEntity.LOCATIONS_CITIES]: 'city',
};

const buildLocationNameMap = (locationOptions: TEntityOption[]) => {
  const locationNameMap = new Map<number, string>();
  const language = getLanguage();

  locationOptions.forEach((locationOption) => {
    const treeNodeId = Number(locationOption.originalData.id);
    const displayName =
      typeof locationOption.originalData.name === 'string'
        ? locationOption.originalData.name
        : locationOption.originalData.name[language];

    locationNameMap.set(treeNodeId, displayName ?? '');
  });

  return locationNameMap;
};

const toRoomCounterViewModel = (
  wallpaperRoomCounters: TWallpaper['roomCounters'],
  locationNameMap: Map<number, string>,
  roomCountersEntity: OptionsEntity,
): TRoomCounterViewModel[] => {
  const roomCountersFilterFunction = (wallpaperRoomCounter: TRoomCounter) => {
    const isNodeKindMatch = wallpaperRoomCounter.nodeKind === nodeKindByEntity[roomCountersEntity];
    const hasLocationName = locationNameMap.has(wallpaperRoomCounter.nodeId);
    const hasCoveredRoomsCount = wallpaperRoomCounter.coveredRoomsCount > 0;

    return isNodeKindMatch && hasLocationName && hasCoveredRoomsCount;
  };

  const roomCountersMapFunction = (wallpaperRoomCounter: TRoomCounter) => ({
    name: locationNameMap.get(wallpaperRoomCounter.nodeId) ?? '',
    count: wallpaperRoomCounter.coveredRoomsCount,
  });

  return filterMap(wallpaperRoomCounters, roomCountersFilterFunction, roomCountersMapFunction);
};

export const toWallpaperListViewModel = (
  wallpaperList: TWallpaper[],
  locationOptions: TEntityOption[],
  roomCountersEntity: OptionsEntity,
): TWallpaperListItemViewModel[] => {
  const locationNameMap = buildLocationNameMap(locationOptions);

  return wallpaperList.map((wallpaper) => ({
    ...wallpaper,
    roomCounters: toRoomCounterViewModel(wallpaper.roomCounters, locationNameMap, roomCountersEntity),
  }));
};
