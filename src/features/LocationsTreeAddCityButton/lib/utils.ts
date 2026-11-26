export const COUNTRY_PREFIX = 'country_';
export const CITY_PREFIX = 'city_';

export function formatCountryOptionValue(countryId: number): string {
  return `${COUNTRY_PREFIX}${countryId}`;
}

export function formatCityOptionValue(cityId: number): string {
  return `${CITY_PREFIX}${cityId}`;
}

export function parseCountryOptionValue(value: string): number | null {
  if (!value.startsWith(COUNTRY_PREFIX)) {
    return null;
  }

  const parsedId = Number(value.slice(COUNTRY_PREFIX.length));

  if (Number.isNaN(parsedId)) {
    return null;
  }

  return parsedId;
}

export function parseCityOptionValue(value: string): number | null {
  if (!value.startsWith(CITY_PREFIX)) {
    return null;
  }

  const parsedId = Number(value.slice(CITY_PREFIX.length));

  if (Number.isNaN(parsedId)) {
    return null;
  }

  return parsedId;
}
