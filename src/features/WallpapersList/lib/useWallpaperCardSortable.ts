import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { type CSSProperties } from 'react';

import type { TWallpaperId } from 'shared/types';

type TUseWallpaperCardSortableProps = {
  id: TWallpaperId;
  isDefault: boolean;
};

type TUseWallpaperCardSortableReturn = {
  attributes: ReturnType<typeof useSortable>['attributes'] | null;
  listeners: ReturnType<typeof useSortable>['listeners'] | null;
  setNodeRef: ReturnType<typeof useSortable>['setNodeRef'] | null;
  style: CSSProperties;
  isDragging: boolean;
};

export const useWallpaperCardSortable = ({
  id,
  isDefault,
}: TUseWallpaperCardSortableProps): TUseWallpaperCardSortableReturn => {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: isDefault,
  });

  if (isDefault) {
    return {
      attributes: null,
      listeners: null,
      style: {},
      isDragging: false,
      setNodeRef: null,
    };
  }

  return {
    attributes,
    listeners,
    setNodeRef,
    style: {
      transform: CSS.Transform.toString(transform),
      transition,
    },
    isDragging,
  };
};
