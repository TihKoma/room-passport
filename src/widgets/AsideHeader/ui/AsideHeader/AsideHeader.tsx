import { AsideHeader as GravityAsideHeader } from '@gravity-ui/navigation';
import { type FC, type PropsWithChildren } from 'react';

import { useTranslation } from 'app/i18n';
import Logo from 'shared/images/logo_32.svg?react';
import { NotificationsFooterItem } from 'widgets/AsideHeader/ui/NotificationsFooterItem';
import { UserFooterItem } from 'widgets/AsideHeader/ui/UserFooterItem';

import { useHeaderMenuItems } from '../../hooks/useHeaderMenuItems';
import { asideHeaderStorage } from '../../model/storage';

import s from './AsideHeader.module.scss';

type AppAsideHeaderProps = PropsWithChildren;

const renderFooter = ({ compact }: { compact: boolean }) => (
  <>
    <NotificationsFooterItem compact={compact} />
    <UserFooterItem compact={compact} />
  </>
);

export const AsideHeader: FC<AppAsideHeaderProps> = (props) => {
  const { children } = props;
  const { compact } = asideHeaderStorage.useWatch();

  const { t } = useTranslation();
  const menuItems = useHeaderMenuItems();

  const handleChangeCompact = (newCompact: boolean) => {
    asideHeaderStorage.save({ compact: newCompact });
  };

  return (
    <GravityAsideHeader
      className={s.root}
      logo={{
        icon: Logo,
        iconSize: 32,
        textSize: 20,
        text: t('headerTitle'),
      }}
      menuItems={menuItems}
      renderFooter={renderFooter}
      compact={compact}
      onChangeCompact={handleChangeCompact}
      renderContent={() => children}
    />
  );
};
