import { Skeleton, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, useEffect, useState } from 'react';

import { currentRoomModel, useCurrentRoom } from 'entities/Room';
import ImagePlaceholder from 'shared/images/image_placeholder.svg?react';
import { type TRoomId } from 'shared/types';

import { useTranslation } from '../lib/RoomInfoModal.i18n';
import { useRoomImageCover } from '../model/useRoomImageCover';

import s from './RoomInfo.module.scss';

type TRoomInfoModalContentProps = {
  roomId: TRoomId;
};

const RoomInfoSkeleton: FC = () => {
  return (
    <div className={s.skeletonContainer}>
      <Skeleton className={s.roomImageSkeleton} />
      {Array.from({ length: 4 }).map((_, index) => {
        return <Skeleton className={s.skeletonItem} key={index} />;
      })}
    </div>
  );
};

const Row: FC<{ label: string; value: string }> = (props) => {
  const { label, value } = props;

  return (
    <div className={s.roomInfoItem}>
      <Text variant={'body-1'} color={'secondary'}>
        {label}
      </Text>
      <Text variant={'body-1'}>{value}</Text>
    </div>
  );
};

export const RoomInfoModalContent: FC<TRoomInfoModalContentProps> = ({ roomId }) => {
  const { t } = useTranslation();

  const { room: roomData, isLoading: isRoomInfoLoading } = useCurrentRoom();

  const { roomImageCover, isLoading: isRoomImageDataLoading } = useRoomImageCover(roomId);
  const [isRoomImageLoaded, setIsRoomImageLoaded] = useState(false);

  useEffect(() => {
    void currentRoomModel.setCurrentRoomId(roomId);
  }, [roomId]);

  return isRoomInfoLoading ? (
    <RoomInfoSkeleton />
  ) : (
    <div className={s.modal}>
      <div className={s.imageContainer}>
        {(() => {
          if (isRoomImageDataLoading) {
            return <Skeleton className={s.roomImageSkeleton} />;
          }

          if (roomImageCover) {
            return (
              <img
                onLoad={() => {
                  setIsRoomImageLoaded(true);
                }}
                src={roomImageCover.previewFile}
                className={clsx(s.roomImage, { [s.hidden]: !isRoomImageLoaded })}
              />
            );
          }

          return <ImagePlaceholder className={s.imagePlaceholder} />;
        })()}
      </div>
      <Row label={t('nameRu')} value={roomData?.nameRu ?? '-'} />
      <Row label={t('nameEn')} value={roomData?.nameEn ?? '-'} />
      <Row label={t('bcAndFloor')} value={`${roomData?.bc?.name}, ${roomData?.floor?.number}`} />
      <Row label={t('oebsLocation')} value={roomData?.oebsLocation ?? '-'} />
    </div>
  );
};
