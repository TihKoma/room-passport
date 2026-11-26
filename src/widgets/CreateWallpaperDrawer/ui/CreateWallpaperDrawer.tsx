import { Button } from '@gravity-ui/uikit';
import { type FC, useMemo } from 'react';

import { useWallpaperStore, wallpaperModel } from 'entities/Wallpaper';
import { wallpaperLocationTreeModel } from 'entities/WallpaperLocationTree';
import { type TWallpaperFormData, WALLPAPER_FORM_ID, WallpaperForm } from 'features/WallpaperForm';
import { DrawerId } from 'shared/const/drawerId';
import { TEST_ID } from 'shared/const/testid';
import { notifySuccess } from 'shared/lib/notify';
import { Drawer } from 'shared/ui/components/Drawer';

import { useTranslation } from '../CreateWallpaperDrawer.i18n';

type TCreateWallpaperDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const CreateWallpaperDrawer: FC<TCreateWallpaperDrawerProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();

  const { isLoading } = useWallpaperStore();

  const onSubmit = async (data: TWallpaperFormData) => {
    if (data.image) {
      const wallpaper = await wallpaperModel.createWallpaperItem({
        data: {
          image: data.image.id,
          description: data.description,
          title: data.title,
          isWifiQrPresent: data.isWifiQrPresent,
        },
      });

      if (data.locationsTree.length > 0) {
        await wallpaperLocationTreeModel.updateTreeSelection(wallpaper.id, { operations: data.locationsTree });
        await wallpaperModel.fetchWallpaperList();
      }

      onClose();
      notifySuccess(t('createSuccess'));
    }
  };

  const actions = useMemo(
    () => [
      <Button view={'flat'} onClick={onClose} size={'l'} key={'cancel-button'}>
        {t('cancelButton')}
      </Button>,
      <Button
        view={'action'}
        type={'submit'}
        form={WALLPAPER_FORM_ID}
        size={'l'}
        key={'submit-button'}
        loading={isLoading}
      >
        {t('submitButton')}
      </Button>,
    ],
    [onClose, t, isLoading],
  );

  return (
    <Drawer
      id={DrawerId.WALLPAPER_CREATE}
      visible={isOpen}
      onClose={onClose}
      title={t('createTitle')}
      actions={actions}
      qa={TEST_ID.wallpapersListPage.createWallpaperDrawer}
    >
      <WallpaperForm onSubmit={onSubmit} />
    </Drawer>
  );
};
