import type { TTreeNodeType } from 'entities/WallpaperLocationTree';
import type { TWallpaperId } from 'shared/types';

export type TSelectionState = 'none' | 'partial' | 'all';

export type TWallpaperTreeNode = {
  nodeId: number;
  nodeKind: TTreeNodeType;
  parentNodeId: number | null;
  parentNodeKind: TTreeNodeType | null;
  selectionState: TSelectionState;
  coveredRoomsCount: number;
};

export type TSelectedTreeNodesResponse = {
  result: TWallpaperTreeNode[];
};

export type TGetSelectedTreeNodesArgs = {
  wallpaperId: TWallpaperId;
};

export type TSetTreeSelectionRequestBody = {
  operations: {
    nodeKind: TTreeNodeType;
    nodeId: number;
    isSelected: boolean;
  }[];
};

export type TSetTreeSelectionArgs = {
  wallpaperId: TWallpaperId;
  body: TSetTreeSelectionRequestBody;
};
