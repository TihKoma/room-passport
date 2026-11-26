import { type TWallpaper } from 'entities/Wallpaper';

export type TRoomCounterViewModel = {
  name: string;
  count: number;
};

export type TWallpaperListItemViewModel = Omit<TWallpaper, 'roomCounters'> & {
  roomCounters: TRoomCounterViewModel[];
};
