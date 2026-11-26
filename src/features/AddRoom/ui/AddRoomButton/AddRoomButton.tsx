import { Plus } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { TEST_ID } from 'shared/const/testid';

import { useTranslation } from '../../i18n';

type TAddRoomButtonProps = {
  onClick?: () => void;
  onMouseEnter?: () => void;
  disabled?: boolean;
  className?: string;
};

export const AddRoomButton: FC<TAddRoomButtonProps> = ({ onClick, onMouseEnter, disabled = false, className }) => {
  const { t } = useTranslation();

  return (
    <Button
      view={'action'}
      size={'l'}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      disabled={disabled}
      className={className}
      qa={TEST_ID.roomsListPage.addRoomButton}
    >
      <Icon data={Plus} />
      {t('addRoomButton')}
    </Button>
  );
};
