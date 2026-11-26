import type { TFloorId, TTranslatedString } from 'shared/types';

export type TFloor = {
  id: TFloorId;
  externalId: number;
  name: TTranslatedString;
  isDeleted: boolean;
  image: string;
  number: number;
  office: number;
};
