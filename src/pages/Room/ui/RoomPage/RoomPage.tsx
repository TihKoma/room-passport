import { CircleInfo, Comment } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router';

import { currentRoomModel, getRoomName, useCurrentRoom } from 'entities/Room';
import { NotFound } from 'pages/NotFound/ui/NotFound';
import { routes } from 'shared/const/routes';
import { type TRoomId } from 'shared/types';
import { PageLayout, TextSkeleton } from 'shared/ui';

import { useTranslation } from '../../lib';
import { RoomDashboard } from '../RoomDashboard';

export const RoomPage = () => {
  const { t } = useTranslation();
  const { roomId } = useParams<{ roomId: string }>();
  const { room, isLoading } = useCurrentRoom();

  const parsedRoomId = useMemo(() => {
    return roomId ? Number.parseInt(roomId) : null;
  }, [roomId]);

  useEffect(() => {
    void currentRoomModel.setCurrentRoomId(parsedRoomId as TRoomId);
  }, [parsedRoomId]);

  if (parsedRoomId === null || Number.isNaN(parsedRoomId)) {
    return <NotFound />;
  }

  return (
    <PageLayout
      title={isLoading || !room ? <TextSkeleton variant={'header-2'} /> : getRoomName(room)}
      actions={
        <>
          <Button size={'l'} disabled>
            <Icon data={Comment} />
          </Button>
          <Button size={'l'} disabled>
            <Icon data={CircleInfo} />
            {t('info')}
          </Button>
        </>
      }
      backButtonRoute={routes.roomsList}
    >
      <RoomDashboard />
    </PageLayout>
  );
};
