import type { TWallpaper } from 'entities/Wallpaper';
import type { TWallpaperFormData } from 'features/WallpaperForm';

export const toWallpaperFormData = (wallpaper: TWallpaper | null): Partial<TWallpaperFormData> => {
  return {
    title: wallpaper?.title ?? '',
    description: wallpaper?.description ?? null,
    image: wallpaper?.imageData ?? null,
    isWifiQrPresent: wallpaper?.isWifiQrPresent ?? false,
  };
};
