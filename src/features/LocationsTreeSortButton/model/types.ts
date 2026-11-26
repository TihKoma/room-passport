export const LOCATIONS_TREE_SORT = {
  ROOMS_DESC: 'rooms_desc',
  ROOMS_ASC: 'rooms_asc',
  NAME_ASC: 'name_asc',
  NAME_DESC: 'name_desc',
} as const;

export type TLocationsTreeSort = (typeof LOCATIONS_TREE_SORT)[keyof typeof LOCATIONS_TREE_SORT];
