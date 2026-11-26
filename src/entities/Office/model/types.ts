import type { TOfficeId, TTranslatedString } from 'shared/types';

export type TOffice = {
  id: TOfficeId;
  externalId: number;
  name: TTranslatedString;
  isDeleted: boolean;
  code: string;
  timezone: string;
  address: string;
  contactsPhone: string;
  contactsFax: string;
  isVirtual: boolean;
  haveMap: boolean;
  city: number;
};
