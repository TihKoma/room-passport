import { type TTreeNodeType } from 'entities/WallpaperLocationTree';
import { LOCATIONS_TREE_SORT, type TLocationsTreeSort } from 'features/LocationsTreeSortButton';
import { exhaustiveCheck } from 'shared/lib/exhaustiveCheck';
import { type TCheckboxState, type TTreeNode, type TTreeNodesCheckboxState } from 'shared/ui';

export const getNodeKey = (id: number, type: string) => `${type}-${id}`;

/** Количество комнат в поддереве узла */
function countRooms(node: TTreeNode): number {
  if (node.type === 'city') {
    return node.totalCount ?? 0;
  }

  if (!node.children?.length) {
    return 0;
  }

  return node.children.reduce((sum, childNode) => sum + countRooms(childNode), 0);
}

/** Сортирует города (корневые узлы) по выбранному режиму */
export function sortCities(nodes: TTreeNode[], sort: TLocationsTreeSort): TTreeNode[] {
  return nodes.toSorted((firstNode, secondNode) => {
    switch (sort) {
      case LOCATIONS_TREE_SORT.NAME_ASC: {
        return firstNode.name.localeCompare(secondNode.name);
      }

      case LOCATIONS_TREE_SORT.NAME_DESC: {
        return secondNode.name.localeCompare(firstNode.name);
      }

      case LOCATIONS_TREE_SORT.ROOMS_ASC: {
        return countRooms(firstNode) - countRooms(secondNode);
      }

      case LOCATIONS_TREE_SORT.ROOMS_DESC: {
        return countRooms(secondNode) - countRooms(firstNode);
      }

      default: {
        exhaustiveCheck(sort, 'features.LocationsTreeCheckbox.lib.utils.sortCities');

        return 0;
      }
    }
  });
}

/** Строит мапку для получения узла дерева по id и type. */
export function buildNodeMap(nodes: TTreeNode[]): Map<string, TTreeNode> {
  const nodeMap = new Map<string, TTreeNode>();

  const visit = (nodeList: TTreeNode[]) => {
    nodeList.forEach((node) => {
      nodeMap.set(getNodeKey(node.id, node.type), node);

      if (node.children?.length) {
        visit(node.children);
      }
    });
  };

  visit(nodes);

  return nodeMap;
}

/** Собирает всех потомков узла рекурсивно */
export function collectDescendants(node: TTreeNode): { id: number; type: string }[] {
  if (!node.children?.length) return [];

  return node.children.flatMap((childNode) => [
    { id: childNode.id, type: childNode.type },
    ...collectDescendants(childNode),
  ]);
}

type TTreeSelectionOperation = { nodeKind: TTreeNodeType; nodeId: number; isSelected: boolean };

/**
 * Расширяет операции потомками для отображения дерева (при клике по родителю потомки визуально обновляются).
 * На бэк отправляются только операции пользователя.
 */
export function expandOperationsWithDescendants(
  nodeMap: Map<string, TTreeNode>,
  operations: TTreeSelectionOperation[],
): TTreeSelectionOperation[] {
  const result: TTreeSelectionOperation[] = [...operations];

  operations.forEach((operation) => {
    const treeNode = nodeMap.get(getNodeKey(operation.nodeId, operation.nodeKind));

    if (treeNode?.children?.length) {
      collectDescendants(treeNode).forEach((descendant) => {
        result.push({
          nodeKind: descendant.type as TTreeNodeType,
          nodeId: descendant.id,
          isSelected: operation.isSelected,
        });
      });
    }
  });

  return result;
}

/**
 * Для каждого узла возвращает состояние по порядку операций:
 * побеждает операция с наибольшим индексом, затрагивающая этот узел (напрямую или через предка).
 * Так клик «выбрать родителя» после снятия галочек с детей корректно перекрывает старые операции.
 */
export function getStateFromOperations(
  nodeMap: Map<string, TTreeNode>,
  operations: TTreeSelectionOperation[],
): Record<string, TCheckboxState> {
  const stateByKey: Record<string, { isSelected: boolean; index: number }> = {};

  operations.forEach((operation, index) => {
    const treeNode = nodeMap.get(getNodeKey(operation.nodeId, operation.nodeKind));

    if (!treeNode) {
      return;
    }

    const keysToSet: string[] = [getNodeKey(operation.nodeId, operation.nodeKind)];

    if (treeNode.children?.length) {
      collectDescendants(treeNode).forEach((descendant) => keysToSet.push(getNodeKey(descendant.id, descendant.type)));
    }

    keysToSet.forEach((nodeKey) => {
      const currentEntry = stateByKey[nodeKey];
      const isNewer = !(nodeKey in stateByKey) || index > (currentEntry?.index ?? -1);

      if (isNewer) {
        stateByKey[nodeKey] = { isSelected: operation.isSelected, index };
      }
    });
  });

  const result: Record<string, TCheckboxState> = {};

  Object.entries(stateByKey).forEach(([nodeKey, { isSelected }]) => {
    result[nodeKey] = isSelected ? 'checked' : 'unchecked';
  });

  return result;
}

/** Возвращает цепочку предков от корня до узла */
export function findParentChain(
  nodes: TTreeNode[],
  targetId: number,
  targetType: TTreeNodeType,
  path: { id: number; type: string }[] = [],
): { id: number; type: string }[] | null {
  const directMatch = nodes.find((treeNode) => treeNode.id === targetId && treeNode.type === targetType);

  if (directMatch) {
    return path;
  }

  let parentChain: { id: number; type: string }[] | null = null;

  nodes.forEach((treeNode) => {
    const isFound = parentChain !== null;
    const hasChildren = treeNode.children?.length;

    if (isFound || !hasChildren) return;

    const foundChain = findParentChain(treeNode.children!, targetId, targetType, [
      ...path,
      { id: treeNode.id, type: treeNode.type },
    ]);

    if (foundChain !== null) {
      parentChain = foundChain;
    }
  });

  return parentChain;
}

/** Возвращает состояние узла по состояниям дочерних (indeterminate / checked / unchecked). */
function getStateFromChildStates(childStates: TCheckboxState[]): TCheckboxState {
  const hasChecked = childStates.some((state) => state === 'checked' || state === 'indeterminate');
  const hasUnchecked = childStates.some((state) => state === 'unchecked' || state === 'indeterminate');

  if (hasChecked && hasUnchecked) {
    return 'indeterminate';
  }

  if (hasChecked) {
    return 'checked';
  }

  return 'unchecked';
}

/** Строит итоговое состояние чекбоксов. */
export function buildNodesCheckboxState(
  tree: TTreeNode[],
  defaultState: Record<string, TCheckboxState>,
): TTreeNodesCheckboxState {
  const result: Record<string, TCheckboxState> = {};
  const stateWithInheritance: Record<string, TCheckboxState> = { ...defaultState };

  const visit = (nodes: TTreeNode[], parentKey: string | null) => {
    nodes.forEach((treeNode) => {
      const nodeKey = getNodeKey(treeNode.id, treeNode.type);
      const hasNodeInState = nodeKey in stateWithInheritance;
      const hasParent = parentKey !== null;
      const isParentChecked = hasParent && stateWithInheritance[parentKey] === 'checked';

      if (!hasNodeInState && isParentChecked) {
        stateWithInheritance[nodeKey] = 'checked';
      }

      const baseState = stateWithInheritance[nodeKey] ?? 'unchecked';

      if (treeNode.children?.length) {
        visit(treeNode.children, nodeKey);

        const childStates = treeNode.children.map(
          (childNode) => result[getNodeKey(childNode.id, childNode.type)] ?? 'unchecked',
        );

        result[nodeKey] = getStateFromChildStates(childStates);
      } else {
        result[nodeKey] = baseState;
      }
    });
  };

  visit(tree, null);

  return result;
}
