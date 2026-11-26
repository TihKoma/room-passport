import { useCallback } from 'react';

import { useWallpaperStore, wallpaperModel } from 'entities/Wallpaper';
import { notifySuccess } from 'shared/lib/notify';
import { type TWallpaperId } from 'shared/types';
import { useConfirmModal } from 'shared/ui';

import { getSortedWallpapers } from './getSortedWallpapers';
import { useTranslation } from './i18n';

export const useWallpaperConfirmInfoModal = () => {
  const { t } = useTranslation();
  const { wallpapersList, wallpaperPositions, wallpaperActiveChanges } = useWallpaperStore();
  const confirmModal = useConfirmModal();

  return useCallback(async () => {
    const parts: string[] = [];

    if (wallpaperPositions) {
      const sortedWallpapers = getSortedWallpapers(wallpapersList, wallpaperPositions);
      const listItems = sortedWallpapers.map((wallpaper, index) => `${index + 1}. ${wallpaper.title}`).join('\n');

      parts.push(`${t('saveChangesMessage')}\n\n${listItems}`);
    }

    if (wallpaperActiveChanges) {
      const activeLines = wallpapersList
        ?.filter((wallpaper) => wallpaper.id in wallpaperActiveChanges)
        .map((wallpaper) => {
          const newActive = wallpaperActiveChanges[wallpaper.id];

          return `• ${wallpaper.title} — ${newActive ? t('activeOn') : t('activeOff')}`;
        })
        .join('\n');

      parts.push(`${t('saveChangesActiveMessage')}\n\n${activeLines}`);
    }

    const message = parts.join('\n\n');

    const isConfirmed = await confirmModal({
      title: t('saveChangesTitle'),
      message,
      confirmText: t('save'),
      cancelText: t('cancel'),
      contentPreWrap: true,
    });

    if (!isConfirmed) {
      return;
    }

    if (wallpaperPositions) {
      await wallpaperModel.updatePriorities();
    }

    if (wallpaperActiveChanges) {
      await Promise.all(
        Object.entries(wallpaperActiveChanges).map(([id, isActive]) =>
          wallpaperModel.updateWallpaperItem({
            id: id as TWallpaperId,
            data: { isActive },
          }),
        ),
      );
      wallpaperModel.resetWallpaperActiveChanges();
    }

    notifySuccess(t('successMessage'));
  }, [confirmModal, t, wallpapersList, wallpaperPositions, wallpaperActiveChanges]);
};
