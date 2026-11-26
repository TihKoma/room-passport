import { type FC, type ReactNode, useCallback } from 'react';

import { NodeSkeleton } from './components/NodeSkeleton';
import { TreeNode } from './components/TreeNode';
import type {
  TOnNodeCheck,
  TOnNodeExpanded,
  TRootNodeAction,
  TTreeCheckboxNodes,
  TTreeNode,
  TTreeNodesCheckboxState,
} from './types';

import s from './TreeCheckbox.module.scss';

type TTreeCheckboxProps = {
  nodes: TTreeCheckboxNodes;
  nodesCheckboxState: TTreeNodesCheckboxState;
  onNodeCheck: TOnNodeCheck;
  onNodeExpanded: TOnNodeExpanded;
  readonly?: boolean;
  loading?: boolean;
  rootNodeActions?: TRootNodeAction[] | null;
  rootNodeEndAdornment?: (node: TTreeNode) => ReactNode;
};

export const TreeCheckbox: FC<TTreeCheckboxProps> = ({
  nodes,
  nodesCheckboxState,
  onNodeCheck,
  onNodeExpanded,
  readonly = false,
  loading = false,
  rootNodeActions,
  rootNodeEndAdornment,
}) => {
  const handleExpandedChange = useCallback(
    async (node: TTreeNode, expanded: boolean) => {
      if (!expanded) {
        return;
      }

      await onNodeExpanded?.(node.id, node.type);
    },
    [onNodeExpanded],
  );

  if (loading) {
    return (
      <div className={s.root}>
        <NodeSkeleton />
      </div>
    );
  }

  if (!Array.isArray(nodes) || nodes.length === 0) {
    return null;
  }

  return (
    <div className={s.root}>
      {nodes.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          isRoot
          nodesCheckboxState={nodesCheckboxState}
          onNodeCheck={onNodeCheck}
          onNodeExpanded={handleExpandedChange}
          readonly={readonly}
          rootNodeActions={rootNodeActions}
          rootNodeEndAdornment={rootNodeEndAdornment}
        />
      ))}
    </div>
  );
};
