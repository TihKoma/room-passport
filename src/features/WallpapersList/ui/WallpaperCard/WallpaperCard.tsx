import { CrownDiamond, Grip } from '@gravity-ui/icons';
import { Icon, Switch, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, type MouseEvent, useCallback } from 'react';

// todo: изменить импорты - объеденить WallpapersList и WallpaperCard в 1 feature
import { useWallpaperCardSortable } from 'features/WallpapersList/lib/useWallpaperCardSortable';
import { TEST_ID } from 'shared/const/testid';
import type { TWallpaperId } from 'shared/types';
import { OverflowLabelsList, WallpaperImage } from 'shared/ui';

import s from './WallpaperCard.module.scss';

export type TWallpaperCardProps = {
  id: TWallpaperId;
  name: string;
  index: number;
  isDefault?: boolean;
  description?: string;
  imageSrc: string;
  // todo: типы временные, на бекенде этого пока не будет
  locations?: {
    name: string;
    count: number;
  }[];
  totalLocationsCount?: number;
  enabledSwitchValue?: boolean;
  onActiveChange: (id: TWallpaperId, checked: boolean) => void;
  onClick?: () => void;
};

const onSwitchClick = (event: MouseEvent<HTMLDivElement>) => {
  event.stopPropagation();
};

export const WallpaperCard: FC<TWallpaperCardProps> = (props) => {
  const {
    id,
    name,
    index,
    description,
    imageSrc,
    locations,
    totalLocationsCount,
    enabledSwitchValue = true,
    isDefault = false,
    onActiveChange,
    onClick,
  } = props;

  const { attributes, style, setNodeRef, listeners, isDragging } = useWallpaperCardSortable({
    id,
    isDefault,
  });

  const handleActiveChange = useCallback(
    (checked: boolean) => {
      onActiveChange(id, checked);
    },
    [id, onActiveChange],
  );

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onClick}
      className={clsx(s.root, { [s.dragging]: isDragging })}
      data-qa={TEST_ID.wallpapersListPage.card}
    >
      <div {...listeners} {...attributes} className={clsx({ [s.dragIndicator]: !isDefault })}>
        <Icon data={isDefault ? CrownDiamond : Grip} size={16} />
      </div>
      <Text variant={'body-1'} className={s.title}>
        {isDefault ? '' : index}
      </Text>
      <WallpaperImage src={imageSrc} title={name} className={s.image} badge={totalLocationsCount?.toString()} />
      <div className={s.content}>
        <Text variant={'subheader-3'} className={s.title}>
          {name}
        </Text>
        {description ? (
          <Text variant={'body-1'} color={'secondary'} className={s.description}>
            {description}
          </Text>
        ) : null}
        {locations?.length ? (
          <OverflowLabelsList items={locations.map((location) => `${location.name}: ${location.count}`)} />
        ) : null}
      </div>
      {/* div для правильной работы stopPropagation */}
      {isDefault ? null : (
        <div onClick={onSwitchClick} className={s.switchContainer}>
          <Switch
            checked={enabledSwitchValue}
            onUpdate={handleActiveChange}
            qa={TEST_ID.wallpapersListPage.wallpaperSwitch}
          />
        </div>
      )}
    </div>
  );
};
