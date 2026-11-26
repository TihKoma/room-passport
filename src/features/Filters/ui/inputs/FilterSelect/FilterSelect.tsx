import { Xmark } from '@gravity-ui/icons';
import { Button, Icon, Select, type SelectOption } from '@gravity-ui/uikit';
import { type FC, useEffect, useMemo, useState } from 'react';

import { TEST_ID } from 'shared/const/testid';
import { type OptionsEntity, type TEntityOption, useEntityOptionsList } from 'shared/lib/entityOptions';

import { type TFiltersContext, useFiltersContext } from '../../../model/FiltersProvider';
import type { TFilterEntityKey } from '../../../types';

import s from './FilterSelect.module.scss';

type TFilterSelectProps = {
  filterEntity: TFilterEntityKey;
  label: string;
  optionsFilterPlaceholder?: string;
  optionsExternal?: SelectOption[];
  optionsEntity?: OptionsEntity;
  filterOptions?: (filterContext: TFiltersContext, options: TEntityOption[]) => TEntityOption[];
  onChange?: (deleteFilter: TFiltersContext['deleteFilter']) => void;
};

export const FilterSelect: FC<TFilterSelectProps> = ({
  filterEntity,
  label,
  optionsFilterPlaceholder,
  optionsExternal,
  optionsEntity,
  filterOptions,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const filterContext = useFiltersContext();

  const { filterValues, addFilterValue, deleteFilter, useTranslation } = filterContext;

  const { list: entityOptionsList, isLoading } = useEntityOptionsList({ entity: optionsEntity });

  const options = useMemo(() => {
    if (optionsExternal) {
      return optionsExternal;
    }

    if (filterOptions) {
      return filterOptions?.(filterContext, entityOptionsList ?? []);
    }

    return entityOptionsList ?? [];
  }, [entityOptionsList, filterContext, filterOptions, optionsExternal]);

  const { t } = useTranslation();

  const { filterSelectValue, filterValueLabel } = useMemo(() => {
    const filterValue = filterValues[filterEntity];
    const isSelectValue = filterValue && 'value' in filterValue && typeof filterValue.value === 'string';

    if (isSelectValue) {
      const filterValueOption = options?.find((option) => option.value === filterValue.value) ?? null;

      return {
        filterSelectValue: filterValueOption?.value ? [filterValueOption.value] : [],
        filterValueLabel: filterValueOption?.content?.toString() ?? null,
      };
    }

    return { filterSelectValue: [], filterValueLabel: null };
  }, [filterEntity, filterValues, options]);

  const onUpdate = (value: string[]) => {
    const selectedOption = options?.find((option) => option.value === value[0]) ?? null;

    onChange?.(deleteFilter);

    if (selectedOption) {
      addFilterValue(filterEntity, { value: selectedOption.value });
    } else {
      deleteFilter(filterEntity);
    }
  };

  useEffect(() => {
    const isEmptyValue = !filterSelectValue || filterSelectValue.length === 0;

    if (isEmptyValue) {
      setIsOpen(true);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      onChange?.(deleteFilter);
    };
  }, [deleteFilter, onChange]);

  return (
    <Select
      filterPlaceholder={optionsFilterPlaceholder ? t(optionsFilterPlaceholder) : undefined}
      popupClassName={s.popup}
      popupWidth={340}
      options={options}
      value={filterSelectValue}
      open={isOpen}
      loading={isLoading}
      filterable={Boolean(optionsFilterPlaceholder)}
      renderControl={({ ref, triggerProps: { onClick } }) => {
        const filterText = filterValueLabel ? `${t(label)}: ${filterValueLabel}` : t(label);

        return (
          <Button
            view={'normal'}
            size={'m'}
            ref={ref}
            onClick={onClick}
            component={'span'}
            width={'max'}
            qa={TEST_ID.roomsListPage.filter.select(filterEntity)}
          >
            <div className={s.controlContent}>
              {filterText}
              <span className={s.deleteButton} onClick={() => deleteFilter(filterEntity)}>
                <Icon data={Xmark} />
              </span>
            </div>
          </Button>
        );
      }}
      renderPopup={({ renderFilter, renderList }) => {
        const filterElement = renderFilter();

        return (
          <div className={s.popupContent}>
            {filterElement ? (
              <div className={s.optionsFilterContainer} data-qa={TEST_ID.roomsListPage.filter.input(filterEntity)}>
                {filterElement}
              </div>
            ) : null}
            {renderList()}
          </div>
        );
      }}
      onUpdate={onUpdate}
      onOpenChange={setIsOpen}
    />
  );
};
