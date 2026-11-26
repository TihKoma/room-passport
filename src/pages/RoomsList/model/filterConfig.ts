import { type TRoomListFilterViewModel } from 'entities/Room';
import { createFilterConfig } from 'features/Filters';
import { OptionsEntity, getEntityOptionsList } from 'shared/lib/entityOptions';

import { type TTranslationKeys, useTranslation } from '../i18n';

const { config: filterConfig, filters } = createFilterConfig<TRoomListFilterViewModel, TTranslationKeys>(
  useTranslation,
);

filterConfig.schema = [
  {
    label: 'location',
    schema: [
      filters.select('countries', {
        label: 'country',
        optionsFilterPlaceholder: 'searchByFilters',
        optionsEntity: OptionsEntity.COUNTRIES,
        onChange: (deleteFilter) => {
          deleteFilter('cities');
          deleteFilter('offices');
          deleteFilter('floor');
        },
      }),
      filters.select('cities', {
        label: 'city',
        optionsFilterPlaceholder: 'searchByFilters',
        optionsEntity: OptionsEntity.CITIES,
        filterOptions: (filterContext, options) => {
          const country = filterContext.filterValues.countries?.value;

          if (!country) {
            return options;
          }

          return options.filter((option) => option.originalData.country?.toString() === country);
        },
        onChange: (deleteFilter) => {
          deleteFilter('offices');
          deleteFilter('floor');
        },
      }),
      filters.select('offices', {
        label: 'bc',
        optionsFilterPlaceholder: 'searchByFilters',
        optionsEntity: OptionsEntity.OFFICES,
        filterOptions: (filterContext, options) => {
          const city = filterContext.filterValues.cities?.value;
          const cities = getEntityOptionsList(OptionsEntity.CITIES);
          const country = filterContext.filterValues.countries?.value;
          let allowedCity: Set<string> | null = null;

          if (!city && !country) {
            return options;
          }

          if (city) {
            allowedCity = new Set([city]);
          } else if (country) {
            allowedCity = new Set(
              cities
                ?.filter((option) => option.originalData.country?.toString() === country)
                .map((option) => option.value),
            );
          }

          return options.filter((option) => allowedCity?.has(option.originalData.city?.toString() ?? ''));
        },
        onChange: (deleteFilter) => {
          deleteFilter('floor');
          deleteFilter('roomType');
        },
      }),
      filters.select('floor', {
        label: 'floor',
        optionsFilterPlaceholder: 'searchByFilters',
        optionsEntity: OptionsEntity.FLOORS,
        filterOptions: (filterContext, options) =>
          options.filter(
            (option) => option.originalData.office?.toString() === filterContext.filterValues.offices?.value,
          ),
        isDisabled: (filterContext) => !filterContext.filterValues.offices?.value,
      }),
      filters.select('roomType', {
        label: 'roomType',
        optionsFilterPlaceholder: 'searchByFilters',
        optionsEntity: OptionsEntity.ROOM_TYPES,
      }),
    ],
  },
  {
    label: 'options',
    schema: [
      filters.select('hatch1', {
        label: 'hatch1',
        optionsFilterPlaceholder: 'searchByFilters',
        optionsEntity: OptionsEntity.HATCHES,
      }),
      filters.select('hatch2', {
        label: 'hatch2',
        optionsFilterPlaceholder: 'searchByFilters',
        optionsEntity: OptionsEntity.HATCHES,
      }),
      filters.select('hatch3', {
        label: 'hatch3',
        optionsFilterPlaceholder: 'searchByFilters',
        optionsEntity: OptionsEntity.HATCHES,
      }),
      filters.select('mountPads', {
        label: 'mountPads',
        optionsEntity: OptionsEntity.MOUNT_PADS,
      }),
      filters.select('mountCodecs', {
        label: 'mountCodec',
        optionsEntity: OptionsEntity.MOUNT_CODECS,
      }),
      filters.select('mountTv', {
        label: 'mountTv',
        optionsEntity: OptionsEntity.MOUNT_TV,
      }),
      filters.select('vcsControls', {
        label: 'vcsControls',
        optionsEntity: OptionsEntity.VCS_CONTROLS,
      }),
      filters.select('vendors', {
        label: 'vendors',
        optionsEntity: OptionsEntity.VENDORS,
      }),

      filters.numberRange('tableWidth', {
        label: 'tableWidth',
        info: 'setRangeInMm',
      }),
      filters.numberRange('tableLength', {
        label: 'tableLength',
        info: 'setRangeInMm',
      }),
      filters.numberRange('tableDiameter', {
        label: 'tableDiameter',
        info: 'setRangeInMm',
      }),
      filters.numberRange('distanceFromTvToFloor', {
        label: 'distanceFromTvToFloor',
        info: 'setRangeInMm',
      }),
      filters.numberRange('distanceFromTvToTable', {
        label: 'distanceFromTvToTable',
        info: 'setRangeInMm',
      }),
      filters.numberRange('roomArea', {
        label: 'roomArea',
        info: 'setRangeInM2',
      }),
      filters.numberRange('seats', {
        label: 'seats',
      }),
      filters.numberRange('additionalSeats', {
        label: 'additionalSeats',
      }),
    ],
  },
  {
    label: 'tumblers',
    schema: [
      filters.boolean('voice', {
        label: 'voice',
      }),
      filters.boolean('vip', {
        label: 'vip',
      }),
      filters.boolean('markerBoard', {
        label: 'markerBoard',
      }),
      filters.boolean('markerBoardCamera', {
        label: 'markerBoardCamera',
      }),
      filters.boolean('table', {
        label: 'table',
      }),
      filters.boolean('falseFloor', {
        label: 'falseFloor',
      }),
      filters.boolean('syncMeetingsToExo', {
        label: 'syncMeetingsToExo',
      }),
      filters.boolean('syncPrivateMeetings', {
        label: 'syncPrivateMeetings',
      }),
    ],
  },
];

export { filterConfig };
