import { Button } from '@gravity-ui/uikit';
import { type FC, useMemo } from 'react';

import { useTranslation } from '../../Filters.i18n';
import { useFiltersContext } from '../../model/FiltersProvider';
import type { TFilterSchema, TSchemaComponent, TSchemaConfig } from '../../model/createFilterConfig';

import s from './FiltersList.module.scss';

const flattenSchema = (schema: TFilterSchema<string>) =>
  schema.reduce<Record<string, { config: TSchemaConfig; Component: TSchemaComponent }>>((accum, item) => {
    const isFilterGroup = 'label' in item;

    if (isFilterGroup) {
      Object.assign(accum, flattenSchema(item.schema));
    } else {
      accum[item.filterEntity] = { config: item.config, Component: item.Component };
    }

    return accum;
  }, {});

export const FiltersList: FC = () => {
  const { t } = useTranslation();

  const { schema, selectedFiltersList, clearFilters } = useFiltersContext();

  const objectSchema = useMemo(() => flattenSchema(schema), [schema]);

  return (
    <div className={s.root}>
      {selectedFiltersList?.map((filterEntity) => {
        const { Component, config } = objectSchema[filterEntity];

        return <Component {...config} filterEntity={filterEntity} key={filterEntity} />;
      })}
      {selectedFiltersList.length > 0 ? (
        <Button view={'flat'} size={'m'} onClick={clearFilters}>
          {t('resetAll')}
        </Button>
      ) : null}
    </div>
  );
};
