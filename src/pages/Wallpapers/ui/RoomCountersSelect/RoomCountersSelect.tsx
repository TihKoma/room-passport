import { Button, Select, type SelectOption } from '@gravity-ui/uikit';
import { useMemo } from 'react';

import { TEST_ID } from 'shared/const/testid';
import { OptionsEntity } from 'shared/lib/entityOptions/types';

import { useTranslation } from '../../lib';

import s from './RoomCountersSelect.module.scss';

export type RoomCountersSelectProps = {
  value: OptionsEntity;
  onChange: (entity: OptionsEntity) => void;
};

export const RoomCountersSelect = ({ value, onChange }: RoomCountersSelectProps) => {
  const { t } = useTranslation();

  const roomCounterTypeLabels: Record<string, string> = useMemo(
    () => ({
      [OptionsEntity.LOCATIONS_OFFICES]: t('roomCounterOffices'),
      [OptionsEntity.LOCATIONS_CITIES]: t('roomCounterCities'),
    }),
    [t],
  );

  const options: SelectOption[] = useMemo(() => {
    return Object.entries(roomCounterTypeLabels).map(([entity, label]) => ({
      value: entity,
      content: label,
    }));
  }, [roomCounterTypeLabels]);

  return (
    <Select
      className={s.root}
      options={options}
      value={[value]}
      onUpdate={(values) => {
        onChange(values[0] as OptionsEntity);
      }}
      size={'m'}
      renderControl={({ ref, triggerProps: { onClick } }) => (
        <Button view={'normal'} size={'m'} ref={ref} onClick={onClick} component={'span'}>
          {`${t('roomCounterTypeLabel')} ${roomCounterTypeLabels[value]}`}
        </Button>
      )}
      qa={TEST_ID.wallpapersListPage.roomCountersEntitySelect}
    />
  );
};
