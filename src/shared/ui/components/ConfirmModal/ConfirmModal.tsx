import { Button, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, useCallback } from 'react';

import { TEST_ID } from 'shared/const/testid';

import { Modal } from '../Modal';

import s from './ConfirmModal.module.scss';

export type TConfirmModalProps = {
  visible?: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onClose: (isConfirmed: boolean) => void;
  loading?: boolean;
  contentPreWrap?: boolean;
  qa?: string;
};

export const ConfirmModal: FC<TConfirmModalProps> = ({
  visible,
  title,
  message,
  confirmText,
  cancelText,
  loading = false,
  contentPreWrap = false,
  onClose,
  qa,
}) => {
  const onConfirm = useCallback(() => {
    onClose(true);
  }, [onClose]);

  const onCancel = useCallback(() => {
    onClose(false);
  }, [onClose]);

  const onOpenChange = useCallback(
    (isOpen: boolean) => {
      if (!isOpen) {
        onClose(false);
      }
    },
    [onClose],
  );

  return (
    <Modal isOpen={visible} title={title} onOpenChange={onOpenChange} qa={qa}>
      <Text variant={'body-2'} className={clsx(s.content, { [s.contentPreWrap]: contentPreWrap })}>
        {message}
      </Text>

      <div className={s.footer}>
        <Button view={'flat'} onClick={onCancel} size={'l'} qa={TEST_ID.components.ConfirmModal.cancelButton}>
          {cancelText}
        </Button>
        <Button
          view={'action'}
          onClick={onConfirm}
          size={'l'}
          loading={loading}
          qa={TEST_ID.components.ConfirmModal.confirmButton}
        >
          {confirmText}
        </Button>
      </div>
    </Modal>
  );
};
