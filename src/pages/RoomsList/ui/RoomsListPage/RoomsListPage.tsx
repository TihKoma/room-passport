import {
  Table as GravityTable,
  Pagination,
  Skeleton,
  type TableColumnConfig,
  withTableSelection,
  withTableSorting,
} from '@gravity-ui/uikit';
import { type FC, useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import {
  SortingColumnKey,
  type TRoomListFilterViewModel,
  type TRoomListItem,
  currentRoomModel,
  initRoomList,
  sortRooms,
  storage,
  updateRoomsFilter,
  updateRoomsPagination,
  useRoomListStore,
} from 'entities/Room';
import { AddRoomButtonWrapper } from 'features/AddRoom';
import { EditRoomsModal } from 'features/EditRooms';
import { AddFilter, FiltersList, FiltersProvider } from 'features/Filters';
import { TableSelectActionsPopup } from 'features/TableSelectActions';
import { ENABLE_NEW_ROOM_PAGE } from 'shared/const/env';
import { paginationSizes } from 'shared/const/pagination';
import { getRoute, routes } from 'shared/const/routes';
import { TEST_ID } from 'shared/const/testid';
import NotFoundImage from 'shared/images/not_found_image.svg?react';
import { EmptyState } from 'shared/ui';

import { useTranslation } from '../../i18n';
import { filterConfig } from '../../model/filterConfig';
import { mapToTableData } from '../../model/mapToTableData';
import { DownloadRoomsButton } from '../DownloadRoomsButton';
import { Search } from '../Search';

import s from './RoomsListPage.module.scss';

const isTestLocation = globalThis.location.hostname.includes('test');

const roomUrl = isTestLocation ? 'https://test.rp.yandex-team.ru/room/' : 'https://rp.yandex-team.ru/room/';

const columnKeys = ['name', 'bc', 'floor', 'roomNumber'] as const;

const sortingColumnKeys = Object.keys(SortingColumnKey);

const skeletonData = Array.from({ length: 10 }).map((_, index) => {
  return Object.fromEntries(
    columnKeys.map((key) => {
      return [key, <Skeleton className={s.skeletonCell} key={index} />];
    }),
  );
}) as unknown as TRoomListItem[];

const onFilterChange = (filterValues: TRoomListFilterViewModel) => {
  updateRoomsFilter(filterValues);
};

const Table = withTableSelection(withTableSorting<TRoomListItem>(GravityTable));

export const RoomsListPage: FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const { data, isLoading, pagination, sorting, filter } = useRoomListStore();

  const columns = useMemo(() => {
    const columnsArray: TableColumnConfig<TRoomListItem>[] = columnKeys.map((key) => {
      return { id: key, name: t(key), className: s.column, meta: { sort: sortingColumnKeys.includes(key) } };
    });

    columnsArray.push({ id: 'roomInfo', name: '', align: 'end', className: s.column });

    return columnsArray;
  }, [t]);

  const tableData = useMemo(() => {
    return mapToTableData(data?.result ?? []);
  }, [data?.result]);

  const onTableRowClick = useCallback(
    (room: TRoomListItem) => {
      if (ENABLE_NEW_ROOM_PAGE === 'true') {
        void currentRoomModel.prefetchRoom(room.id);
        navigate(getRoute(routes.room, { roomId: room.id }));
      } else {
        window.open(roomUrl + room.id, '_blank');
      }
    },
    [navigate],
  );

  const onSelectedRowsPopupClose = useCallback(() => {
    setSelectedRows([]);
  }, [setSelectedRows]);

  const onSelectedRowsEditClick = useCallback(() => {
    setIsEditModalOpen(true);
  }, []);

  const onEditModalClose = useCallback(() => {
    setIsEditModalOpen(false);
    setSelectedRows([]);
  }, []);

  useEffect(() => {
    void initRoomList();
  }, []);

  return (
    <div className={s.root}>
      <FiltersProvider initialValues={filter} filterConfig={filterConfig} onChange={onFilterChange}>
        <div className={s.actionsContainer}>
          <div className={s.filtersContainer}>
            <Search />
            <AddFilter />
          </div>
          <div className={s.actionsContainer}>
            <DownloadRoomsButton />
            <AddRoomButtonWrapper />
          </div>
        </div>
        <FiltersList />
      </FiltersProvider>

      {isLoading || tableData.length > 0 ? (
        <>
          <Table
            className={s.table}
            columns={columns}
            data={isLoading ? skeletonData : tableData}
            getRowDescriptor={(row) => ({ id: row?.id?.toString() })}
            width={'max'}
            onRowClick={isLoading ? undefined : onTableRowClick}
            qa={isLoading ? TEST_ID.roomsListPage.tableRootLoading : TEST_ID.roomsListPage.tableRoot}
            sortState={sorting ?? undefined}
            onSortStateChange={sortRooms}
            selectedIds={selectedRows}
            onSelectionChange={setSelectedRows}
          />
          <Pagination
            page={pagination.page}
            pageSize={storage.data.pagination.pageSize}
            total={data?.total ?? 0}
            pageSizeOptions={paginationSizes}
            showInput
            onUpdate={updateRoomsPagination}
          />
        </>
      ) : (
        <EmptyState title={t('noRoomsFound')} description={t('noRoomsFoundDescription')} image={<NotFoundImage />} />
      )}
      <TableSelectActionsPopup
        selectedCount={selectedRows.length}
        onEdit={onSelectedRowsEditClick}
        open={selectedRows.length > 0}
        onClose={onSelectedRowsPopupClose}
      />
      {isEditModalOpen ? <EditRoomsModal onClose={onEditModalClose} selectedRoomIds={selectedRows} /> : null}
    </div>
  );
};
