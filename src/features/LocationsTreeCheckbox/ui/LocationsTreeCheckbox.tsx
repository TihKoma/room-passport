import { TrashBin } from '@gravity-ui/icons';
import { Icon, Label, Tooltip } from '@gravity-ui/uikit';
import { type FC, useCallback, useEffect, useMemo, useState } from 'react';

import { getRoomList } from 'entities/Room';
import {
  LOCATION_TREE_ROOM_LIST_PAGE_SIZE,
  type TTreeNodeType,
  useWallpaperLocationTreeStore,
  useWallpaperLocationTreeStructure,
} from 'entities/WallpaperLocationTree';
import { type TSetTreeSelectionRequestBody } from 'entities/WallpaperLocationTree/api/types';
import { LocationsTreeAddCityButton } from 'features/LocationsTreeAddCityButton';
import {
  LOCATIONS_TREE_SORT,
  LocationsTreeSortButton,
  type TLocationsTreeSort,
} from 'features/LocationsTreeSortButton';
import { filterMap } from 'shared/lib/array';
import { TreeCheckbox } from 'shared/ui';
import type {
  TCheckboxState,
  TOnNodeCheck,
  TOnNodeExpanded,
  TRootNodeAction,
  TTreeNode,
  TTreeNodesCheckboxState,
} from 'shared/ui';

import { useTranslation } from '../LocationsTreeCheckbox.i18n';
import { buildNodeMap, buildNodesCheckboxState, getNodeKey, getStateFromOperations, sortCities } from '../lib/utils';

import s from './LocationsTreeCheckbox.module.scss';

const selectionStateToCheckboxState: Record<'all' | 'none' | 'partial', TCheckboxState> = {
  all: 'checked',
  none: 'unchecked',
  partial: 'indeterminate',
};

type TLocationsTreeCheckboxProps = {
  value?: TSetTreeSelectionRequestBody['operations'];
  onChange?: (value: TSetTreeSelectionRequestBody['operations']) => void;
  readonly?: boolean;
};

export const LocationsTreeCheckbox: FC<TLocationsTreeCheckboxProps> = ({ value, onChange, readonly }) => {
  const { t } = useTranslation();
  const defaultSelectedNodes = useWallpaperLocationTreeStore((state) => state.selectedNodes);
  const [sort, setSort] = useState<TLocationsTreeSort>(LOCATIONS_TREE_SORT.ROOMS_DESC);

  const defaultSelectedCityIds = useMemo(() => {
    return filterMap(
      defaultSelectedNodes ?? [],
      (treeNode) => treeNode.nodeKind === 'city',
      (treeNode) => treeNode.nodeId,
    );
  }, [defaultSelectedNodes]);
  const [selectedCityIds, setSelectedCityIds] = useState<number[]>([]);
  const { tree, insertRooms, isLoading, uploadedRooms } = useWallpaperLocationTreeStructure(
    selectedCityIds,
    defaultSelectedNodes,
  );

  const sortedTree = useMemo(() => sortCities(tree, sort), [tree, sort]);

  /** Мапка узлов дерева для поиска узла по id и type. */
  const nodeMap = useMemo(() => buildNodeMap(tree), [tree]);

  /** Изначальное состояние чекбоксов (defaultSelectedNodes). */
  const initialState = useMemo((): Record<string, TCheckboxState> => {
    const state: Record<string, TCheckboxState> = {};

    if (defaultSelectedNodes?.length) {
      defaultSelectedNodes.forEach((treeNode) => {
        state[getNodeKey(treeNode.nodeId, treeNode.nodeKind)] = selectionStateToCheckboxState[treeNode.selectionState];
      });
    }

    return state;
  }, [defaultSelectedNodes]);

  /** Состояние чекбоксов: бэкенд + состояние из операций (порядок операций — последняя побеждает). */
  const nodesCheckboxState = useMemo((): TTreeNodesCheckboxState => {
    const userOperations = value ?? [];
    const stateFromOperations = getStateFromOperations(nodeMap, userOperations);
    const defaultState: Record<string, TCheckboxState> = {
      ...initialState,
      ...stateFromOperations,
    };

    return buildNodesCheckboxState(tree, defaultState);
  }, [tree, nodeMap, value, initialState]);

  /** Айдишники городов, которые нельзя удалить из LocationsTreeAddCityButton. */
  const disabledCityIds = useMemo(() => {
    return filterMap(
      sortedTree,
      (treeNode) =>
        treeNode.type === 'city' && nodesCheckboxState[getNodeKey(treeNode.id, treeNode.type)] !== 'unchecked',
      (treeNode) => treeNode.id,
    );
  }, [sortedTree, nodesCheckboxState]);

  /** В onChange и на бэк уходят только операции пользователя (клик по узлу). */
  const onNodeCheck = useCallback<TOnNodeCheck>(
    (nodeId: number, nodeType: string, checked: boolean) => {
      const clickedOperation = {
        nodeKind: nodeType as TTreeNodeType,
        nodeId,
        isSelected: checked,
      };

      onChange?.([...(value ?? []), clickedOperation]);
    },
    [onChange, value],
  );

  /** По раскрытию этажа подгружает список комнат и вставляет их в дерево. */
  const onNodeExpanded = useCallback<TOnNodeExpanded>(
    async (nodeId: number, nodeType: string) => {
      if (!nodeId || nodeType !== 'floor') {
        return;
      }

      if (uploadedRooms[nodeId]) {
        return;
      }

      const response = await getRoomList({
        filter: { floor: nodeId, vendor: 'cisco' },
        pageSize: LOCATION_TREE_ROOM_LIST_PAGE_SIZE,
      });

      const rooms = response.data.result.map((roomItem) => ({
        id: roomItem.id,
        type: 'room',
        name: roomItem.name,
        children: null,
      }));

      insertRooms(nodeId, rooms);
    },
    [insertRooms, uploadedRooms],
  );

  const onDeleteCityNode = useCallback<TRootNodeAction['onClick']>(
    (nodeId) => {
      setSelectedCityIds((previousSelectedCityIds) => previousSelectedCityIds.filter((cityId) => cityId !== nodeId));
    },
    [setSelectedCityIds],
  );

  const rootNodeEndAdornment = useCallback(
    (node: TTreeNode) => {
      const selected = node.selectedCount;
      const total = node.totalCount;

      if (selected === undefined || total === undefined) return null;

      const tooltipContent = t('selectedRoomsTooltip', { selected, total });

      return (
        <Tooltip content={tooltipContent} placement={'top'} openDelay={0}>
          <span>
            <Label size={'xs'}>{`${selected} / ${total}`}</Label>
          </span>
        </Tooltip>
      );
    },
    [t],
  );

  useEffect(() => {
    if (defaultSelectedCityIds) {
      setSelectedCityIds(defaultSelectedCityIds);
    }
  }, [defaultSelectedCityIds]);

  return (
    <div className={s.root}>
      <div className={s.buttons}>
        <LocationsTreeSortButton value={sort} onSelect={setSort} />
        <LocationsTreeAddCityButton
          disabled={readonly}
          value={selectedCityIds}
          disabledCityIds={disabledCityIds}
          onChange={setSelectedCityIds}
        />
      </div>
      <TreeCheckbox
        nodes={sortedTree}
        nodesCheckboxState={nodesCheckboxState}
        onNodeExpanded={onNodeExpanded}
        onNodeCheck={onNodeCheck}
        readonly={readonly}
        loading={isLoading}
        rootNodeEndAdornment={rootNodeEndAdornment}
        rootNodeActions={[
          {
            content: <Icon data={TrashBin} />,
            onClick: onDeleteCityNode,
          },
        ]}
      />
    </div>
  );
};
