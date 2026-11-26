import {
  DndContext,
  type DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { restrictToParentElement } from '@dnd-kit/modifiers';
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { clsx } from 'clsx';
import { useCallback, useMemo } from 'react';

import { useWallpaperStore, wallpaperModel } from 'entities/Wallpaper';
import { useWallpaperLocationTreeStore } from 'entities/WallpaperLocationTree';
import { getSortedWallpapers } from 'pages/Wallpapers/lib/getSortedWallpapers';
import { TEST_ID } from 'shared/const/testid';
import { useEntityOptionsList } from 'shared/lib/entityOptions/hooks/useEntityOptionsList';
import { type OptionsEntity } from 'shared/lib/entityOptions/types';
import type { TWallpaperId } from 'shared/types';
import { LoaderBlurWrapper } from 'shared/ui/components/LoaderBlurWrapper';

import { WallpaperCard } from '../../WallpaperCard';
import { toWallpaperListViewModel } from '../model/toWallpaperListViewModel';

import s from './WallpapersList.module.scss';

export type WallpapersListProps = {
  className?: string;
  roomCountersEntity: OptionsEntity;
  onWallpaperClick: (id: TWallpaperId) => void;
};

export const WallpapersList = ({ className, roomCountersEntity, onWallpaperClick }: WallpapersListProps) => {
  const {
    wallpapersList,
    wallpaperPositions,
    wallpaperActiveChanges,
    isLoading: isWallpapersListLoading,
  } = useWallpaperStore();

  const { isLoading: isWallpaperLocationTreeLoading } = useWallpaperLocationTreeStore();

  const { list: locationOptions, isLoading: isLocationOptionsLoading } = useEntityOptionsList({
    entity: roomCountersEntity,
  });

  const sortableItems = useMemo(() => {
    if (wallpaperPositions !== null) {
      return wallpaperPositions;
    }

    if (!wallpapersList) {
      return [];
    }

    return wallpapersList.toSorted((a, b) => a.position - b.position).map((w) => w.id);
  }, [wallpapersList, wallpaperPositions]);

  const sortedWallpapersList = useMemo(() => {
    return getSortedWallpapers(wallpapersList, wallpaperPositions);
  }, [wallpapersList, wallpaperPositions]);

  const wallpapersListViewModel = useMemo(() => {
    return toWallpaperListViewModel(sortedWallpapersList ?? [], locationOptions ?? [], roomCountersEntity);
  }, [locationOptions, roomCountersEntity, sortedWallpapersList]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id && sortableItems.length > 0) {
      const oldIndex = sortableItems.indexOf(active.id as TWallpaperId);
      const newIndex = sortableItems.indexOf(over.id as TWallpaperId);

      if (oldIndex !== -1 && newIndex !== -1) {
        const newPositions = arrayMove(sortableItems, oldIndex, newIndex);

        wallpaperModel.setWallpaperPositions(newPositions);
      }
    }
  };

  const onWallpaperActiveChange = useCallback((id: TWallpaperId, checked: boolean) => {
    wallpaperModel.setWallpaperActiveChanges(id, checked);
  }, []);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      modifiers={[restrictToParentElement]}
    >
      <SortableContext items={sortableItems} strategy={verticalListSortingStrategy}>
        <div className={clsx(className, s.root)} data-qa={TEST_ID.wallpapersListPage.root}>
          <LoaderBlurWrapper
            loading={(isWallpapersListLoading || isWallpaperLocationTreeLoading || isLocationOptionsLoading) ?? false}
          >
            {wallpapersListViewModel.map((wallpaper, index) => (
              <WallpaperCard
                key={wallpaper.id}
                id={wallpaper.id}
                isDefault={wallpaper.isDefault}
                onClick={() => onWallpaperClick(wallpaper.id)}
                name={wallpaper.title}
                // не прибавляем 1 тк первая элемент должен быть с isDefault и не рисует индекс
                index={index}
                imageSrc={wallpaper.imageData.imageFile}
                description={wallpaper.description ?? ''}
                enabledSwitchValue={
                  wallpaperActiveChanges && wallpaper.id in wallpaperActiveChanges
                    ? wallpaperActiveChanges[wallpaper.id]
                    : wallpaper.isActive
                }
                onActiveChange={onWallpaperActiveChange}
                locations={wallpaper.roomCounters ?? []}
                totalLocationsCount={wallpaper.roomsTotalCount}
              />
            ))}
          </LoaderBlurWrapper>
        </div>
      </SortableContext>
    </DndContext>
  );
};
