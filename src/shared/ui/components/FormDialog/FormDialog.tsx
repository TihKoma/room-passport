import { Button } from '@gravity-ui/uikit';
import { type FC, type ReactNode } from 'react';

import { TEST_ID } from 'shared/const/testid';

import { Modal } from '../Modal';

import { useTranslation } from './FormDialog.i18n';

import s from './FormDialog.module.scss';

type TFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: ReactNode;
  submitButtonText?: string;
  cancelButtonText?: string;
  onSubmit?: () => void;
  onCancel?: () => void;
  submitFormId?: string;
  loading?: boolean;
  submitDisabled?: boolean;
  qa?: string;
};

/**
 * Универсальный компонент диалога с формой
 * Содержит header с заголовком и кнопкой закрытия,
 * body для произвольного контента и footer с кнопками
 */
export const FormDialog: FC<TFormDialogProps> = ({
  open,
  onOpenChange,
  title,
  children,
  submitButtonText,
  cancelButtonText,
  onSubmit,
  onCancel,
  submitFormId,
  loading = false,
  submitDisabled = false,
  qa,
}) => {
  const { t } = useTranslation();
  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      onOpenChange(false);
    }
  };

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit();
    }
  };

  return (
    <Modal isOpen={open} title={title} onOpenChange={onOpenChange} qa={qa}>
      {children}

      <div className={s.footer}>
        <Button
          view={'flat'}
          onClick={handleCancel}
          size={'l'}
          disabled={loading}
          qa={TEST_ID.components.FormDialog.cancelButton}
        >
          {cancelButtonText || t('buttons.cancel')}
        </Button>
        <Button
          view={'action'}
          onClick={handleSubmit}
          type={submitFormId ? 'submit' : 'button'}
          form={submitFormId}
          size={'l'}
          disabled={loading || submitDisabled}
          qa={TEST_ID.components.FormDialog.submitButton}
        >
          {submitButtonText || t('buttons.save')}
        </Button>
      </div>
    </Modal>
  );
};
