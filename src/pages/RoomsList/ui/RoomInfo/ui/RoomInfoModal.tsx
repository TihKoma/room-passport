import { type FC } from 'react';

import { TEST_ID } from 'shared/const/testid';
import { type TRoomId } from 'shared/types';
import { ErrorBoundary, Modal } from 'shared/ui';

import { useTranslation } from '../lib/RoomInfoModal.i18n';

import { RoomInfoModalContent } from './RoomInfoModalContent';

type TRoomInfoModalProps = {
  roomId: TRoomId;
  visible?: boolean;
  onClose: () => void;
};

export const RoomInfoModal: FC<TRoomInfoModalProps> = ({ roomId, visible, onClose }) => {
  const { t } = useTranslation();

  return (
    <Modal title={t('title')} isOpen={visible} onOpenChange={onClose} qa={TEST_ID.roomInfo.modal}>
      <ErrorBoundary block={'pages.RoomsList.ui.RoomInfo.ui.RoomInfoModal'}>
        <RoomInfoModalContent roomId={roomId} />
      </ErrorBoundary>
    </Modal>
  );
};
