import { Text } from '@gravity-ui/uikit';
import { type FC, useRef, useState } from 'react';

import { clearDraftFormData, createRoom, saveDraftFormData, useRoomListStore } from 'entities/Room';
import { TEST_ID } from 'shared/const/testid';
import { handleError } from 'shared/lib/handleError';
import { notifySuccess } from 'shared/lib/notify';
import { FormDialog } from 'shared/ui';

import { ADD_ROOM_FORM_ID } from '../../const';
import { useTranslation } from '../../i18n';
import { type TAddRoomFormData } from '../../model/types';
import { AddRoomForm, type TAddRoomFormRef } from '../AddRoomForm';

import s from './AddRoomModal.module.scss';

type TAddRoomModalProps = {
  onClose: () => void;
};

export const AddRoomModal: FC<TAddRoomModalProps> = ({ onClose }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formRef = useRef<TAddRoomFormRef>(null);
  const draftFormData = useRoomListStore((state) => state.draftFormData);

  const handleFormSubmit = async (data: TAddRoomFormData) => {
    setIsSubmitting(true);
    try {
      await createRoom(data);
      notifySuccess(t('addRoomModal.notifications.roomCreated'));
      clearDraftFormData();
      setOpen(false);
    } catch (error) {
      handleError({ error, block: 'features.AddRoom.AddRoomModal.handleFormSubmit' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const onOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      if (formRef.current) {
        const formData = formRef.current.getFormData();

        saveDraftFormData(formData);
      }

      onClose();
    }

    setOpen(nextOpen);
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t('addRoomModal.title')}
      submitButtonText={t('addRoomModal.form.buttons.submit')}
      submitFormId={ADD_ROOM_FORM_ID}
      loading={isSubmitting}
      qa={TEST_ID.addRoomForm.root}
    >
      <Text variant={'body-1'}>{t('addRoomModal.description')}</Text>
      <AddRoomForm
        ref={formRef}
        onSubmit={handleFormSubmit}
        className={s.form}
        defaultValues={draftFormData || undefined}
      />
    </FormDialog>
  );
};
