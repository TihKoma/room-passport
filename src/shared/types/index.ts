import type { Branded } from 'shared/lib/types';

export type TPaginator<T extends Record<string, unknown> = Record<string, unknown>> = {
  page: number;
  pages: number;
  pageSize: number;
  total: number | null;
  result: T[];
};

export type TTranslatedString = {
  ru: string;
  en: string;
  /** @deprecated на будущее, для совместимости типов */
  sr?: string;
};

export type TPaginationArgs = {
  page?: number;
  pageSize?: number;
};

// eslint-disable-next-line sonarjs/redundant-type-aliases
export type TUuid = string;

// Branded Ids
export type TCityId = Branded<number, 'CityId'>;
export type TCountryId = Branded<number, 'CountryId'>;
export type TMountDeviceId = Branded<number, 'MountDeviceId'>;
export type TOfficeId = Branded<number, 'OfficeId'>;
export type TRoomTypeId = Branded<string, 'RoomTypeId'>;
export type TFloorId = Branded<number, 'FloorId'>;
export type TEquipmentId = Branded<string, 'EquipmentId'>;
export type TRoomId = Branded<number, 'RoomId'>;
export type TPhotoId = Branded<number, 'PhotoId'>;
export type TWallpaperId = Branded<string, 'WallpaperId'>;
export type TWallpaperImageId = Branded<number, 'WallpaperImageId'>;
export type TLocationTreeNodeId = Branded<number, 'LocationTreeNodeId'>;

export type TRoomsCounter = {
  vendor: string;
  count: number;
};
