import { Plus } from '@gravity-ui/icons';
import { Button, Icon, Select, type SelectOption, type SelectOptionGroup } from '@gravity-ui/uikit';
import { type FC, useCallback, useEffect, useMemo, useState } from 'react';

import { filterMap } from 'shared/lib/array';
import { useEntityOptionsList } from 'shared/lib/entityOptions';
import { OptionsEntity } from 'shared/lib/entityOptions/types';
import type { TEntityOption } from 'shared/lib/entityOptions/types';

import { useTranslation } from '../../LocationsTreeAddCityButton.i18n';
import {
  CITY_PREFIX,
  COUNTRY_PREFIX,
  formatCityOptionValue,
  formatCountryOptionValue,
  parseCityOptionValue,
  parseCountryOptionValue,
} from '../../lib/utils';

import s from './LocationsTreeAddCityButton.module.scss';

type LocationsTreeAddCityButtonProps = {
  value?: number[];
  onChange?: (cityIds: number[]) => void;
  disabled?: boolean;
  disabledCityIds?: number[];
};

export const LocationsTreeAddCityButton: FC<LocationsTreeAddCityButtonProps> = ({
  value = [],
  onChange,
  disabled,
  disabledCityIds = [],
}) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const { list: countries, isLoading: countriesLoading } = useEntityOptionsList({
    entity: OptionsEntity.LOCATIONS_COUNTRIES,
  });
  const { list: cities, isLoading: citiesLoading } = useEntityOptionsList({
    entity: OptionsEntity.LOCATIONS_CITIES,
  });

  const countryIdToNameMap = useMemo(() => {
    const map = new Map<number, string>();

    countries?.forEach((country) => {
      map.set(country.originalData.id, String(country.content));
    });

    return map;
  }, [countries]);

  const citiesByCountryMap = useMemo(() => {
    const map = new Map<number, TEntityOption<typeof OptionsEntity.LOCATIONS_CITIES>[]>();

    cities?.forEach((city) => {
      const countryId = city.originalData.country;
      const list = map.get(countryId) ?? [];

      list.push(city);
      map.set(countryId, list);
    });

    return map;
  }, [cities]);

  const disabledCityIdsSet = useMemo(() => new Set(disabledCityIds), [disabledCityIds]);

  const initialValueFromProps = useMemo(() => {
    const cityValues = value.map((cityId) => formatCityOptionValue(cityId));

    if (citiesByCountryMap.size === 0) {
      return cityValues;
    }

    const selectedCityIdsSet = new Set(value);

    citiesByCountryMap.forEach((countryCities, countryId) => {
      const enabledCities = countryCities.filter((city) => !disabledCityIdsSet.has(city.originalData.id));
      const hasEnabledCities = enabledCities.length > 0;
      const allCitiesSelected =
        hasEnabledCities && enabledCities.every((city) => selectedCityIdsSet.has(city.originalData.id));

      if (allCitiesSelected) {
        cityValues.push(formatCountryOptionValue(countryId));
      }
    });

    return [...new Set(cityValues)];
  }, [value, citiesByCountryMap, disabledCityIdsSet]);

  const [internalValue, setInternalValue] = useState<string[]>(initialValueFromProps);

  const options = useMemo((): (SelectOption | SelectOptionGroup)[] => {
    const countryOptions: SelectOption[] =
      countries?.map((country) => ({
        value: formatCountryOptionValue(country.originalData.id),
        content: country.content,
      })) ?? [];

    const cityOptions: SelectOption[] =
      cities?.map((city) => {
        const cityId = city.originalData.id;
        const countryId = city.originalData.country;
        const countryName = countryIdToNameMap.get(countryId) ?? '';
        const cityName = city.content;
        const content = countryName ? `${cityName}, ${countryName}` : cityName;

        return {
          value: formatCityOptionValue(cityId),
          content,
          disabled: disabledCityIdsSet.has(cityId),
        };
      }) ?? [];

    return [
      { label: t('countriesGroup'), options: countryOptions },
      { label: t('citiesGroup'), options: cityOptions },
    ];
  }, [countries, cities, countryIdToNameMap, t, disabledCityIdsSet]);

  const syncSelectValue = useCallback(
    (newValue: string[]) => {
      const previousCountryIds = filterMap(
        internalValue,
        (item) => item.startsWith(COUNTRY_PREFIX),
        parseCountryOptionValue,
      ).filter((parsed): parsed is number => parsed !== null);
      const newCountryIds = filterMap(
        newValue,
        (item) => item.startsWith(COUNTRY_PREFIX),
        parseCountryOptionValue,
      ).filter((parsed): parsed is number => parsed !== null);

      let syncedValue = [...newValue];

      const addedCountryIds = newCountryIds.filter((countryId) => !previousCountryIds.includes(countryId));
      const removedCountryIds = previousCountryIds.filter((countryId) => !newCountryIds.includes(countryId));

      addedCountryIds.forEach((countryId) => {
        const countryCities = citiesByCountryMap.get(countryId) ?? [];

        countryCities.forEach((city) => {
          const cityId = city.originalData.id;

          if (!disabledCityIdsSet.has(cityId)) {
            syncedValue.push(formatCityOptionValue(cityId));
          }
        });
      });

      removedCountryIds.forEach((countryId) => {
        const countryCities = citiesByCountryMap.get(countryId) ?? [];
        const cityValuesToRemove = new Set(
          filterMap(
            countryCities,
            (city) => !disabledCityIdsSet.has(city.originalData.id),
            (city) => formatCityOptionValue(city.originalData.id),
          ),
        );

        syncedValue = syncedValue.filter((item) => !cityValuesToRemove.has(item));
      });

      const selectedCityIdsInResult = new Set(
        filterMap(syncedValue, (item) => item.startsWith(CITY_PREFIX), parseCityOptionValue).filter(
          (parsed): parsed is number => parsed !== null,
        ),
      );

      citiesByCountryMap.forEach((countryCities, countryId) => {
        const enabledCities = countryCities.filter((city) => !disabledCityIdsSet.has(city.originalData.id));
        const allCitiesSelected =
          enabledCities.length > 0 && enabledCities.every((city) => selectedCityIdsInResult.has(city.originalData.id));
        const countryOptionValue = formatCountryOptionValue(countryId);

        if (allCitiesSelected) {
          if (!syncedValue.includes(countryOptionValue)) {
            syncedValue.push(countryOptionValue);
          }
        } else {
          syncedValue = syncedValue.filter((item) => item !== countryOptionValue);
        }
      });

      return [...new Set(syncedValue)];
    },
    [internalValue, citiesByCountryMap, disabledCityIdsSet],
  );

  const handleUpdate = useCallback(
    (newValue: string[]) => {
      const syncedValue = syncSelectValue(newValue);

      setInternalValue(syncedValue);
    },
    [syncSelectValue],
  );

  const getSelectedCityIds = useCallback((): number[] => {
    const selectedCountryIds = filterMap(
      internalValue,
      (item) => item.startsWith(COUNTRY_PREFIX),
      parseCountryOptionValue,
    ).filter((parsed): parsed is number => parsed !== null);

    const selectedCityIds = filterMap(
      internalValue,
      (item) => item.startsWith(CITY_PREFIX),
      parseCityOptionValue,
    ).filter((parsed): parsed is number => parsed !== null);

    const cityIdsFromCountries = new Set<number>();

    selectedCountryIds.forEach((countryId) => {
      const countryCities = citiesByCountryMap.get(countryId) ?? [];

      countryCities.forEach((city) => {
        const cityId = city.originalData.id;

        if (!disabledCityIdsSet.has(cityId)) {
          cityIdsFromCountries.add(cityId);
        }
      });
    });

    return [...new Set([...cityIdsFromCountries, ...selectedCityIds])];
  }, [internalValue, citiesByCountryMap, disabledCityIdsSet]);

  const onApply = useCallback(() => {
    const cityIds = getSelectedCityIds();

    onChange?.(cityIds);
    setIsOpen(false);
  }, [getSelectedCityIds, onChange]);

  const isLoading = countriesLoading || citiesLoading;

  useEffect(() => {
    setInternalValue(initialValueFromProps);
  }, [initialValueFromProps]);

  return (
    <Select
      width={'max'}
      multiple
      hasCounter
      filterable
      filterPlaceholder={t('filterPlaceholder')}
      popupWidth={340}
      popupClassName={s.popup}
      options={options}
      value={internalValue}
      open={isOpen}
      onOpenChange={setIsOpen}
      onUpdate={handleUpdate}
      loading={isLoading}
      disabled={disabled}
      renderControl={({ ref, triggerProps: { onClick } }) => (
        <Button
          width={'max'}
          view={'normal'}
          size={'l'}
          ref={ref}
          onClick={onClick}
          component={'span'}
          disabled={disabled}
          qa={'locations-tree-add-city-button'}
        >
          <Icon className={s.icon} data={Plus} size={16} />
          {t('buttonLabel')}
        </Button>
      )}
      renderPopup={({ renderFilter, renderList }) => (
        <div className={s.popupContent}>
          <div className={s.filterWrapper}>{renderFilter()}</div>
          <div className={s.listWrapper}>{renderList()}</div>
          <div className={s.footer}>
            <Button view={'normal'} size={'l'} width={'max'} onClick={onApply}>
              {t('apply')}
            </Button>
          </div>
        </div>
      )}
    />
  );
};
