import type { TCountryId, TTranslatedString } from 'shared/types';

export type TCountry = {
  id: TCountryId;
  externalId: number;
  name: TTranslatedString;
  code: string;
  domain: string;
};
