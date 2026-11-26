import { type EDIT_ROOMS_FORM_DESCRIPTOR } from '../constants';
import { type TFormValuesFromDescriptor } from '../types';

export type TEditRoomsFormData = Partial<TFormValuesFromDescriptor<typeof EDIT_ROOMS_FORM_DESCRIPTOR>>;

export type TEditRoomsFormKey = keyof typeof EDIT_ROOMS_FORM_DESCRIPTOR;
