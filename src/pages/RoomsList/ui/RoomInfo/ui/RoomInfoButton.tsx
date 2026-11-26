import { CircleInfo } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { TEST_ID } from 'shared/const/testid';
import { type TRoomId } from 'shared/types';

import { useShowRoomInfoModal } from '../lib/useShowRoomInfoModal';

type TRoomInfoButtonProps = {
  roomId: TRoomId;
  className?: string;
};

export const RoomInfoButton: FC<TRoomInfoButtonProps> = ({ roomId, className }) => {
  const showRoomInfoModal = useShowRoomInfoModal();

  return (
    <Button
      className={className}
      view={'flat'}
      onClick={(event) => {
        event.stopPropagation();
        showRoomInfoModal(roomId);
      }}
      qa={TEST_ID.roomInfo.button}
    >
      <Icon data={CircleInfo} size={16} />
    </Button>
  );
};
