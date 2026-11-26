import { Button, Text } from '@gravity-ui/uikit';
import { type FC } from 'react';

import s from './ErrorPageLayout.module.scss';

type TErrorPageLayoutProps = {
  title: string;
  description: string;
  image: React.ReactNode;
  buttonText?: string;
  onButtonClick?: () => void;
};

export const ErrorPageLayout: FC<TErrorPageLayoutProps> = (props) => {
  const { title, description, image, buttonText, onButtonClick } = props;

  return (
    <div className={s.root}>
      <div className={s.image}>{image}</div>
      <Text variant={'header-2'} as={'h1'}>
        {title}
      </Text>
      <Text variant={'body-3'} color={'secondary'}>
        {description}
      </Text>
      {buttonText && onButtonClick ? (
        <Button className={s.button} size={'l'} view={'action'} onClick={onButtonClick}>
          {buttonText}
        </Button>
      ) : null}
    </div>
  );
};
