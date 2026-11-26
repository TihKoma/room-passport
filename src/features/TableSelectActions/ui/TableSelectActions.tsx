import { Pencil } from '@gravity-ui/icons';
import { ActionsPanel, Icon } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { TEST_ID } from 'shared/const/testid';

import { useTranslation } from '../TableSelectActions.i18n';

export type TTableSelectActionsProps = {
  selectedCount: number;
  onEdit: () => void;
  onClose: () => void;
};

export const TableSelectActions: FC<TTableSelectActionsProps> = (props) => {
  const { selectedCount, onEdit, onClose } = props;
  const { t } = useTranslation();

  return (
    <ActionsPanel
      renderNote={() => t('selected', { count: selectedCount })}
      onClose={onClose}
      actions={[
        {
          id: 'edit',
          dropdown: {
            item: {
              text: t('edit'),
              action: onEdit,
            },
          },
          button: {
            props: {
              children: [<Icon key={'edit'} data={Pencil} />, t('edit')],
              onClick: onEdit,
              qa: TEST_ID.components.TableSelectActions.editButton,
            },
          },
        },
      ]}
    />
  );
};
