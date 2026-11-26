import { Button, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import ErrorImage from 'shared/images/error_image.svg?react';

import { useTranslation } from './ErrorFallback.i18n';

import s from './ErrorFallback.module.scss';

type TErrorFallbackProps = {
  className?: string;
};

export const ErrorFallback: FC<TErrorFallbackProps> = (props) => {
  const { className } = props;
  const { t } = useTranslation();

  return (
    <div className={clsx(s.root, className)}>
      <ErrorImage />
      <Text variant={'header-2'}>{t('title')}</Text>
      <Text variant={'body-3'} color={'secondary'}>
        {t('description')}
      </Text>
      <Button
        className={s.reloadButton}
        view={'normal'}
        size={'l'}
        onClick={() => {
          globalThis.location.reload();
        }}
      >
        {t('reloadButton')}
      </Button>
    </div>
  );
};
