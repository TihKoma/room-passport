import { Popup } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { type TTableSelectActionsProps, TableSelectActions } from './TableSelectActions';

type TTableSelectActionsPopupProps = TTableSelectActionsProps & {
  open: boolean;
};

export const TableSelectActionsPopup: FC<TTableSelectActionsPopupProps> = (props) => {
  const { open, onClose, ...restProps } = props;

  return (
    <Popup open={open} onOpenChange={onClose} anchorElement={document.body} offset={-80} placement={'bottom'}>
      <TableSelectActions {...restProps} onClose={onClose} />
    </Popup>
  );
};
