import { Picture, Plus } from '@gravity-ui/icons';
import { Button, Icon, Text } from '@gravity-ui/uikit';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';

import { galleryModel, lastWallpaperDistributionModel, useWallpaperStore, wallpaperModel } from 'entities/Wallpaper';
import { wallpaperLocationTreeModel } from 'entities/WallpaperLocationTree';
import { LastWallpaperDistribution } from 'features/LastWallpaperDistribution';
import { WallpapersList } from 'features/WallpapersList';
import { routes } from 'shared/const/routes';
import { TEST_ID } from 'shared/const/testid';
import { OptionsEntity } from 'shared/lib/entityOptions/types';
import { type TWallpaperId } from 'shared/types';
import { PageLayout } from 'shared/ui';
import { CreateWallpaperDrawer } from 'widgets/CreateWallpaperDrawer';
import { WallpaperDetailsDrawer } from 'widgets/WallpaperDetailsDrawer';

import { useTranslation } from '../../lib';
import { useWallpaperConfirmInfoModal } from '../../lib/useWallpaperConfirmInfoModal';
import { RoomCountersSelect } from '../RoomCountersSelect';

import s from './WallpaperPage.module.scss';

export const WallpapersPage = () => {
  const { t } = useTranslation();
  const { wallpapersList, wallpaperPositions, wallpaperActiveChanges } = useWallpaperStore();
  const showWallpaperConfirmInfoModal = useWallpaperConfirmInfoModal();

  const [isCreateWallpaperDrawerOpen, setIsCreateWallpaperDrawerOpen] = useState(false);
  const [selectedWallpaperId, setSelectedWallpaperId] = useState<TWallpaperId | null>(null);
  const [roomCountersEntity, setRoomCountersEntity] = useState<OptionsEntity>(OptionsEntity.LOCATIONS_OFFICES);

  const selectedWallpaper = useMemo(() => {
    return wallpapersList?.find((wallpaper) => wallpaper.id === selectedWallpaperId);
  }, [selectedWallpaperId, wallpapersList]);

  const isWallpaperPositionsUpdated = useMemo(() => {
    if (!wallpaperPositions || !wallpapersList) {
      return false;
    }

    const indexById = Object.fromEntries(wallpapersList.map(({ id }, index) => [id, index]));

    return wallpaperPositions.some((id, index) => indexById[id] !== index);
  }, [wallpaperPositions, wallpapersList]);

  const hasWallpaperActiveChanges = useMemo(
    () => wallpaperActiveChanges != null && Object.keys(wallpaperActiveChanges).length > 0,
    [wallpaperActiveChanges],
  );

  const hasPendingChanges = isWallpaperPositionsUpdated || hasWallpaperActiveChanges;

  const handleSave = useCallback(async () => {
    await showWallpaperConfirmInfoModal();
  }, [showWallpaperConfirmInfoModal]);

  const handleCancel = useCallback(() => {
    wallpaperModel.resetWallpaperPositions();
    wallpaperModel.resetWallpaperActiveChanges();
  }, []);

  const onWallpaperClose = useCallback(() => {
    setSelectedWallpaperId(null);
    wallpaperLocationTreeModel.resetSelectedTreeNodes();
  }, []);

  const onCreateWallpaperClose = useCallback(() => {
    setIsCreateWallpaperDrawerOpen(false);
    wallpaperLocationTreeModel.resetSelectedTreeNodes();
  }, []);

  useEffect(() => {
    void wallpaperModel.init();
    void lastWallpaperDistributionModel.fetchLastWallpaperDistribution();
  }, []);

  const actions = useMemo(() => {
    if (hasPendingChanges) {
      return (
        <div className={s.actions}>
          <Button view={'normal'} size={'l'} onClick={handleCancel} qa={TEST_ID.wallpapersListPage.cancelButton}>
            {t('cancel')}
          </Button>
          <Button view={'action'} size={'l'} onClick={handleSave} qa={TEST_ID.wallpapersListPage.saveButton}>
            {t('save')}
          </Button>
        </div>
      );
    }

    return (
      <>
        <Button
          className={s.galleryButton}
          view={'normal'}
          size={'l'}
          component={Link}
          to={routes.gallery}
          onMouseEnter={galleryModel.init}
          qa={TEST_ID.wallpapersListPage.galleryButton}
        >
          <Icon data={Picture} />
          {t('gallery')}
        </Button>
        <Button
          view={'action'}
          size={'l'}
          onClick={() => setIsCreateWallpaperDrawerOpen(true)}
          qa={TEST_ID.wallpapersListPage.addWallpaperButton}
        >
          <Icon data={Plus} />
          {t('addWallpaper')}
        </Button>
      </>
    );
  }, [hasPendingChanges, t, handleCancel, handleSave]);

  return (
    <PageLayout
      title={
        <div className={s.titleContainer}>
          <Text variant={'header-1'}>{t('wallpapers')}</Text>
          <LastWallpaperDistribution />
          <RoomCountersSelect value={roomCountersEntity} onChange={setRoomCountersEntity} />
        </div>
      }
      actions={actions}
    >
      <WallpapersList roomCountersEntity={roomCountersEntity} onWallpaperClick={setSelectedWallpaperId} />
      <CreateWallpaperDrawer isOpen={isCreateWallpaperDrawerOpen} onClose={onCreateWallpaperClose} />
      <WallpaperDetailsDrawer
        wallpaperData={selectedWallpaper ?? null}
        isOpen={Boolean(selectedWallpaper)}
        onClose={onWallpaperClose}
      />
    </PageLayout>
  );
};
