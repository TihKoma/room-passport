import { Avatar, Link as GravityLink, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, useMemo } from 'react';
import { Link } from 'react-router';

import { useUserStore } from 'entities/User';
import { routes } from 'shared/const/routes';
import { TEST_ID } from 'shared/const/testid';

import { useTranslation } from './Header.i18n';
import { Logo } from './Logo';

import s from './Header.module.scss';

export const getUserAvatarUrl = (login: string, size = 60) => {
  return `//center.yandex-team.ru/api/v1/user/${login}/avatar/${size}.jpg`;
};

export const Header: FC = () => {
  const { t } = useTranslation();

  const { data } = useUserStore();

  const menuList = useMemo(() => {
    return [
      {
        name: t('wallpapers'),
        link: routes.wallpapers,
      },
      {
        name: t('tickets'),
        link: 'https://st.yandex-team.ru/dashboard/109273',
        isExternal: true,
      },
      {
        name: t('instructions'),
        link: 'https://wiki.yandex-team.ru/hd/vcs/vcs-for-help/',
        isExternal: true,
      },
    ];
  }, [t]);

  return (
    <header className={s.root}>
      <div className={clsx(s.column, s.left)}>
        <Link to={routes.roomsList}>
          <Logo />
        </Link>
        <div className={s.menu}>
          {menuList.map(({ name, link, isExternal }) => {
            return (
              <GravityLink target={isExternal ? '_blank' : undefined} href={link} key={name}>
                <Text variant={'subheader-3'}>{name}</Text>
              </GravityLink>
            );
          })}
        </div>
      </div>

      <div className={clsx(s.column, s.right)}>
        <Avatar qa={TEST_ID.common.avatar} imgUrl={data?.login ? getUserAvatarUrl(data?.login) : ''} size={'xl'} />
      </div>
    </header>
  );
};
