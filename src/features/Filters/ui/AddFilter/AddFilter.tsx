import { Funnel } from '@gravity-ui/icons';
import { Button, Icon, Select } from '@gravity-ui/uikit';
import { type FC, useMemo, useState } from 'react';

import { TEST_ID } from 'shared/const/testid';
import { type OptionsEntity, useEntityOptionsPrefetcher } from 'shared/lib/entityOptions';

import { useTranslation } from '../../Filters.i18n';
import { useFiltersContext } from '../../model/FiltersProvider';
import type { TFilterEntityKey } from '../../types';

import s from './AddFilter.module.scss';

export const AddFilter: FC = () => {
  const { t } = useTranslation();

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const filterContext = useFiltersContext();
  const { selectedFiltersList, schema, setSelectedFilters, useTranslation: useTranslationExternal } = filterContext;
  const { t: tFunctionExternal } = useTranslationExternal();
  const prefetchEntityOptionsList = useEntityOptionsPrefetcher();

  const filterOptions = useMemo(
    () =>
      schema.map((schemaItem) => {
        const isFilterGroup = 'label' in schemaItem;

        if (isFilterGroup) {
          return {
            label: tFunctionExternal(schemaItem.label),
            options: schemaItem.schema.map((item) => ({
              value: item.filterEntity,
              content: tFunctionExternal(item.config.label),
              disabled: 'isDisabled' in item.config ? item.config.isDisabled?.(filterContext) : false,
            })),
          };
        }

        return { value: schemaItem.filterEntity, content: schemaItem.config.label };
      }),
    [filterContext, schema, tFunctionExternal],
  );

  const optionsEntity = useMemo(() => {
    const result: OptionsEntity[] = [];

    schema.forEach((schemaItem) => {
      const isFilterGroup = 'label' in schemaItem;

      if (isFilterGroup) {
        schemaItem.schema.forEach((item) => {
          if ('optionsEntity' in item.config && item.config.optionsEntity) {
            result.push(item.config.optionsEntity);
          }
        });
      } else if ('optionsEntity' in schemaItem.config && schemaItem.config.optionsEntity) {
        result.push(schemaItem.config.optionsEntity);
      }
    });

    return result;
  }, [schema]);

  const onFilterOpenChange = (isOpen: boolean) => {
    setIsFiltersOpen(isOpen);
    void prefetchEntityOptionsList({ entities: optionsEntity });
  };

  const onFiltersChange = (values: TFilterEntityKey[]) => {
    setSelectedFilters(values);
  };

  return (
    <Select
      filterPlaceholder={t('searchByFilters')}
      popupClassName={s.popup}
      popupWidth={340}
      options={filterOptions}
      value={selectedFiltersList}
      open={isFiltersOpen}
      filterable
      multiple
      renderControl={({ ref, triggerProps: { onClick } }) => (
        <Button
          view={'normal'}
          size={'l'}
          ref={ref}
          onClick={onClick}
          component={'span'}
          qa={TEST_ID.roomsListPage.filter.addButton}
        >
          <Icon data={Funnel} />
          {t('addFilter')}
        </Button>
      )}
      renderPopup={({ renderFilter, renderList }) => (
        <div className={s.popupContent}>
          <div className={s.optionsFilterContainer}>{renderFilter()}</div>
          {renderList()}
        </div>
      )}
      onOpenChange={onFilterOpenChange}
      onUpdate={(values) => {
        onFiltersChange(values as TFilterEntityKey[]);

        // Закрываем при добавлении фильтра
        setIsFiltersOpen(false);
      }}
    />
  );
};
