import { OptionsEntity } from 'shared/lib/entityOptions/types';

import { type TFormDescriptor } from '../types';

export const EDIT_ROOMS_FORM_DESCRIPTOR = {
  status: {
    type: 'selectEntities',
    entity: OptionsEntity.STATUS,
    convertToNumber: true,
  },
  vendor: {
    type: 'selectEntities',
    entity: OptionsEntity.VENDORS,
    multiple: true,
  },
  control: {
    type: 'selectEntities',
    entity: OptionsEntity.VCS_CONTROLS,
  },
  hatch1: {
    type: 'selectEntities',
    entity: OptionsEntity.HATCHES,
  },
  hatch2: {
    type: 'selectEntities',
    entity: OptionsEntity.HATCHES,
  },
  hatch3: {
    type: 'selectEntities',
    entity: OptionsEntity.HATCHES,
  },
  mountPad: {
    type: 'selectEntities',
    entity: OptionsEntity.MOUNT_PADS,
  },
  mountTv: {
    type: 'selectEntities',
    entity: OptionsEntity.MOUNT_TV,
  },
  tableModel: {
    type: 'selectEntities',
    entity: OptionsEntity.TABLE_MODELS,
  },
  chairModel: {
    type: 'selectEntities',
    entity: OptionsEntity.CHAIR_MODELS,
  },
  mountCodec: {
    type: 'selectEntities',
    entity: OptionsEntity.MOUNT_CODECS,
  },
  isVoice: {
    type: 'boolean',
  },
  seats: {
    type: 'number',
  },
  additionalSeats: {
    type: 'number',
  },
  table: {
    type: 'boolean',
  },
  tableW: {
    type: 'number',
  },
  tableL: {
    type: 'number',
  },
  tableD: {
    type: 'number',
  },
  markerBoard: {
    type: 'boolean',
  },
  markerBoardCamera: {
    type: 'boolean',
  },
  countDisplay: {
    type: 'number',
  },
  vip: {
    type: 'boolean',
  },
  falseFloor: {
    type: 'boolean',
  },
  dstFromTvToSeat: {
    type: 'number',
  },
  dstFromTvToFloor: {
    type: 'number',
  },
  roomArea: {
    type: 'number',
  },
} as const satisfies TFormDescriptor;
