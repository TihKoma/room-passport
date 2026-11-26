import { $api } from 'shared/api';

import { getUrl } from '../api/requests';
import type { TWallpaperImage } from '../api/types';

export const getWallpaperImageDisplaySource = (
  image: Pick<TWallpaperImage, 'id' | 'imageFile'>,
  isWifiQrPresent: boolean,
): string => (isWifiQrPresent ? $api.getUri({ url: getUrl(`images/${image.id}/preview`) }) : image.imageFile);
