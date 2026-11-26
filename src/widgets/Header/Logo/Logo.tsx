import { type FC } from 'react';

import LogoImage from 'shared/images/logo_32.svg?react';

import { useTranslation } from './Logo.i18n';

import s from './Logo.module.scss';

export const Logo: FC = () => {
  const { t } = useTranslation();

  return (
    <div className={s.root}>
      <LogoImage />
      <img src={`https://yastatic.net/q/logoaas/v2/${t('title')}.svg`} alt={t('title')} />
    </div>
  );
};
