import { Button, Card, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, type MouseEvent, type PropsWithChildren, type ReactNode } from 'react';

import s from './WidgetCard.module.scss';

type TWidgetCardProps = PropsWithChildren<{
  title: ReactNode;
  footerButton?: {
    title: ReactNode;
    onClick: (event: MouseEvent) => void;
    className?: string;
    disabled?: boolean;
  };
  className?: string;
}>;

export const WidgetCard: FC<TWidgetCardProps> = (props) => {
  const { title, footerButton, className, children } = props;

  return (
    <Card className={clsx(s.root, className)}>
      <Text variant={'header-1'}>{title}</Text>
      {children}
      {footerButton ? (
        <Button
          view={'outlined'}
          onClick={footerButton.onClick}
          className={clsx(s.footerButton, footerButton.className)}
          disabled={footerButton.disabled}
        >
          {footerButton.title}
        </Button>
      ) : null}
    </Card>
  );
};
