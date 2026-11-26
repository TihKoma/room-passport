import { Xmark } from '@gravity-ui/icons';
import { Button, Modal as GravityModal, Icon, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, type PropsWithChildren } from 'react';

import { TEST_ID } from 'shared/const/testid';

import s from './Modal.module.scss';

type TModalProps = {
  title: string;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  qa?: string;
  fullScreen?: boolean;
  actions?: React.ReactNode | React.ReactNode[];
};

export const Modal: FC<PropsWithChildren<TModalProps>> = (props) => {
  const { title, isOpen, onOpenChange, children, className, qa, fullScreen = false, actions } = props;

  const onClose = () => {
    onOpenChange?.(false);
  };

  return (
    <GravityModal
      className={clsx(s.modal, { [s.fullScreen]: fullScreen }, className)}
      open={isOpen}
      contentOverflow={'auto'}
      disableHeightTransition
      onOpenChange={onOpenChange}
      qa={qa}
    >
      <div className={s.header}>
        <Text variant={'subheader-3'}>{title}</Text>
        <div className={s.actions}>
          {actions}
          <Button view={'flat'} size={'l'} onClick={onClose} qa={TEST_ID.components.Modal.closeButton}>
            <Icon data={Xmark} />
          </Button>
        </div>
      </div>

      <div className={s.body}>{children}</div>
    </GravityModal>
  );
};
