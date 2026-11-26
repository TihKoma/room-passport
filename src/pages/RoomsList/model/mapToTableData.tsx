import { type TRoomListItem } from 'entities/Room';

import { RoomInfoButton } from '../ui/RoomInfo';

import s from '../ui/RoomsListPage/RoomsListPage.module.scss';

export const mapToTableData = (data: TRoomListItem[]) => {
  return data.map((item) => {
    return {
      ...item,
      roomInfo: <RoomInfoButton roomId={item.id} className={s.roomInfoButton} />,
    };
  });
};
