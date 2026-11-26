import { Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import s from './EmptyState.module.scss';

type TEmptyStateProps = {
  className?: string;
  image?: React.ReactNode;
  title?: string;
  description?: string;
};

export const EmptyState: FC<TEmptyStateProps> = (props) => {
  const { className, image, title, description } = props;

  return (
    <div className={clsx(s.root, className)}>
      {image}
      {title ? <Text variant={'header-2'}>{title}</Text> : null}
      {description ? (
        <Text variant={'body-3'} color={'secondary'}>
          {description}
        </Text>
      ) : null}
    </div>
  );
};
