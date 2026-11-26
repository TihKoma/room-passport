import { useEffect, useState } from 'react';
import { useErrorBoundary } from 'react-error-boundary';

import { type TRoom, getRoom } from 'entities/Room';
import { handleError } from 'shared/lib/handleError';
import { type TRoomId } from 'shared/types';

import { useTranslation } from '../lib/RoomInfoModal.i18n';

export const useRoomInfoData = (roomId: TRoomId) => {
  const { t } = useTranslation();
  const { showBoundary } = useErrorBoundary();

  const [roomData, setRoomData] = useState<TRoom | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        const roomResponse = await getRoom({ roomId });

        setRoomData(roomResponse);
      } catch (error) {
        setRoomData(null);
        handleError({
          error,
          message: t('getRoomError'),
          block: 'pages.RoomsList.ui.RoomInfo.model.useRoomInfoData',
        });
        showBoundary(error);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [roomId, showBoundary, t]);

  return {
    roomData,
    isLoading,
  };
};
