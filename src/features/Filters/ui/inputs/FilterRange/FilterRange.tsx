import { Xmark } from '@gravity-ui/icons';
import { Button, Icon, Popover, Text, TextInput } from '@gravity-ui/uikit';
import { type FC, useEffect, useMemo, useState } from 'react';

import { TEST_ID } from 'shared/const/testid';

import { useTranslation } from '../../../Filters.i18n';
import { useFiltersContext } from '../../../model/FiltersProvider';
import type { TFilterEntityKey, TFilterRangeTypeValue } from '../../../types';

import s from './FilterRange.module.scss';

type TFilterRangeProps = {
  filterEntity: TFilterEntityKey;
  label: string;
  info?: string;
};

export const FilterRange: FC<TFilterRangeProps> = ({ filterEntity, label, info }) => {
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);

  const { filterValues, addFilterValue, deleteFilter, useTranslation: useTranslationExternal } = useFiltersContext();
  const { t: tFunctionExternal } = useTranslationExternal();

  const { filterRangeValue, filterValueLabel } = useMemo(() => {
    const filterValue = filterValues[filterEntity];
    const isRangeValue = filterValue && 'from' in filterValue && 'to' in filterValue;

    if (!isRangeValue) {
      return { filterRangeValue: undefined, filterValueLabel: null };
    }

    let valueLabel: string | null = null;

    const fromNumber = filterValue.from;
    const toNumber = filterValue.to;
    const hasBothValues =
      !Number.isNaN(fromNumber) && !Number.isNaN(toNumber) && fromNumber !== null && toNumber !== null;
    const hasFromValue = fromNumber !== null && !Number.isNaN(fromNumber);
    const hasToValue = toNumber !== null && !Number.isNaN(toNumber);

    if (hasBothValues) {
      valueLabel = `${tFunctionExternal(label)}: ${filterValue.from}-${filterValue.to}`;
    } else if (hasFromValue) {
      valueLabel = `${tFunctionExternal(label)}: ${t('from').toLowerCase()} ${filterValue.from}`;
    } else if (hasToValue) {
      valueLabel = `${tFunctionExternal(label)}: ${t('to').toLowerCase()} ${filterValue.to}`;
    }

    return { filterRangeValue: { from: filterValue.from, to: filterValue.to }, filterValueLabel: valueLabel };
  }, [filterValues, filterEntity, tFunctionExternal, label, t]);

  const [fromValue, setFromValue] = useState(filterRangeValue?.from?.toString() ?? '');
  const [toValue, setToValue] = useState(filterRangeValue?.to?.toString() ?? '');

  const onSubmit = () => {
    const fromNumber = Number.parseInt(fromValue, 10);
    const toNumber = Number.parseInt(toValue, 10);
    const hasBothValues = !Number.isNaN(fromNumber) && !Number.isNaN(toNumber);
    const hasFromValue = !Number.isNaN(fromNumber);
    const hasToValue = !Number.isNaN(toNumber);
    let rangeValue: TFilterRangeTypeValue | null = null;

    if (hasBothValues) {
      rangeValue = { from: fromNumber, to: toNumber };
    } else if (hasFromValue) {
      rangeValue = { from: fromNumber, to: null };
    } else if (hasToValue) {
      rangeValue = { from: null, to: toNumber };
    }

    addFilterValue(filterEntity, rangeValue);
    setIsOpen(false);
  };

  useEffect(() => {
    const isEmptyValue = !filterRangeValue || (filterRangeValue?.from === null && filterRangeValue?.to === null);

    if (isEmptyValue) {
      setIsOpen(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Popover
      open={isOpen}
      trigger={'click'}
      placement={'bottom-start'}
      content={
        <div className={s.popupRoot} data-qa={TEST_ID.roomsListPage.filter.range(filterEntity)}>
          <div className={s.popupTitle}>
            <Text variant={'subheader-1'}>{(info && tFunctionExternal(info)) || tFunctionExternal(label)}</Text>
          </div>
          <div className={s.popupContent}>
            <TextInput
              view={'normal'}
              type={'number'}
              label={`${t('from')}:`}
              value={fromValue}
              onChange={(event) => setFromValue(event.target.value)}
            />
            <TextInput
              view={'normal'}
              type={'number'}
              label={`${t('to')}:`}
              value={toValue}
              onChange={(event) => setToValue(event.target.value)}
            />
          </div>
          <div className={s.popupFooter}>
            <Button view={'normal'} size={'l'} width={'max'} onClick={onSubmit}>
              {t('submit')}
            </Button>
          </div>
        </div>
      }
      onOpenChange={setIsOpen}
    >
      <Button view={'normal'} size={'m'}>
        <div className={s.filterButtonContent}>
          {filterValueLabel ?? tFunctionExternal(label)}
          <span className={s.deleteButton} onClick={() => deleteFilter(filterEntity)}>
            <Icon data={Xmark} />
          </span>
        </div>
      </Button>
    </Popover>
  );
};
