import type { TTreeNodeType } from 'entities/WallpaperLocationTree';
import type { TPaginator, TWallpaperId, TWallpaperImageId } from 'shared/types';

export type TWallpaperImage = {
  id: TWallpaperImageId;
  imageFile: string;
  createdAt: string;
};

export type TGetWallpapersImagesListArgs = {
  page?: number;
  limit?: number;
};

export type TGetWallpapersImagesListResponse = TPaginator<TWallpaperImage>;

export type TCreateWallpaperImageArgs = {
  imageFile: File;
};

export type TDeleteWallpaperImageArgs = {
  id: TWallpaperImageId;
};

export type TRoomCounter = { nodeId: number; nodeKind: TTreeNodeType; coveredRoomsCount: number };

export type TWallpaper = {
  id: TWallpaperId;
  title: string;
  description: string | null;
  image: TWallpaperImageId;
  imageData: TWallpaperImage;
  isDefault: boolean;
  position: number;
  createdAt: string;
  isActive: boolean;
  /** Показывать на обоях QR Wi‑Fi и пароль (превью с бэкенда). */
  isWifiQrPresent?: boolean;
  roomCounters: TRoomCounter[];
  roomsTotalCount: number;
};

export type TWallpaperListResponse = TPaginator<TWallpaper>;

export type TGetWallpaperArgs = {
  id: TWallpaperId;
};

export type TCreateWallpaperData = Pick<TWallpaper, 'image' | 'description' | 'title' | 'isWifiQrPresent'>;

export type TCreateWallpaperArgs = {
  data: TCreateWallpaperData;
};

export type TUpdateWallpaperData = Partial<
  Pick<TWallpaper, 'image' | 'description' | 'title' | 'isActive' | 'isWifiQrPresent'>
>;

export type TUpdateWallpaperArgs = {
  id: TWallpaperId;
  data: TUpdateWallpaperData;
};

export type TDeleteWallpaperArgs = {
  id: TWallpaperId;
};

export type TWallpaperPriorityUpdate = {
  id: TWallpaperId;
  position: number;
};

export type TUpdateWallpaperPrioritiesArgs = {
  priorities: TWallpaperPriorityUpdate[];
};

export type TWallpaperLastDistribution = {
  lastRunAt: string | null;
  nextRunAt: string | null;
};
