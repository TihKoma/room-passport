import { createLogError } from '@yandex-infradev/metrika-scripts/create-log-error';
import { useEffect } from 'react';
import { useLocation } from 'react-router';

import { useUserStore } from 'entities/User';

// https://wiki.yandex-team.ru/velocity/rum/
enum RumCodes {
  beforeJsFrameworkInit = '3070',
  jsFrameworkInited = '3036',
}

const sendBeforeJsFrameworkInit = () => {
  globalThis.Ya?.Rum?.sendTimeMark?.(RumCodes.beforeJsFrameworkInit);
};

const sendJsFrameworkInitialized = () => {
  globalThis.Ya?.Rum?.sendTimeMark?.(RumCodes.jsFrameworkInited);
};

const useUpdatePage = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    globalThis.Ya?.Rum?.updateErrors?.({ page: pathname });
  }, [pathname]);
};

const parseCookie = (cookie: string) => {
  const entries = cookie.split(';').map((token) => {
    return token.trim().split('=');
  });

  return Object.fromEntries(entries);
};

const getLogin = () => {
  return useUserStore.getState().data?.login || parseCookie(document.cookie)?.yandex_login || null;
};

const logError = createLogError({
  getAdditional: () => {
    return {
      login: getLogin(),
    };
  },
});

export const rum = {
  logError,
  sendBeforeJsFrameworkInit,
  sendJsFrameworkInitialized,
  useUpdatePage,
};
