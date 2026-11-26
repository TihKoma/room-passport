import { Popup } from '@gravity-ui/uikit';
import { type FC } from 'react';

import s from './NotificationsModal.module.scss';

type NotificationsModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  anchorElement: HTMLElement | null;
};

const IFRAME_URL = 'https://gnc.yandex-team.ru/frame';

export const NotificationsModal: FC<NotificationsModalProps> = ({ open, onOpenChange, anchorElement }) => {
  return (
    <Popup
      open={open}
      onOpenChange={onOpenChange}
      anchorElement={anchorElement}
      placement={'right-end'}
      offset={8}
      className={s.popup}
      style={{
        height: 600,
        width: 400,
      }}
    >
      <iframe src={IFRAME_URL} className={s.iframe} title={'Notifications'} />
    </Popup>
  );
};
