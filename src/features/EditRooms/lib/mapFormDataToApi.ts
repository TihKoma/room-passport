import { type TUpdateRoomData } from 'entities/Room/api/types';
import { exhaustiveCheck } from 'shared/lib/exhaustiveCheck';

import { EDIT_ROOMS_FORM_DESCRIPTOR } from '../constants/formDescriptor';
import { type TEditRoomsFormData } from '../model/types';
import { type TFormFieldDescriptor } from '../types';

type TDirtyFields = Partial<Record<keyof TEditRoomsFormData, boolean>>;

const getFirstValueOrNull = (value: string[] | undefined): string | null => {
  if (!value || value.length === 0) {
    return null;
  }

  return value[0];
};

const convertToNumber = (value: string[] | undefined): number | undefined => {
  if (!value || value.length === 0) {
    return undefined;
  }

  const numberValue = Number(value[0]);

  return Number.isNaN(numberValue) ? undefined : numberValue;
};

const mapFieldValue = (
  descriptor: TFormFieldDescriptor,
  formValue: TEditRoomsFormData[keyof TEditRoomsFormData],
): TUpdateRoomData[keyof TUpdateRoomData] | undefined => {
  switch (descriptor.type) {
    case 'selectEntities': {
      if (descriptor.convertToNumber) {
        return convertToNumber(formValue as string[] | undefined);
      }

      if (descriptor.multiple) {
        return formValue as string[];
      }

      return getFirstValueOrNull(formValue as string[] | undefined);
    }

    case 'boolean': {
      return formValue as boolean;
    }

    case 'number': {
      return formValue ? Number.parseInt(formValue as unknown as string) : formValue;
    }

    case 'string': {
      return formValue as unknown as string;
    }

    default: {
      exhaustiveCheck(descriptor, 'features.EditRooms.lib.mapFormDataToApi.mapFieldValue');
    }
  }
};

export const mapFormDataToApi = (formData: TEditRoomsFormData, dirtyFields: TDirtyFields): TUpdateRoomData => {
  const apiData: Record<string, unknown> = {};

  for (const [fieldName, descriptor] of Object.entries(EDIT_ROOMS_FORM_DESCRIPTOR)) {
    const key = fieldName as keyof TEditRoomsFormData;

    if (dirtyFields[key] && formData[key] !== undefined) {
      const mappedValue = mapFieldValue(descriptor, formData[key]);

      if (mappedValue !== undefined && mappedValue !== null) {
        apiData[key] = mappedValue;
      }
    }
  }

  return apiData;
};
