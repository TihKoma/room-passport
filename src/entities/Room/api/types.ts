import { type TableSortState } from '@gravity-ui/uikit';

import type { TNullable } from 'shared/lib/types';
import type {
  TEquipmentId,
  TFloorId,
  TMountDeviceId,
  TOfficeId,
  TPaginationArgs,
  TPaginator,
  TRoomId,
  TRoomTypeId,
  TUuid,
} from 'shared/types';

export type TMountDevice = {
  id: TMountDeviceId;
  name: string;
};

export type TOffice = {
  id: TOfficeId;
  name: string;
};

export type TRoomType = {
  id: TRoomTypeId;
  name: string;
  slug: number;
};

export type TFloor = {
  id: TFloorId;
  image: string;
  number: number;
  office: number;
  externalId: number;
  name: string;
};

export type TLink = {
  id: string;
  url: string;
  name: string;
};

export type TEquipment = {
  id: TEquipmentId;
  invNumber: string;
  type: number;
  name: string;
  confroom: number;
  locationId?: number;
  locationIncorrect?: boolean;
  locationPath?: string;
  appointment?: string;
  serialNumber?: string;
  organization?: string;
};

export type TGetRoomArgs = {
  roomId: TRoomId;
};

export type TRoomListArgs = {
  filter?: TRoomListFilterApiModel | null;
  search?: string;
  signal?: AbortSignal;
  sorting?: TableSortState | null;
} & TPaginationArgs;

/**
 * Взято со swagger ConfroomRead
 */
export type TRoom = {
  id: TRoomId;
  nameRu: string;
  nameEn: string;
  dn: number | null;
  zoomId: string | null;
  exchangeName: string;
  bc: TOffice;
  floor: TFloor;
  roomNumber: string;
  oebsId: number | null;
  oebsLocation: string | null;
  bookin: number;
  type: TUuid;
  isVoice: boolean;
  vendor: string | null;
  visibleName: string;
  status: string;
  hatch1: TUuid | null;
  hatch2: TUuid | null;
  hatch3: TUuid | null;
  mountPad: TUuid | null;
  mountTv: TUuid | null;
  mountCodec: TUuid | null;
  tableModel: TUuid | null;
  chairModel: TUuid | null;
  control: TUuid | null;
  additionalSeats: number;
  seats: number;
  table: boolean;
  markerBoard: boolean;
  markerBoardCamera: boolean;
  countDisplay: number;
  vip: boolean;
  tableW: number;
  tableL: number;
  tableD: number;
  falseFloor: boolean;
  dstFromTvToFloor: number;
  dstFromTvToSeat: number;
  roomArea: number;
  padId: number | null;
  padStatus: number;
  padAutoDecline: boolean;
  commonNameCodec: string | null;
  commonNameTablet: string | null;
  fqdnCodec: string | null;
  fqdnTablet: string | null;
  links: TLink[];
  createdAt: string;
  modifiedAt: string;
  syncPrivateMeetings: boolean;
  syncMeetingsToExo: boolean;
  exoMailboxExists: boolean;
  publicDescription: string;
  techDescription: string;
};

/**
 * Взято со swagger ConfroomList
 */
export type TRoomListItemRaw = {
  id: TRoomId;
  dn: number | null;
  zoomId: string | null;
  exchangeName: string;
  bc: TOffice;
  floor: TFloor;
  roomNumber: string;
  oebsId: number | null;
  oebsLocation: string | null;
  bookin: number;
  type: TRoomType;
  isVoice: boolean;
  vendor: string | null;
  equipments: TEquipment[];
  visibleName: string;
  status: string;
  hatch1: TMountDevice | null;
  hatch2: TMountDevice | null;
  hatch3: TMountDevice | null;
  mountPad: TMountDevice | null;
  mountTv: TMountDevice | null;
  mountCodec: TMountDevice | null;
  tableModel: TMountDevice | null;
  chairModel: TMountDevice | null;
  control: TMountDevice | null;
  additionalSeats: number;
  seats: number;
  table: boolean;
  markerBoard: boolean;
  markerBoardCamera: boolean;
  countDisplay: number;
  vip: boolean;
  tableW: number;
  tableL: number;
  tableD: number;
  falseFloor: boolean;
  dstFromTvToFloor: number;
  dstFromTvToSeat: number;
  roomArea: number;
  padId: number | null;
  padStatus: number;
  padAutoDecline: boolean;
  commonNameCodec: string | null;
  commonNameTablet: string | null;
  fqdnCodec: string | null;
  fqdnTablet: string | null;
  links: TLink[];
  createdAt: string;
  modifiedAt: string;
  syncPrivateMeetings: boolean;
  syncMeetingsToExo: boolean;
  exoMailboxExists: boolean;
  publicDescription: string;
  techDescription: string;
  name: string; // Localized name based on lang parameter
};

export type TRoomListResponse = TPaginator<TRoomListItemRaw>;

/**
 * Содержит только данные для отображения в таблице
 */
export type TRoomListItem = {
  id: TRoomId;
  bc: string;
  floor: number;
  roomNumber: string;
  name: string;
};

export type TRoomList = TPaginator<TRoomListItem>;

export type TRoomListFilterApiModel = Partial<
  TNullable<{
    /** Enum запрашивается из ручки: api.roomApi.getRoomStatus */
    status: number;
    table: boolean;
    false_floor: boolean;
    is_voice: boolean;
    vip: boolean;
    marker_board: boolean;
    marker_board_camera: boolean;
    /** Запрашивается из ручки api.staffApi.getCountries  */
    country: number;
    /** Запрашивается из ручки api.staffApi.getCities */
    city: number;
    /** запрашивается из ручки: ??? (сейчас захардкожено) */
    vendor: string;
    /** запрашивается из ручки: api.staffApi.getOffices */
    bc: string;
    /** запрашивается из ручки: api.staffApi.getFloors */
    floor: number;
    /** запрашивается из ручки: api.roomApi.getRoomTypes */
    type: string;
    /** запрашивается из ручки: api.equipmentApi.getHatches */
    hatch_1: string;
    /** запрашивается из ручки: api.equipmentApi.getHatches */
    hatch_2: string;
    /** запрашивается из ручки: api.equipmentApi.getHatches */
    hatch_3: string;
    /** запрашивается из ручки: api.equipmentApi.getMountTv */
    mount_tv: string;
    /** запрашивается из ручки: api.equipmentApi.getMountCodecs */
    mount_codec: string;
    /** запрашивается из ручки: api.equipmentApi.getMountPads */
    mount_pad: string;
    /** запрашивается из ручки: api.equipmentApi.getTableModels */
    table_model: string;
    /** запрашивается из ручки: api.equipmentApi.getChairModels */
    chair_model: string;
    /** запрашивается из ручки: api.equipmentApi.getControls */
    control: string;
    room_area: number;
    room_area__gt: number;
    room_area__lt: number;
    seats: number;
    seats__gt: number;
    seats__lt: number;
    additional_seats: number;
    additional_seats__gt: number;
    additional_seats__lt: number;
    table_w: number;
    table_w__gt: number;
    table_w__lt: number;
    table_l: number;
    table_l__gt: number;
    table_l__lt: number;
    table_d: number;
    table_d__gt: number;
    table_d__lt: number;
    dst_tv_floor: number;
    dst_tv_floor__gt: number;
    dst_tv_floor__lt: number;
    dst_tv_seat: number;
    dst_tv_seat__gt: number;
    dst_tv_seat__lt: number;
    sync_private_meetings: boolean;
    sync_meetings_to_exo: boolean;
    ordering: string;
  }>
>;

export type TUpdateRoomData = Partial<{
  nameRu: string;
  nameEn: string;
  dn: number | null;
  zoomId: string | null;
  bc: number;
  floor: number;
  roomNumber: string;
  oebsLocation: string | null;
  bookin: number;
  type: string;
  isVoice: boolean;
  vendor: string[];
  status: number;
  hatch1: string | null;
  hatch2: string | null;
  hatch3: string | null;
  mountPad: string | null;
  mountTv: string | null;
  mountCodec: string | null;
  tableModel: string | null;
  chairModel: string | null;
  control: string | null;
  additionalSeats: number;
  seats: number;
  table: boolean;
  markerBoard: boolean;
  markerBoardCamera: boolean;
  countDisplay: number;
  vip: boolean;
  tableW: number;
  tableL: number;
  tableD: number;
  falseFloor: boolean;
  dstFromTvToFloor: number;
  dstFromTvToSeat: number;
  roomArea: number;
  padId: number | null;
  padAutoDecline: boolean;
  syncPrivateMeetings: boolean;
  syncMeetingsToExo: boolean;
  exoMailboxExists: boolean;
  publicDescription: string;
  techDescription: string;
}>;

export type TUpdateRoomArgs = {
  roomId: TRoomId;
  data: TUpdateRoomData;
};

export type TCreateRoomApiData = {
  nameRu: string;
  nameEn: string;
  bc: number;
  floor: number;
  roomNumber: string;
  bookin: number;
  type: string;
};

export type TCreateRoomArgs = {
  data: TCreateRoomApiData;
};

export enum SortingColumnKey {
  name = 'name',
  bc = 'bc__name',
  floor = 'floor__number',
}
