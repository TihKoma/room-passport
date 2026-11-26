import { type SelectOption } from '@gravity-ui/uikit';

import { type TCity } from 'entities/City';
import { type TCountry } from 'entities/Country';
import { type TEquipment } from 'entities/Equipments';
import { type TFloor } from 'entities/Floor';
import { type TOffice } from 'entities/Office';
import { type TRoomType } from 'entities/Room';
import { type TLocationTreeNodeId, type TRoomsCounter, type TTranslatedString } from 'shared/types';

export type TListEntityItem = {
  id: string;
  name: string;
};

export enum OptionsEntity {
  COUNTRIES = 'COUNTRIES',
  CITIES = 'CITIES',
  OFFICES = 'OFFICES',
  FLOORS = 'FLOORS',
  ROOM_TYPES = 'ROOM_TYPES',
  HATCHES = 'HATCHES',
  MOUNT_PADS = 'MOUNT_PADS',
  MOUNT_CODECS = 'MOUNT_CODECS',
  MOUNT_TV = 'MOUNT_TV',
  VCS_CONTROLS = 'VCS_CONTROLS',
  VENDORS = 'VENDORS',
  STATUS = 'STATUS',
  TABLE_MODELS = 'TABLE_MODELS',
  CHAIR_MODELS = 'CHAIR_MODELS',

  LOCATIONS_COUNTRIES = 'LOCATION_COUNTRIES',
  LOCATIONS_CITIES = 'LOCATION_CITIES',
  LOCATIONS_OFFICES = 'LOCATION_OFFICES',
  LOCATIONS_FLOORS = 'LOCATION_FLOORS',
}

export type TListEntityMapping = {
  [OptionsEntity.COUNTRIES]: TCountry;
  [OptionsEntity.CITIES]: TCity;
  [OptionsEntity.OFFICES]: TOffice;
  [OptionsEntity.FLOORS]: TFloor;
  [OptionsEntity.ROOM_TYPES]: TRoomType;
  [OptionsEntity.HATCHES]: TEquipment;
  [OptionsEntity.MOUNT_PADS]: TEquipment;
  [OptionsEntity.MOUNT_CODECS]: TEquipment;
  [OptionsEntity.MOUNT_TV]: TEquipment;
  [OptionsEntity.VCS_CONTROLS]: TEquipment;
  [OptionsEntity.VENDORS]: TListEntityItem;
  [OptionsEntity.STATUS]: TListEntityItem;
  [OptionsEntity.TABLE_MODELS]: TEquipment;
  [OptionsEntity.CHAIR_MODELS]: TEquipment;

  [OptionsEntity.LOCATIONS_COUNTRIES]: TCountry & {
    id: TLocationTreeNodeId;
    roomCounters: TRoomsCounter[];
  };
  [OptionsEntity.LOCATIONS_CITIES]: TCity & {
    id: TLocationTreeNodeId;
    roomCounters: TRoomsCounter[];
  };
  [OptionsEntity.LOCATIONS_OFFICES]: TOffice & {
    id: TLocationTreeNodeId;
    roomCounters: TRoomsCounter[];
  };
  [OptionsEntity.LOCATIONS_FLOORS]: TFloor & {
    id: TLocationTreeNodeId;
    roomCounters: TRoomsCounter[];
  };
};

export type TLoadEntityProps<ENTITY extends OptionsEntity> = {
  entity: ENTITY;
  /** Если true - список будет перезагружен, даже если он до этого уже был загружен  */
  forceRefresh?: boolean;
};

export type TResponseOption = {
  id: number | string;
  name: TTranslatedString | string;
  country?: number;
  city?: number;
  office?: number;
};

export type TEntityOption<ENTITY extends OptionsEntity = OptionsEntity> = SelectOption & {
  originalData: TListEntityMapping[ENTITY];
};
