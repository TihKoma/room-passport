import { type OptionsEntity } from 'shared/lib/entityOptions';
import { type TUseTranslationResult } from 'shared/lib/i18n';

import type { TFilterValues } from '../../types';
import { FilterBoolean } from '../../ui/inputs/FilterBoolean';
import { FilterRange } from '../../ui/inputs/FilterRange';
import { FilterSelect } from '../../ui/inputs/FilterSelect';

import type { TFilterBooleanConfig, TFilterRangeConfig, TFilterSelectConfig } from './types';

// todo: упростить типизацию, она ломается от любого чиха

type TFiltersReturnType =
  | ReturnType<ReturnType<typeof createFilters<TFilterValues, string>>['select']>
  | ReturnType<ReturnType<typeof createFilters<TFilterValues, string>>['numberRange']>
  | ReturnType<ReturnType<typeof createFilters<TFilterValues, string>>['boolean']>;

export type TSchemaConfig = TFiltersReturnType['config'];

export type TSchemaComponent = TFiltersReturnType['Component'];
export type TFilterSchema<TranslationKeys extends string> =
  | {
      label: TranslationKeys;
      schema: TFiltersReturnType[];
    }[]
  | TFiltersReturnType[];

const createFilters = <FilterValues extends TFilterValues, TranslationKeys extends string>() => ({
  select: <ENTITY extends OptionsEntity = OptionsEntity>(
    filterEntity: keyof FilterValues,
    config: TFilterSelectConfig<TranslationKeys, FilterValues, ENTITY>,
  ) => ({
    filterEntity,
    config,
    Component: FilterSelect,
  }),
  numberRange: (filterEntity: keyof FilterValues, config: TFilterRangeConfig<TranslationKeys, FilterValues>) => ({
    filterEntity,
    config,
    Component: FilterRange,
  }),
  boolean: (filterEntity: keyof FilterValues, config: TFilterBooleanConfig<TranslationKeys, FilterValues>) => ({
    filterEntity,
    config,
    Component: FilterBoolean,
  }),
});

export const createFilterConfig = <FilterValues extends TFilterValues, TranslationKeys extends string>(
  useTranslation: () => TUseTranslationResult<Record<TranslationKeys, string>>,
) => {
  const defaultValues: Partial<FilterValues> = {};
  const filters = createFilters<FilterValues, TranslationKeys>();

  const schema: TFilterSchema<TranslationKeys> = [];

  return { config: { defaultValues, schema, useTranslation }, filters };
};
