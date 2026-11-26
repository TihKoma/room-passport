import { useCallback, useMemo, useState } from 'react';

import { useEntityOptionsList } from 'shared/lib/entityOptions/hooks/useEntityOptionsList';
import { OptionsEntity } from 'shared/lib/entityOptions/types';
import type { TEntityOption } from 'shared/lib/entityOptions/types';
import type { TRoomsCounter } from 'shared/types';
import type { TTreeNode } from 'shared/ui';

import type { TWallpaperTreeNode } from '../api/types';

const getRoomsCount = (roomCounters?: TRoomsCounter[]): number => {
  return roomCounters?.find((counter) => counter.vendor === 'cisco')?.count ?? 0;
};

const getOptionName = (content: TEntityOption['content']): string =>
  typeof content === 'string' ? content : String(content ?? '');

const getNodeKey = (id: number, type: string) => `${type}-${id}`;

const buildSelectedCountMap = (selectedNodes: TWallpaperTreeNode[] | null): Record<string, number> => {
  if (!selectedNodes?.length) {
    return {};
  }

  return Object.fromEntries(
    selectedNodes.map((node) => [getNodeKey(node.nodeId, node.nodeKind), node.coveredRoomsCount]),
  );
};

const buildFloorNodes = (
  floorOptions: TEntityOption<typeof OptionsEntity.LOCATIONS_FLOORS>[],
  uploadedRooms: Record<number, TTreeNode[]>,
  selectedCountMap: Record<string, number>,
): TTreeNode[] =>
  floorOptions.map((floorOption) => {
    const floorId = floorOption.originalData.id;
    const rooms = uploadedRooms[floorId];
    const roomNodes = (rooms ?? []).map((room) => ({
      ...room,
      selectedCount: selectedCountMap[getNodeKey(room.id, room.type)] ?? 0,
    }));

    return {
      id: floorId,
      type: 'floor',
      name: getOptionName(floorOption.content),
      children: roomNodes,
      totalCount: getRoomsCount(floorOption.originalData.roomCounters),
      selectedCount: selectedCountMap[getNodeKey(floorId, 'floor')] ?? 0,
    };
  });

const buildLocationTree = (
  cities: TEntityOption<typeof OptionsEntity.LOCATIONS_CITIES>[] | null,
  offices: TEntityOption<typeof OptionsEntity.LOCATIONS_OFFICES>[] | null,
  floors: TEntityOption<typeof OptionsEntity.LOCATIONS_FLOORS>[] | null,
  uploadedRooms: Record<number, TTreeNode[]>,
  selectedCityIds: number[],
  selectedCountMap: Record<string, number>,
): TTreeNode[] => {
  if (!cities?.length) {
    return [];
  }

  return cities
    .filter((cityOption) => selectedCityIds.includes(cityOption.originalData.id))
    .map((cityOption) => {
      const cityId = cityOption.originalData.id;
      const officeOptions = offices?.filter((office) => office.originalData.city === cityId) ?? [];

      const officesChildren: TTreeNode[] = officeOptions.map((officeOption) => {
        const officeId = officeOption.originalData.id;
        const floorOptions = (floors?.filter((floor) => floor.originalData.office === officeId) ?? []).toSorted(
          (floorA, floorB) => floorA.originalData.number - floorB.originalData.number,
        );

        return {
          id: officeOption.originalData.id,
          type: 'office',
          name: getOptionName(officeOption.content),
          children: buildFloorNodes(floorOptions, uploadedRooms, selectedCountMap),
          totalCount: getRoomsCount(officeOption.originalData.roomCounters),
          selectedCount: selectedCountMap[getNodeKey(officeId, 'office')] ?? 0,
        };
      });

      return {
        id: cityOption.originalData.id,
        type: 'city',
        name: getOptionName(cityOption.content),
        children: officesChildren,
        totalCount: getRoomsCount(cityOption.originalData.roomCounters),
        selectedCount: selectedCountMap[getNodeKey(cityId, 'city')] ?? 0,
      };
    });
};

export const useWallpaperLocationTreeStructure = (
  selectedCityIds: number[],
  selectedNodes?: TWallpaperTreeNode[] | null,
) => {
  const [uploadedRooms, setUploadedRooms] = useState<Record<number, TTreeNode[]>>({});

  const { list: cities, isLoading: citiesLoading } = useEntityOptionsList({
    entity: OptionsEntity.LOCATIONS_CITIES,
  });
  const { list: offices, isLoading: officesLoading } = useEntityOptionsList({
    entity: OptionsEntity.LOCATIONS_OFFICES,
  });
  const { list: floors, isLoading: floorsLoading } = useEntityOptionsList({
    entity: OptionsEntity.LOCATIONS_FLOORS,
  });

  const selectedCountMap = useMemo(() => buildSelectedCountMap(selectedNodes ?? null), [selectedNodes]);

  const tree = useMemo(
    () =>
      buildLocationTree(
        cities ?? null,
        offices ?? null,
        floors ?? null,
        uploadedRooms,
        selectedCityIds,
        selectedCountMap,
      ),
    [cities, offices, floors, uploadedRooms, selectedCityIds, selectedCountMap],
  );

  const insertRooms = useCallback((floorId: number, rooms: TTreeNode[]) => {
    setUploadedRooms((previous) => ({
      ...previous,
      [floorId]: rooms,
    }));
  }, []);

  const isLoading = citiesLoading || officesLoading || floorsLoading;

  return { tree, isLoading, insertRooms, uploadedRooms };
};
