import { exhaustiveCheck } from 'shared/lib/exhaustiveCheck';

import { EDIT_ROOMS_FORM_DESCRIPTOR } from '../constants/formDescriptor';
import { type TEditRoomsFormData } from '../model/types';
import { type TFormFieldDescriptor } from '../types';

const getDefaultValueForField = (descriptor: TFormFieldDescriptor): unknown => {
  switch (descriptor.type) {
    case 'selectEntities': {
      return [];
    }

    case 'boolean': {
      return false;
    }

    case 'number': {
      return null;
    }

    case 'string': {
      return '';
    }
    default: {
      exhaustiveCheck(descriptor, 'features.EditRooms.lib.getDefaultValues.getDefaultValueForField');
    }
  }
};

export const getDefaultValues = (draftFormData?: TEditRoomsFormData | null): TEditRoomsFormData => {
  const emptyDefaults = Object.entries(EDIT_ROOMS_FORM_DESCRIPTOR).reduce<Record<string, unknown>>(
    (accumulator, [fieldName, descriptor]) => {
      accumulator[fieldName] = getDefaultValueForField(descriptor);

      return accumulator;
    },
    {},
  ) as TEditRoomsFormData;

  if (draftFormData) {
    return { ...emptyDefaults, ...draftFormData };
  }

  return emptyDefaults;
};
