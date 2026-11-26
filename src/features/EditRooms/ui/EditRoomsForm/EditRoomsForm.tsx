import { clsx } from 'clsx';
import { type FC } from 'react';

import { type TEditRoomsFormKey } from 'features/EditRooms/model/types';
import { exhaustiveCheck } from 'shared/lib/exhaustiveCheck';
import { FormEntitySelect, FormField, FormSwitch, FormTextInput } from 'shared/ui/components';

import { type TTranslatedKey, useTranslation } from '../../EditRooms.i18n';
import { EDIT_ROOMS_FORM_ID } from '../../const';
import { EDIT_ROOMS_FORM_DESCRIPTOR } from '../../constants';
import { type TFormFieldDescriptor } from '../../types';

import s from './EditRoomsForm.module.scss';

type TEditRoomsFormProps = {
  className?: string;
};

export const EditRoomsForm: FC<TEditRoomsFormProps> = ({ className }) => {
  const { t } = useTranslation();

  const renderField = (fieldName: TEditRoomsFormKey, descriptor: TFormFieldDescriptor) => {
    const labelKey: TTranslatedKey = `editRoomsModal.form.${fieldName}.label`;
    const placeholderKey: TTranslatedKey = `editRoomsModal.form.${fieldName}.placeholder`;

    switch (descriptor.type) {
      case 'selectEntities': {
        return (
          <FormField key={fieldName} label={t(labelKey)}>
            <FormEntitySelect
              filterable
              size={'l'}
              name={fieldName}
              entity={descriptor.entity}
              placeholder={t(placeholderKey)}
              multiple={descriptor.multiple ?? false}
            />
          </FormField>
        );
      }

      case 'boolean': {
        return (
          <FormField key={fieldName} label={t(labelKey)}>
            <FormSwitch name={fieldName} />
          </FormField>
        );
      }

      case 'number': {
        return (
          <FormField key={fieldName} label={t(labelKey)}>
            <FormTextInput name={fieldName} placeholder={t(placeholderKey)} type={'number'} size={'l'} />
          </FormField>
        );
      }

      case 'string': {
        return (
          <FormField key={fieldName} label={t(labelKey)}>
            <FormTextInput name={fieldName} placeholder={t(placeholderKey)} size={'l'} />
          </FormField>
        );
      }
      default: {
        exhaustiveCheck(descriptor, 'features.EditRooms.ui.EditRoomsForm.renderField');
      }
    }
  };

  return (
    <form id={EDIT_ROOMS_FORM_ID} className={clsx(className, s.form)}>
      {Object.entries(EDIT_ROOMS_FORM_DESCRIPTOR).map(([fieldName, descriptor]) =>
        renderField(fieldName as TEditRoomsFormKey, descriptor),
      )}
    </form>
  );
};
