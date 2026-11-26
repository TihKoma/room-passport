import { Button } from '@gravity-ui/uikit';
import { type FC, type ReactNode } from 'react';

import type { TOnNodeCheck, TTreeNode, TTreeNodesCheckboxState } from 'shared/ui';

import type { TRootNodeAction } from '../../types';
import { Accordion } from '../Accordion';
import { NodeRow } from '../NodeRow';
import { NodeSkeleton } from '../NodeSkeleton';
import { RootNode } from '../RootNode';

import s from './TreeNode.module.scss';

type TTreeNodeProps = {
  node: TTreeNode;
  isRoot: boolean;
  nodesCheckboxState: TTreeNodesCheckboxState;
  onNodeCheck: TOnNodeCheck;
  onNodeExpanded: (node: TTreeNode, expanded: boolean) => void;
  readonly: boolean;
  rootNodeActions?: TRootNodeAction[] | null;
  rootNodeEndAdornment?: (node: TTreeNode) => ReactNode;
};

export const TreeNode: FC<TTreeNodeProps> = ({
  node,
  isRoot,
  nodesCheckboxState,
  onNodeCheck,
  onNodeExpanded,
  readonly,
  rootNodeActions,
  rootNodeEndAdornment,
}) => {
  const state = nodesCheckboxState[`${node.type}-${node.id}`] ?? 'unchecked';
  const hasChildren = Boolean(node.children);
  const isEmptyChild = hasChildren && node.children?.length === 0;
  const isActionsVisible = rootNodeActions && !readonly && state === 'unchecked';

  if (isRoot) {
    return (
      <div className={s.root}>
        {isActionsVisible ? (
          <div className={s.rootNodeActions}>
            {rootNodeActions.map((action, index) => (
              <Button
                view={'flat'}
                size={'l'}
                disabled={readonly}
                onClick={() => action.onClick(node.id, node.type)}
                key={index}
              >
                {action.content}
              </Button>
            ))}
          </div>
        ) : null}
        <RootNode
          node={node}
          nodesCheckboxState={nodesCheckboxState}
          onCheck={onNodeCheck}
          readonly={readonly}
          onNodeExpanded={onNodeExpanded}
          endAdornment={rootNodeEndAdornment?.(node)}
        >
          {node.children?.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              isRoot={false}
              nodesCheckboxState={nodesCheckboxState}
              onNodeCheck={onNodeCheck}
              onNodeExpanded={onNodeExpanded}
              readonly={readonly}
              rootNodeEndAdornment={rootNodeEndAdornment}
            />
          ))}
        </RootNode>
      </div>
    );
  }

  if (readonly && state === 'unchecked') {
    return null;
  }

  if (!hasChildren) {
    return (
      <NodeRow
        label={node.name}
        state={state}
        onCheck={(checked) => onNodeCheck?.(node.id, node.type, checked)}
        readonly={readonly}
      />
    );
  }

  return (
    <Accordion
      header={
        <NodeRow
          label={node.name}
          state={state}
          onCheck={(checked) => onNodeCheck?.(node.id, node.type, checked)}
          readonly={readonly}
        />
      }
      onExpandedChange={hasChildren ? (expanded) => onNodeExpanded(node, expanded) : undefined}
    >
      {isEmptyChild ? (
        <NodeSkeleton />
      ) : (
        node.children?.map((child) => (
          <TreeNode
            key={child.id}
            node={child}
            isRoot={false}
            nodesCheckboxState={nodesCheckboxState}
            onNodeCheck={onNodeCheck}
            onNodeExpanded={onNodeExpanded}
            readonly={readonly}
            rootNodeEndAdornment={rootNodeEndAdornment}
          />
        ))
      )}
    </Accordion>
  );
};
