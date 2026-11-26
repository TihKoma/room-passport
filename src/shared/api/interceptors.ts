import { type AxiosError, type InternalAxiosRequestConfig } from 'axios';

import { getLanguage } from 'shared/lib/i18n';

export const onBeforeRequest = (config: InternalAxiosRequestConfig<unknown>) => {
  config.headers['Accept-Language'] = getLanguage();

  return config;
};

export const onResponseRejected = (rejected: AxiosError) => {
  if (rejected.response?.headers['x-cookie-sessguard-reset'] === 'True') {
    globalThis.location.href = `https://passport.yandex-team.ru/auth/guard?retpath=${globalThis.location.href}`;
  }

  return Promise.reject(rejected);
};
