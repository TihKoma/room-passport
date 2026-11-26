import { Xmark } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { type FC, useEffect } from 'react';

import { TEST_ID } from 'shared/const/testid';

import { useFiltersContext } from '../../../model/FiltersProvider';
import { type TFilterEntityKey } from '../../../types';

type TFilterItemProps = {
  filterEntity: TFilterEntityKey;
  label: string;
};

export const FilterBoolean: FC<TFilterItemProps> = ({ filterEntity, label }) => {
  const { addFilterValue, deleteFilter, useTranslation } = useFiltersContext();
  const { t } = useTranslation();

  useEffect(() => {
    addFilterValue(filterEntity, { value: true });
  }, [addFilterValue, deleteFilter, filterEntity]);

  return (
    <Button
      view={'normal'}
      size={'m'}
      onClick={() => deleteFilter(filterEntity)}
      qa={TEST_ID.roomsListPage.filter.boolean(filterEntity)}
    >
      {t(label)}
      <Icon data={Xmark} />
    </Button>
  );
};
