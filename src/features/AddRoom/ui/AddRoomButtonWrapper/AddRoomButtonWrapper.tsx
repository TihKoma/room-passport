import { type FC } from 'react';

import { useEntityOptionsPrefetcher } from 'shared/lib/entityOptions';
import { OptionsEntity } from 'shared/lib/entityOptions/types';

import { useCanAddRoom, useShowAddRoomModal } from '../../lib';
import { AddRoomButton } from '../AddRoomButton';

type AddRoomButtonWrapperProps = {
  disabled?: boolean;
  className?: string;
};

/**
 * Обертка для кнопки добавления переговорки с проверкой прав
 * Скрывает кнопку, если у пользователя нет прав на добавление
 */
export const AddRoomButtonWrapper: FC<AddRoomButtonWrapperProps> = ({ disabled, className }) => {
  const canAddRoom = useCanAddRoom();
  const showAddRoomModal = useShowAddRoomModal();
  const prefetchEntities = useEntityOptionsPrefetcher();

  const handleClick = () => {
    void showAddRoomModal();
  };

  const handleMouseEnter = () => {
    void prefetchEntities({
      entities: [OptionsEntity.ROOM_TYPES, OptionsEntity.OFFICES, OptionsEntity.FLOORS],
    });
  };

  if (!canAddRoom) {
    return null;
  }

  return (
    <AddRoomButton onClick={handleClick} onMouseEnter={handleMouseEnter} disabled={disabled} className={className} />
  );
};
