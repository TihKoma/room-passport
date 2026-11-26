import { ThemeProvider as GravityThemeProvider, ToasterProvider } from '@gravity-ui/uikit';
import { ModalsContainer } from '@yandex-infradev/show-modal';
import { type FC, useEffect } from 'react';

import { fetchUserInfo } from 'entities/User';
import { NotifyContainer, toaster } from 'shared/lib/notify';
import { rum } from 'shared/lib/rum';

import { AppRouter } from './AppRouter';

import './styles/main.scss';
import './styles/themes.scss';

export const App: FC = () => {
  useEffect(() => {
    rum.sendJsFrameworkInitialized();

    void fetchUserInfo();
  }, []);

  return (
    <GravityThemeProvider theme={'light'}>
      <ToasterProvider toaster={toaster}>
        <AppRouter />
        <ModalsContainer delayBeforeUnmount={300} />
        <NotifyContainer />
      </ToasterProvider>
    </GravityThemeProvider>
  );
};
