export type TTreeNode = {
  id: number;
  type: string;
  name: string;
  children: TTreeNode[] | null;
  totalCount?: number;
  selectedCount?: number;
};

export type TCheckboxState = 'checked' | 'indeterminate' | 'unchecked';

export type TRootNodeAction = {
  content: React.ReactNode;
  onClick: (nodeId: number, nodeType: string) => void;
};

export type TTreeCheckboxNodes = TTreeNode[];

// Ключ - `${nodeType}-${nodeId}`
export type TTreeNodesCheckboxState = Record<string, TCheckboxState>;

export type TOnNodeExpanded = (nodeId: number, nodeType: string) => Promise<void>;

export type TOnNodeCheck = (nodeId: number, nodeType: string, checked: boolean) => void;
