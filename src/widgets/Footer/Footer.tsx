import Globe from '@gravity-ui/icons/Globe';
import { Link, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import dayjs from 'dayjs';

import { APP_VERSION } from 'shared/const/env';

import { useTranslation } from './Footer.i18n';

import s from './Footer.module.scss';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <div className={s.root}>
      <div className={s.container}>
        <div className={s.column}>
          <Text variant={'body-1'}>{t('yandexLLC', { year: dayjs().year() })}</Text>
          {' · '}
          <Text variant={'body-1'}>{`UI: v${APP_VERSION}`}</Text>
        </div>
        <div className={clsx(s.column, s.right)}>
          <div className={s.linksContainer}>
            <Link className={s.link} target={'_blank'} href={'//wiki.yandex-team.ru/nda'}>
              <Text variant={'body-1'}>{t('confidential')}</Text>
            </Link>
            {' · '}
            <Link className={s.link} target={'_blank'} href={'mailto:help@yandex-team.ru'}>
              <Text variant={'body-1'}>{t('feedback')}</Text>
            </Link>
          </div>
          <div className={s.language}>
            <Globe />
            <Text>{t('currentLanguage')}</Text>
          </div>
        </div>
      </div>
    </div>
  );
};
