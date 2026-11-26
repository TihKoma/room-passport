import type { TWallpaperImage } from 'entities/Wallpaper';
import type { TSetTreeSelectionRequestBody } from 'entities/WallpaperLocationTree';

export type TWallpaperFormData = {
  title: string;
  description: string | null;
  image: TWallpaperImage | null;
  isWifiQrPresent: boolean;
  locationsTree: TSetTreeSelectionRequestBody['operations'];
};
