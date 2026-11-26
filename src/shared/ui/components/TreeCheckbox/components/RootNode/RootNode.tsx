import { Text } from '@gravity-ui/uikit';
import { type FC, type ReactNode } from 'react';

import type { TOnNodeCheck, TTreeNode, TTreeNodesCheckboxState } from 'shared/ui';

import { Accordion } from '../../components/Accordion';
import { NodeRow } from '../../components/NodeRow';

import s from './RootNode.module.scss';

type TRootNodeProps = {
  node: TTreeNode;
  nodesCheckboxState: TTreeNodesCheckboxState;
  onCheck?: TOnNodeCheck;
  readonly?: boolean;
  children: ReactNode | ReactNode[];
  onNodeExpanded?: (node: TTreeNode, expanded: boolean) => void;
  endAdornment?: ReactNode;
};

export const RootNode: FC<TRootNodeProps> = ({
  node,
  nodesCheckboxState,
  onCheck,
  readonly,
  children,
  onNodeExpanded,
  endAdornment,
}) => {
  return (
    <Accordion
      size={'l'}
      header={
        <NodeRow
          className={s.nodeRow}
          label={<Text variant={'body-2'}>{node.name}</Text>}
          state={nodesCheckboxState[`${node.type}-${node.id}`] ?? 'unchecked'}
          onCheck={(checked) => onCheck?.(node.id, node.type, checked)}
          endAdornment={endAdornment}
          readonly={readonly}
        />
      }
      startContentAdornment={<div className={s.divider} />}
      className={s.accordion}
      innerContentClassName={s.accordionInnerContent}
      onExpandedChange={(expanded) => onNodeExpanded?.(node, expanded)}
    >
      {children}
    </Accordion>
  );
};
