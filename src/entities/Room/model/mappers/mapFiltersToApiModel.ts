/* eslint-disable camelcase */
import { type TRoomListFilterApiModel } from 'entities/Room';

import { type TRoomListFilterViewModel } from '../types';

const mapSelectFilters = (filterValues: TRoomListFilterViewModel): Partial<TRoomListFilterApiModel> => ({
  country: filterValues.countries && Number(filterValues.countries?.value),
  city: filterValues.cities && Number(filterValues.cities.value),
  bc: filterValues.offices?.value,
  floor: filterValues.floor && Number(filterValues.floor.value),
  type: filterValues.roomType?.value,
  hatch_1: filterValues.hatch1?.value,
  hatch_2: filterValues.hatch2?.value,
  hatch_3: filterValues.hatch3?.value,
  mount_pad: filterValues.mountPads?.value,
  mount_codec: filterValues.mountCodecs?.value,
  mount_tv: filterValues.mountTv?.value,
  control: filterValues.vcsControls?.value,
  vendor: filterValues.vendors?.value,
});

const mapRangeFilters = (filterValues: TRoomListFilterViewModel): Partial<TRoomListFilterApiModel> => ({
  table_w__gt: filterValues.tableWidth?.from,
  table_w__lt: filterValues.tableWidth?.to,
  table_l__gt: filterValues.tableLength?.from,
  table_l__lt: filterValues.tableLength?.to,
  table_d__gt: filterValues.tableDiameter?.from,
  table_d__lt: filterValues.tableDiameter?.to,
  dst_tv_floor__gt: filterValues.distanceFromTvToFloor?.from,
  dst_tv_floor__lt: filterValues.distanceFromTvToFloor?.to,
  dst_tv_seat__gt: filterValues.distanceFromTvToTable?.from,
  dst_tv_seat__lt: filterValues.distanceFromTvToTable?.to,
  room_area__gt: filterValues.roomArea?.from,
  room_area__lt: filterValues.roomArea?.to,
  seats__gt: filterValues.seats?.from,
  seats__lt: filterValues.seats?.to,
  additional_seats__gt: filterValues.additionalSeats?.from,
  additional_seats__lt: filterValues.additionalSeats?.to,
});

const mapBooleanFilters = (filterValues: TRoomListFilterViewModel): Partial<TRoomListFilterApiModel> => ({
  is_voice: filterValues.voice?.value,
  table: filterValues.table?.value,
  vip: filterValues.vip?.value,
  false_floor: filterValues.falseFloor?.value,
  marker_board: filterValues.markerBoard?.value,
  marker_board_camera: filterValues.markerBoardCamera?.value,
  sync_meetings_to_exo: filterValues.syncMeetingsToExo?.value,
  sync_private_meetings: filterValues.syncPrivateMeetings?.value,
});

export const mapFiltersToApiModel = (filterValues: TRoomListFilterViewModel): TRoomListFilterApiModel => {
  return {
    ...mapSelectFilters(filterValues),
    ...mapRangeFilters(filterValues),
    ...mapBooleanFilters(filterValues),
  };
};
