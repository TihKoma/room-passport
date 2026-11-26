import type { TRoomTypeId, TTranslatedString } from 'shared/types';

export type TRoomType = {
  id: TRoomTypeId;
  slug: number;
  name: TTranslatedString;
};

export type TPaginationStorage = {
  pageSize: number;
};

export type TRoomListFilterViewModel = Partial<{
  // locations
  countries: { value: string };
  cities: { value: string };
  offices: { value: string };
  floor: { value: string };
  roomType: { value: string };

  // options
  hatch1: { value: string };
  hatch2: { value: string };
  hatch3: { value: string };
  mountPads: { value: string };
  mountCodecs: { value: string };
  mountTv: { value: string };
  vcsControls: { value: string };
  vendors: { value: string };
  tableWidth: { from?: number | null; to?: number | null };
  tableLength: { from?: number | null; to?: number | null };
  tableDiameter: { from?: number | null; to?: number | null };
  distanceFromTvToFloor: { from?: number | null; to?: number | null };
  distanceFromTvToTable: { from?: number | null; to?: number | null };
  roomArea: { from?: number | null; to?: number | null };
  seats: { from?: number | null; to?: number | null };
  additionalSeats: { from?: number | null; to?: number | null };

  // tumblers
  voice: { value: boolean };
  table: { value: boolean };
  vip: { value: boolean };
  falseFloor: { value: boolean };
  markerBoard: { value: boolean };
  markerBoardCamera: { value: boolean };
  syncMeetingsToExo: { value: boolean };
  syncPrivateMeetings: { value: boolean };
}>;
