import { type SelectOption } from '@gravity-ui/uikit/build/esm/components/Select/types';
import { clsx } from 'clsx';
import { forwardRef, useImperativeHandle, useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { useEntityOptionsList } from 'shared/lib/entityOptions';
import { OptionsEntity } from 'shared/lib/entityOptions/types';
import { FormField, FormSelect, FormTextInput } from 'shared/ui/components';

import { ADD_ROOM_FORM_ID } from '../../const';
import { useTranslation } from '../../i18n';
import { BookingType, type TAddRoomFormData } from '../../model/types';

import s from './AddRoomForm.module.scss';

type TAddRoomFormProps = {
  onSubmit: (data: TAddRoomFormData) => void;
  className?: string;
  defaultValues?: TAddRoomFormData;
};

export type TAddRoomFormRef = {
  getFormData: () => TAddRoomFormData;
};

const EMPTY_ARRAY: SelectOption[] = [];

export const AddRoomForm = forwardRef<TAddRoomFormRef, TAddRoomFormProps>(
  ({ onSubmit, className, defaultValues }, ref) => {
    const { t } = useTranslation();

    const { list: typesList, isLoading: typesLoading } = useEntityOptionsList({ entity: OptionsEntity.ROOM_TYPES });
    const { list: officesList, isLoading: officesLoading } = useEntityOptionsList({ entity: OptionsEntity.OFFICES });
    const { list: floorsList, isLoading: floorsLoading } = useEntityOptionsList({ entity: OptionsEntity.FLOORS });

    const form = useForm<TAddRoomFormData>({ defaultValues });
    const { handleSubmit, getValues, watch } = form;

    const selectedOffice = watch('office');

    useImperativeHandle(
      ref,
      () => ({
        getFormData: () => getValues(),
      }),
      [getValues],
    );

    const bookingOptions = useMemo(
      () =>
        Object.values(BookingType).map<SelectOption>((type) => ({
          value: type,
          content: t(`addRoomModal.form.booking.options.${type}`),
        })),
      [t],
    );

    const floorOptions = useMemo(() => {
      if (!selectedOffice?.length) {
        return [];
      }

      const currentSelectedOffice = Number(selectedOffice[0]);

      return floorsList?.filter((floor) => floor.originalData.office === currentSelectedOffice) ?? EMPTY_ARRAY;
    }, [floorsList, selectedOffice]);

    return (
      <FormProvider {...form}>
        <form id={ADD_ROOM_FORM_ID} onSubmit={handleSubmit(onSubmit)} className={clsx(className, s.form)}>
          <FormField label={t('addRoomModal.form.nameRu.label')} tooltip={t('addRoomModal.form.nameRu.tooltip')}>
            <FormTextInput
              rules={{ required: t('addRoomModal.form.nameRu.validation.required') }}
              name={'nameRu'}
              placeholder={t('addRoomModal.form.nameRu.placeholder')}
              size={'l'}
            />
          </FormField>

          <FormField label={t('addRoomModal.form.nameEn.label')} tooltip={t('addRoomModal.form.nameEn.tooltip')}>
            <FormTextInput
              rules={{ required: t('addRoomModal.form.nameEn.validation.required') }}
              name={'nameEn'}
              placeholder={t('addRoomModal.form.nameEn.placeholder')}
              size={'l'}
            />
          </FormField>

          <FormField label={t('addRoomModal.form.booking.label')} tooltip={t('addRoomModal.form.booking.tooltip')}>
            <FormSelect
              rules={{ required: t('addRoomModal.form.booking.validation.required') }}
              name={'booking'}
              placeholder={t('addRoomModal.form.booking.placeholder')}
              size={'l'}
              options={bookingOptions}
              multiple={false}
            />
          </FormField>

          <FormField label={t('addRoomModal.form.type.label')} tooltip={t('addRoomModal.form.type.tooltip')}>
            <FormSelect
              rules={{ required: t('addRoomModal.form.type.validation.required') }}
              name={'type'}
              placeholder={t('addRoomModal.form.type.placeholder')}
              filterable
              multiple={false}
              size={'l'}
              options={typesList ?? EMPTY_ARRAY}
              loading={typesLoading}
            />
          </FormField>

          <FormField label={t('addRoomModal.form.office.label')}>
            <FormSelect
              rules={{ required: t('addRoomModal.form.office.validation.required') }}
              name={'office'}
              placeholder={t('addRoomModal.form.office.placeholder')}
              filterable
              multiple={false}
              size={'l'}
              options={officesList ?? EMPTY_ARRAY}
              loading={officesLoading}
            />
          </FormField>

          <FormField label={t('addRoomModal.form.floor.label')}>
            <FormSelect
              name={'floor'}
              placeholder={t('addRoomModal.form.floor.placeholder')}
              filterable
              size={'l'}
              disabled={floorOptions.length === 0}
              options={floorOptions ?? EMPTY_ARRAY}
              loading={floorsLoading}
              multiple={false}
            />
          </FormField>

          <FormField
            label={t('addRoomModal.form.roomNumber.label')}
            tooltip={t('addRoomModal.form.roomNumber.tooltip')}
          >
            <FormTextInput
              rules={{
                required: t('addRoomModal.form.roomNumber.validation.required'),
                min: { value: 1, message: t('addRoomModal.form.roomNumber.validation.min') },
              }}
              name={'roomNumber'}
              placeholder={t('addRoomModal.form.roomNumber.placeholder')}
              size={'l'}
              type={'number'}
            />
          </FormField>
        </form>
      </FormProvider>
    );
  },
);

AddRoomForm.displayName = 'AddRoomForm';
