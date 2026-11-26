import type { TCityId, TCountryId, TTranslatedString } from 'shared/types';

export type TCity = {
  id: TCityId;
  externalId: number;
  name: TTranslatedString;
  country: TCountryId;
};
