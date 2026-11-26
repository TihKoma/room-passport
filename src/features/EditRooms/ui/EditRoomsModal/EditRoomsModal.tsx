import { Text } from '@gravity-ui/uikit';
import { type FC, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import {
  clearEditRoomsDraftFormData,
  saveEditRoomsDraftFormData,
  updateSelectedRooms,
  useRoomListStore,
} from 'entities/Room';
import { TEST_ID } from 'shared/const/testid';
import { handleError } from 'shared/lib/handleError';
import { notifySuccess } from 'shared/lib/notify';
import { type TRoomId } from 'shared/types';
import { FormDialog } from 'shared/ui';

import { useTranslation } from '../../EditRooms.i18n';
import { EDIT_ROOMS_FORM_ID } from '../../const';
import { getDefaultValues } from '../../lib/getDefaultValues';
import { mapFormDataToApi } from '../../lib/mapFormDataToApi';
import { type TEditRoomsFormData } from '../../model/types';
import { EditRoomsForm } from '../EditRoomsForm';

import s from './EditRoomsModal.module.scss';

type TEditRoomsModalProps = {
  onClose: () => void;
  selectedRoomIds: string[];
};

export const EditRoomsModal: FC<TEditRoomsModalProps> = ({ onClose, selectedRoomIds }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const draftFormData = useRoomListStore((state) => state.editRoomsDraftFormData);
  const form = useForm<TEditRoomsFormData>({ defaultValues: getDefaultValues(draftFormData) });
  const { handleSubmit, getValues, formState } = form;

  const handleFormSubmit = async (data: TEditRoomsFormData) => {
    setIsSubmitting(true);
    try {
      const dirtyFields = Object.keys(formState.dirtyFields).reduce<Partial<Record<keyof TEditRoomsFormData, boolean>>>(
        (accumulator, key) => {
          accumulator[key as keyof TEditRoomsFormData] = true;

          return accumulator;
        },
        {},
      );
      const apiData = mapFormDataToApi(data, dirtyFields);
      const roomIds: TRoomId[] = selectedRoomIds
        .map((id) => Number.parseInt(id, 10))
        .filter((id) => !Number.isNaN(id)) as TRoomId[];

      await updateSelectedRooms(roomIds, apiData);
      notifySuccess(t('editRoomsModal.notifications.roomsUpdated'));
      clearEditRoomsDraftFormData();
      setOpen(false);
      onClose();
    } catch (error) {
      handleError({ error, block: 'features.EditRooms.EditRoomsModal.handleFormSubmit' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const onOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      const formData = getValues();

      saveEditRoomsDraftFormData(formData);
      onClose();
    }

    setOpen(nextOpen);
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t('editRoomsModal.title')}
      submitButtonText={t('editRoomsModal.form.buttons.submit')}
      submitFormId={EDIT_ROOMS_FORM_ID}
      loading={isSubmitting}
      submitDisabled={!formState.isDirty || isSubmitting}
      onSubmit={handleSubmit(handleFormSubmit)}
      qa={TEST_ID.addRoomForm.root}
    >
      <Text variant={'body-1'}>{t('editRoomsModal.description')}</Text>
      <FormProvider {...form}>
        <EditRoomsForm className={s.form} />
      </FormProvider>
    </FormDialog>
  );
};
