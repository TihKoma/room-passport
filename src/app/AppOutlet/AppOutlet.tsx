import { Tab, TabList, Text } from '@gravity-ui/uikit';
import { type FC } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router';

import { wallpaperModel } from 'entities/Wallpaper';
import { routes } from 'shared/const/routes';

import { useTranslation } from '../i18n';

import s from './AppOutlet.module.scss';

export enum AppOutletTab {
  ROOM_PASSPORT = 'room-passport',
  WALLPAPERS = 'wallpapers',
}

export const AppOutlet: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const isWallpaper = location.pathname.startsWith(routes.wallpapers);

  return (
    <div className={s.content}>
      <div className={s.header}>
        <Text variant={'header-2'} className={s.title}>
          {t('roomPassport')}
        </Text>
        <TabList value={isWallpaper ? AppOutletTab.WALLPAPERS : AppOutletTab.ROOM_PASSPORT}>
          <Tab value={AppOutletTab.ROOM_PASSPORT} onClick={() => navigate({ pathname: routes.roomsList })}>
            {t('roomPassportTab')}
          </Tab>
          <Tab
            value={AppOutletTab.WALLPAPERS}
            onClick={() => navigate({ pathname: routes.wallpapers })}
            onMouseEnter={wallpaperModel.init}
          >
            {t('wallpapersTab')}
          </Tab>
        </TabList>
      </div>
      <Outlet />
    </div>
  );
};
