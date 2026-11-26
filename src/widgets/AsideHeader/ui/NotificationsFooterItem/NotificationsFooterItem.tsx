import { Bell } from '@gravity-ui/icons';
import { FooterItem } from '@gravity-ui/navigation';
import { type MenuItem } from '@gravity-ui/navigation/build/esm/components/types';
import { type FC, type MouseEvent, useCallback, useState } from 'react';

import { useTranslation } from 'app/i18n';
import { TEST_ID } from 'shared/const/testid';

import { NotificationsModal } from './NotificationsModal';

type NotificationsFooterItemProps = {
  compact: boolean;
};

export const NotificationsFooterItem: FC<NotificationsFooterItemProps> = ({ compact }) => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [anchorElement, setAnchorElement] = useState<HTMLElement | null>(null);

  const handleClick = useCallback((_: MenuItem, __: boolean, event: MouseEvent<HTMLElement>) => {
    setAnchorElement(event.currentTarget);
    setIsModalOpen((previous) => !previous);
  }, []);

  return (
    <>
      <FooterItem
        compact={compact}
        item={{
          qa: TEST_ID.common.notificationsFooterItem,
          id: 'notifications',
          icon: Bell,
          onItemClick: handleClick,
          title: t('notifications'),
        }}
      />
      <NotificationsModal open={isModalOpen} onOpenChange={setIsModalOpen} anchorElement={anchorElement} />
    </>
  );
};
