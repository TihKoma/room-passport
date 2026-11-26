import { type TableSortState } from '@gravity-ui/uikit';
import { createGetAbortSignal } from '@yandex-infradev/shared/api';
import { AxiosError } from 'axios';

import { type TAddRoomFormData } from 'features/AddRoom/model/types';
import { type TEditRoomsFormData } from 'features/EditRooms/model/types';
import { defaultPaginationArgs } from 'shared/const/pagination';
import { handleError } from 'shared/lib/handleError';
import { notifyError } from 'shared/lib/notify';
import { createStore } from 'shared/lib/zustand';
import { type TRoomId } from 'shared/types';

import {
  type TCreateRoomApiData,
  type TRoomList,
  type TUpdateRoomData,
  createRoom as createRoomApi,
  getRoomList,
  updateRoom as updateRoomApi,
} from '../../api';
import { t } from '../../lib';
import { mapFiltersToApiModel } from '../mappers/mapFiltersToApiModel';
import { storage } from '../storage';
import { type TRoomListFilterViewModel } from '../types';

type TRoomListState = {
  data: TRoomList | null;
  isLoading: boolean;
  filter: TRoomListFilterViewModel | null;
  search: string | null;
  pagination: {
    page: number;
  };
  draftFormData: TAddRoomFormData | null;
  editRoomsDraftFormData: TEditRoomsFormData | null;
  sorting: TableSortState | null;
};

const initialState: TRoomListState = {
  data: null,
  isLoading: true,
  filter: null,
  search: null,
  pagination: {
    page: defaultPaginationArgs.page,
  },
  draftFormData: null,
  editRoomsDraftFormData: null,
  sorting: null,
};

export const useRoomListStore = createStore(initialState, (setState, getState) => {
  const { getAbortSignal } = createGetAbortSignal();

  const initRoomList = async () => {
    const state = getState();

    if (!state.isLoading && state.data === null) {
      await fetchRoomList();
    }
  };

  const fetchRoomList = async () => {
    setState({ isLoading: true });
    const state = getState();

    try {
      const result = await getRoomList({
        page: state.pagination.page ?? defaultPaginationArgs.page,
        pageSize: storage.data.pagination.pageSize,
        signal: getAbortSignal(`getRoomList`),
        filter: mapFiltersToApiModel(state.filter ?? {}),
        sorting: state.sorting,
        search: state.search ?? undefined,
      });

      setState({
        data: result.data,
        isLoading: false,
      });
    } catch (error) {
      if (error instanceof AxiosError && error.status === 404) {
        setState({ data: [] as unknown as TRoomList });
      } else {
        handleError({ error, message: t('getRoomListError'), block: 'entities.Room.useRoomListStore.fetchRoomList' });
      }

      setState({ isLoading: false });
    }
  };

  const createRoom = async (data: TAddRoomFormData) => {
    try {
      const apiData: TCreateRoomApiData = {
        nameRu: data.nameRu,
        nameEn: data.nameEn,
        bc: Number(data.office[0]),
        floor: Number(data.floor[0]),
        roomNumber: String(data.roomNumber),
        bookin: Number(data.booking[0]),
        type: data.type[0],
      };

      await createRoomApi({ data: apiData });
      await fetchRoomList();
    } catch (error) {
      handleError({ error, message: t('createRoomError'), block: 'entities.Room.useRoomListStore.createRoom' });
      throw error;
    }
  };

  const saveDraftFormData = (data: TAddRoomFormData) => {
    setState({ draftFormData: data });
  };

  const clearDraftFormData = () => {
    setState({ draftFormData: null });
  };

  const saveEditRoomsDraftFormData = (data: TEditRoomsFormData) => {
    setState({ editRoomsDraftFormData: data });
  };

  const clearEditRoomsDraftFormData = () => {
    setState({ editRoomsDraftFormData: null });
  };

  const updateSelectedRooms = async (roomIds: TRoomId[], data: TUpdateRoomData) => {
    const errors: Error[] = [];

    for (const roomId of roomIds) {
      try {
        await updateRoomApi({ roomId, data });
      } catch (error) {
        errors.push(error as Error);
        handleError({
          error,
          message: t('updateRoomError'),
          block: `entities.Room.useRoomListStore.updateSelectedRooms`,
          silent: true,
        });
      }
    }

    if (errors.length > 0) {
      notifyError(t('updateRoomError'));
    }

    if (errors.length === 0) {
      await fetchRoomList();
    } else if (errors.length < roomIds.length) {
      await fetchRoomList();
      throw new Error('Some rooms failed to update');
    } else {
      throw new Error('All rooms failed to update');
    }
  };

  const updateRoomsFilter = async (newFilterValues: TRoomListFilterViewModel) => {
    setState({ filter: newFilterValues });
    await fetchRoomList();
  };

  const searchRooms = async (search: string) => {
    setState({ search });
    await fetchRoomList();
  };

  const updateRoomsPagination = async (page: number, pageSize: number) => {
    if (pageSize) {
      storage.save({
        pagination: {
          pageSize: pageSize ?? defaultPaginationArgs.pageSize,
        },
      });
    }

    setState({ pagination: { page } });
    await fetchRoomList();
  };

  const sortRooms = async (sortState: TableSortState) => {
    setState({ sorting: sortState });
    await fetchRoomList();
  };

  return {
    initRoomList,
    createRoom,
    saveDraftFormData,
    clearDraftFormData,
    saveEditRoomsDraftFormData,
    clearEditRoomsDraftFormData,
    updateSelectedRooms,
    updateRoomsFilter,
    searchRooms,
    updateRoomsPagination,
    sortRooms,
  };
});

export const {
  initRoomList,
  createRoom,
  saveDraftFormData,
  clearDraftFormData,
  saveEditRoomsDraftFormData,
  clearEditRoomsDraftFormData,
  updateSelectedRooms,
  updateRoomsFilter,
  searchRooms,
  updateRoomsPagination,
  sortRooms,
} = useRoomListStore.getState();
