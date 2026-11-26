import { Pencil, TrashBin } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { type FC, useCallback, useEffect, useMemo, useState } from 'react';

import { UserRole } from 'entities/User/api/types';
import { type TWallpaper, useWallpaperStore, wallpaperModel } from 'entities/Wallpaper';
import { wallpaperLocationTreeModel } from 'entities/WallpaperLocationTree';
import { WallpaperDetails } from 'features/WallpaperDetails';
import { type TWallpaperFormData, WALLPAPER_FORM_ID, WallpaperForm } from 'features/WallpaperForm';
import { DrawerId } from 'shared/const/drawerId';
import { TEST_ID } from 'shared/const/testid';
import { notifySuccess } from 'shared/lib/notify';
import { useConfirmModal } from 'shared/ui';
import { Drawer } from 'shared/ui/components/Drawer';
import { AccessGuard } from 'widgets/AccessGuard';

import { useTranslation } from '../WallpaperDetailsDrawer.i18n';
import { toWallpaperFormData } from '../model/toWallpaperFormData';

type TWallpaperDetailsDrawerProps = {
  isOpen: boolean;
  wallpaperData: TWallpaper | null;
  onClose: () => void;
};

export const WallpaperDetailsDrawer: FC<TWallpaperDetailsDrawerProps> = ({ isOpen, wallpaperData, onClose }) => {
  const { t } = useTranslation();
  const [isEditMode, setIsEditMode] = useState(false);

  const { wallpaperDetails } = useWallpaperStore();

  const confirmModal = useConfirmModal();

  const onSubmit = async (data: TWallpaperFormData) => {
    if (wallpaperData) {
      await wallpaperModel.updateWallpaperItem({
        id: wallpaperData.id,
        data: {
          image: data.image?.id,
          description: data.description,
          title: data.title,
          isWifiQrPresent: data.isWifiQrPresent,
        },
      });

      if (data.locationsTree.length > 0) {
        await wallpaperLocationTreeModel.updateTreeSelection(wallpaperData.id, { operations: data.locationsTree });
        await wallpaperModel.fetchWallpaperList();
      }

      setIsEditMode(false);
      notifySuccess(t('updateSuccess'));
    }
  };

  const onDelete = useCallback(async () => {
    const isConfirmed = await confirmModal({
      title: t('deleteConfirmTitle'),
      message: t('deleteConfirmMessage'),
      confirmText: t('deleteButton'),
      cancelText: t('close'),
    });

    if (isConfirmed && wallpaperData?.id) {
      await wallpaperModel.removeWallpaper(wallpaperData.id);
      notifySuccess(t('deleteWallpaperSuccess'));
      onClose();

      wallpaperModel.resetWallpaperPositions();
      wallpaperModel.resetWallpaperActiveChanges();

      wallpaperModel.updatePriorities();
    }
  }, [confirmModal, t, wallpaperData?.id, onClose]);

  useEffect(() => {
    if (isOpen) {
      setIsEditMode(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (wallpaperData?.id) {
      wallpaperLocationTreeModel.fetchSelectedTreeNodes(wallpaperData.id);
    }
  }, [wallpaperData?.id]);

  const viewModeActions = useMemo(
    () => [
      <AccessGuard key={'edit-button'} requiredRoles={[UserRole.WallpaperReadWrite]}>
        <Button
          view={'action'}
          onClick={() => setIsEditMode(true)}
          size={'l'}
          qa={TEST_ID.wallpapersListPage.editButton}
        >
          <Icon data={Pencil} />
          {t('editButton')}
        </Button>
      </AccessGuard>,
    ],
    [setIsEditMode, t],
  );

  const editModeActions = useMemo(
    () => [
      !wallpaperData?.isDefault && (
        <Button
          view={'outlined'}
          onClick={onDelete}
          size={'l'}
          key={'delete-button'}
          qa={TEST_ID.wallpapersListPage.deleteButton}
        >
          <Icon data={TrashBin} />
        </Button>
      ),
      <Button
        view={'outlined'}
        onClick={() => setIsEditMode(false)}
        size={'l'}
        key={'cancel-button'}
        qa={TEST_ID.wallpapersListPage.editCancelButton}
      >
        {t('cancelButton')}
      </Button>,
      <Button
        view={'action'}
        type={'submit'}
        form={WALLPAPER_FORM_ID}
        size={'l'}
        key={'submit-button'}
        loading={wallpaperData?.id ? wallpaperDetails.submitMap.get(wallpaperData.id) : false}
        qa={TEST_ID.wallpapersListPage.editSubmitButton}
      >
        {t('submitButton')}
      </Button>,
    ],
    [onDelete, t, wallpaperData?.id, wallpaperData?.isDefault, wallpaperDetails.submitMap],
  );

  return (
    <Drawer
      id={DrawerId.WALLPAPER_DETAILS}
      visible={isOpen}
      onClose={onClose}
      title={isEditMode ? t('editTitle') : t('viewTitle')}
      actions={isEditMode ? editModeActions : viewModeActions}
      qa={TEST_ID.wallpapersListPage.wallpaperDetailsDrawer}
    >
      {isEditMode ? (
        <WallpaperForm
          onSubmit={onSubmit}
          isDefault={wallpaperData?.isDefault}
          defaultValues={toWallpaperFormData(wallpaperData)}
        />
      ) : (
        <WallpaperDetails wallpaper={wallpaperData} />
      )}
    </Drawer>
  );
};
