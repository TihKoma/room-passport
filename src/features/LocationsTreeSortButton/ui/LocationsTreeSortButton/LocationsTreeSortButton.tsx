import { ArrowRightArrowLeft } from '@gravity-ui/icons';
import { Button, Icon, Select, type SelectOption } from '@gravity-ui/uikit';
import { type FC, useMemo, useState } from 'react';

import { useTranslation } from '../../LocationsTreeSortButton.i18n';
import { LOCATIONS_TREE_SORT, type TLocationsTreeSort } from '../../model/types';

import s from './LocationsTreeSortButton.module.scss';

type TLocationsTreeSortButtonProps = {
  value?: TLocationsTreeSort;
  onSelect: (sort: TLocationsTreeSort) => void;
};

const SORT_OPTIONS: TLocationsTreeSort[] = [
  LOCATIONS_TREE_SORT.ROOMS_DESC,
  LOCATIONS_TREE_SORT.ROOMS_ASC,
  LOCATIONS_TREE_SORT.NAME_ASC,
  LOCATIONS_TREE_SORT.NAME_DESC,
];

export const LocationsTreeSortButton: FC<TLocationsTreeSortButtonProps> = ({ value, onSelect }) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const options: SelectOption[] = useMemo(
    () => [
      { value: LOCATIONS_TREE_SORT.ROOMS_DESC, content: t('roomsDesc') },
      { value: LOCATIONS_TREE_SORT.ROOMS_ASC, content: t('roomsAsc') },
      { value: LOCATIONS_TREE_SORT.NAME_ASC, content: t('nameAsc') },
      { value: LOCATIONS_TREE_SORT.NAME_DESC, content: t('nameDesc') },
    ],
    [t],
  );

  const selectValue = value ? [value] : [SORT_OPTIONS[0]];

  const handleUpdate = (newValue: string[]) => {
    const sort = newValue[0] as TLocationsTreeSort;

    if (sort && SORT_OPTIONS.includes(sort)) {
      onSelect(sort);
    }

    setIsOpen(false);
  };

  return (
    <Select
      width={'max'}
      popupClassName={s.popup}
      popupWidth={'fit'}
      options={options}
      value={selectValue}
      open={isOpen}
      onOpenChange={setIsOpen}
      onUpdate={handleUpdate}
      renderControl={({ ref, triggerProps: { onClick } }) => (
        <Button
          width={'max'}
          view={'normal'}
          size={'l'}
          ref={ref}
          onClick={onClick}
          component={'span'}
          qa={'locations-tree-sort-button'}
        >
          <Icon className={s.icon} data={ArrowRightArrowLeft} size={16} />
          {t('sortButtonLabel')}
        </Button>
      )}
    />
  );
};
