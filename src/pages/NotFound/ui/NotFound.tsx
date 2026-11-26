import { type FC } from 'react';
import { useNavigate } from 'react-router';

import { routes } from 'shared/const/routes';
import NotFoundImage from 'shared/images/not_found_image.svg?react';
import { ErrorPageLayout } from 'widgets/ErrorPageLayout';

import { useTranslation } from '../NotFound.i18n';

export const NotFound: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const onButtonClick = () => {
    navigate(routes.roomsList);
  };

  return (
    <ErrorPageLayout
      image={<NotFoundImage />}
      title={t('error404Title')}
      description={t('error404Description')}
      buttonText={t('button')}
      onButtonClick={onButtonClick}
    />
  );
};
