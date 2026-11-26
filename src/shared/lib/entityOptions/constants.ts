import { OptionsEntity, type TListEntityMapping } from './types';

export const OPTIONS_FOR_ENTITIES_MAPPING: Record<OptionsEntity, string> = {
  [OptionsEntity.COUNTRIES]: 'staff_data/countries/',
  [OptionsEntity.CITIES]: 'staff_data/cities/',
  [OptionsEntity.FLOORS]: 'staff_data/floors/',
  [OptionsEntity.OFFICES]: 'staff_data/offices/',
  [OptionsEntity.ROOM_TYPES]: 'confroom/types/',
  [OptionsEntity.HATCHES]: 'equipment/hatchs/',
  [OptionsEntity.MOUNT_PADS]: 'equipment/mount_pads/',
  [OptionsEntity.MOUNT_CODECS]: 'equipment/mount_codecs/',
  [OptionsEntity.MOUNT_TV]: 'equipment/mount_tv/',
  [OptionsEntity.VCS_CONTROLS]: 'equipment/controls/',
  [OptionsEntity.VENDORS]: 'confroom/vendors/',
  [OptionsEntity.STATUS]: 'confroom/status/',
  [OptionsEntity.TABLE_MODELS]: 'equipment/table_models/',
  [OptionsEntity.CHAIR_MODELS]: 'equipment/chair_models/',

  [OptionsEntity.LOCATIONS_COUNTRIES]: 'wallpaper/locations/countries/?vendor=cisco',
  [OptionsEntity.LOCATIONS_CITIES]: 'wallpaper/locations/cities/?vendor=cisco',
  [OptionsEntity.LOCATIONS_OFFICES]: 'wallpaper/locations/offices/?vendor=cisco',
  [OptionsEntity.LOCATIONS_FLOORS]: 'wallpaper/locations/floors/?vendor=cisco',
};

export const ENTITY_OPTIONS_TRANSFORMERS: Partial<{
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [KEY in OptionsEntity]: (data: any) => TListEntityMapping[KEY][];
}> = {
  [OptionsEntity.VENDORS]: (data: { name: string; value: string }[]) => {
    return data.map((item) => ({
      id: item.value,
      name: item.name,
    }));
  },
  [OptionsEntity.STATUS]: (data: [number, string][]) => {
    return data.map(([id, name]) => ({
      id: id.toString(),
      name,
    }));
  },
};
