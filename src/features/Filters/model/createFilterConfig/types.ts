import { type SelectOption } from '@gravity-ui/uikit';

import { type OptionsEntity, type TEntityOption } from 'shared/lib/entityOptions';

import { type TFilterEntityKey, type TFilterValues } from '../../types';
import { type TFiltersContext } from '../FiltersProvider';

export type TSelectFilterContext<FilterValues extends TFilterValues = TFilterValues> = {
  filterValues: FilterValues;
  deleteFilter: (filterEntity: TFilterEntityKey) => void;
};

export type TFilterSelectConfig<
  TranslationKeys extends string,
  FilterValues extends TFilterValues,
  ENTITY extends OptionsEntity,
> = {
  label: TranslationKeys;
  optionsFilterPlaceholder?: TranslationKeys;
  optionsEntity?: ENTITY;
  externalOptions?: SelectOption[];
  filterOptions?: (
    filterContext: TSelectFilterContext<FilterValues>,
    options: TEntityOption<ENTITY>[],
  ) => TEntityOption<ENTITY>[];
  isDisabled?: (filterContext: TSelectFilterContext<FilterValues>) => boolean;
  onChange?: (deleteFilter: TSelectFilterContext<FilterValues>['deleteFilter']) => void;
};

export type TFilterRangeConfig<TranslationKeys extends string, FilterValues extends TFilterValues> = {
  label: TranslationKeys;
  info?: TranslationKeys;
  isDisabled?: (filterContext: TFiltersContext<FilterValues>) => boolean;
};

export type TFilterBooleanConfig<TranslationKeys extends string, FilterValues extends TFilterValues> = {
  label: TranslationKeys;
  isDisabled?: (filterContext: TFiltersContext<FilterValues>) => boolean;
};
