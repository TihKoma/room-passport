import { type FC, type PropsWithChildren, createContext, useCallback, useContext, useMemo, useState } from 'react';

import { type TUseTranslationResult } from 'shared/lib/i18n';

import { type TFilterSchema } from '../../model/createFilterConfig';
import type { TFilterEntityKey, TFilterValues, TFilterValuesType } from '../../types';

type TFilterProviderProps = {
  filterConfig: {
    schema: TFilterSchema<string>;
    useTranslation: () => TUseTranslationResult<Record<string, string>>;
  };
  initialValues?: TFilterValues | null;
  onChange: (filterValues: TFilterValues) => void;
};

export type TFiltersContext<FilterValues extends TFilterValues = TFilterValues> = {
  schema: TFilterSchema<string>;
  selectedFiltersList: TFilterEntityKey[];
  filterValues: FilterValues;
  useTranslation: () => TUseTranslationResult<Record<string, string>>;
  setSelectedFilters: (filterEntities: TFilterEntityKey[]) => void;
  addFilterValue: (filterEntity: TFilterEntityKey, value: TFilterValuesType | null) => void;
  deleteFilter: (filterEntity: TFilterEntityKey) => void;
  clearFilters: () => void;
};

const FiltersContext = createContext<TFiltersContext | null>(null);

export const FiltersProvider: FC<PropsWithChildren<TFilterProviderProps>> = ({
  children,
  filterConfig,
  initialValues,
  onChange,
}) => {
  const [selectedFiltersList, setSelectedFiltersList] = useState<TFiltersContext['selectedFiltersList']>(
    Object.keys(initialValues ?? {}),
  );
  const [filterValues, setFilterValues] = useState<TFiltersContext['filterValues']>(initialValues ?? {});

  const addFilterValue = useCallback<TFiltersContext['addFilterValue']>(
    (filterEntity, value) => {
      setFilterValues((previousValues) => {
        const newValues = { ...previousValues, [filterEntity]: value };

        onChange(newValues);

        return newValues;
      });
    },
    [onChange],
  );

  const deleteFilter = useCallback<TFiltersContext['deleteFilter']>(
    (filterEntity) => {
      setFilterValues((previousValues) => {
        if (previousValues?.[filterEntity]) {
          delete previousValues?.[filterEntity];
        }

        onChange(previousValues);

        return previousValues;
      });
      setSelectedFiltersList(
        (previousState) => previousState?.filter((selectedFilter) => selectedFilter !== filterEntity) ?? [],
      );
    },
    [onChange],
  );

  const setSelectedFilters = useCallback<TFiltersContext['setSelectedFilters']>(
    (filterEntities) => {
      setSelectedFiltersList(filterEntities);

      Object.keys(filterValues).forEach((filterEntity) => {
        if (!filterEntities.includes(filterEntity)) {
          deleteFilter(filterEntity);
        }
      });
    },
    [deleteFilter, filterValues],
  );

  const clearFilters = useCallback<TFiltersContext['clearFilters']>(() => {
    onChange({});

    setFilterValues({});
    setSelectedFiltersList([]);
  }, [onChange]);

  const contextValue = useMemo(() => {
    return {
      selectedFiltersList,
      filterValues,
      schema: filterConfig.schema,
      useTranslation: filterConfig.useTranslation,
      setSelectedFilters,
      addFilterValue,
      deleteFilter,
      clearFilters,
    };
  }, [
    selectedFiltersList,
    filterValues,
    filterConfig.schema,
    filterConfig.useTranslation,
    setSelectedFilters,
    addFilterValue,
    deleteFilter,
    clearFilters,
  ]);

  return <FiltersContext.Provider value={contextValue}>{children}</FiltersContext.Provider>;
};

export const useFiltersContext = () => {
  const context = useContext(FiltersContext);

  if (!context) {
    throw new Error('useFiltersContext must be inside FiltersProvider');
  }

  return context;
};
