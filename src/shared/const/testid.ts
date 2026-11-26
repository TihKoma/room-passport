import { generateTestIds } from '@yandex-infradev/shared/generateTestIds';

export const TEST_ID = generateTestIds({
  ids: {
    roomsListPage: {
      tableRoot: true,
      tableRootLoading: true,
      addRoomButton: true,
      searchInput: true,
      filter: {
        addButton: true,
        input: (key: string) => `input-${key}`,
        select: (key: string) => `select-${key}`,
        range: (key: string) => `range-${key}`,
        boolean: (key: string) => `boolean-${key}`,
      },
    },
    wallpapersListPage: {
      root: true,
      card: true,
      addWallpaperButton: true,
      galleryButton: true,
      saveButton: true,
      cancelButton: true,
      deleteButton: true,
      createWallpaperDrawer: true,
      wallpaperDetailsDrawer: true,
      editButton: true,
      editSubmitButton: true,
      editCancelButton: true,
      wallpaperForm: true,
      wallpaperSwitch: true,
      roomCountersEntitySelect: true,
    },
    galleryPage: {
      root: true,
      addImageButton: true,
      galleryImage: true,
    },
    addRoomForm: {
      root: true,
    },
    roomInfo: {
      modal: true,
      button: true,
    },
    common: {
      avatar: true,
      userFooterItem: true,
      notificationsFooterItem: true,
    },
    components: {
      Modal: {
        closeButton: true,
      },
      FormDialog: {
        submitButton: true,
        cancelButton: true,
      },
      ConfirmModal: {
        confirmButton: true,
        cancelButton: true,
      },
      FormField: {
        field: (key: string) => `field-${key}`,
      },
      TableSelectActions: {
        editButton: true,
      },
      WallpaperImage: {
        image: true,
      },
      ImagePreview: {
        root: true,
      },
      ImageSelect: {
        root: true,
      },
    },
  },
  allowedHosts: [
    'localhost',
    '127.0.0.1',
    'room-passport-v2.local.yandex-team.ru',
    'test.beta.room-passport.in.yandex-team.ru',
  ],
});
