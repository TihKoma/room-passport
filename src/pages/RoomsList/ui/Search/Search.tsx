import { Magnifier } from '@gravity-ui/icons';
import { Icon, Label, TextInput } from '@gravity-ui/uikit';
import { useDebounceValue } from '@yandex-infradev/shared/hooks';
import { type FC, useCallback, useEffect, useRef, useState } from 'react';

import { searchRooms, useRoomListStore } from 'entities/Room';
import { TEST_ID } from 'shared/const/testid';

import { useTranslation } from '../../i18n';

import s from './Search.module.scss';

export const Search: FC = () => {
  const { t } = useTranslation();
  const isMountedRef = useRef(false);

  const { data, search } = useRoomListStore();
  const [value, setValue] = useState(search ?? '');
  const debouncedValue = useDebounceValue(value, 300);

  const onUpdate = useCallback(
    (newValue: string) => {
      if (newValue !== value) {
        setValue(newValue);
      }
    },
    [value],
  );

  useEffect(() => {
    if (!isMountedRef.current) {
      isMountedRef.current = true;

      return;
    }

    const trimmedValue = debouncedValue.trim();

    if (trimmedValue) {
      searchRooms(trimmedValue);
    }
  }, [debouncedValue]);

  // Не используем debounce, чтобы не было задержки при очистке поля
  useEffect(() => {
    if (value === '' && isMountedRef.current) {
      searchRooms(value);
    }
  }, [value]);

  return (
    <div className={s.root}>
      <TextInput
        qa={TEST_ID.roomsListPage.searchInput}
        value={value}
        onUpdate={onUpdate}
        placeholder={t('search')}
        size={'l'}
        className={s.input}
        startContent={<Icon data={Magnifier} size={16} className={s.icon} />}
        endContent={<Label size={'m'}>{data?.total ?? 0}</Label>}
        hasClear
      />
    </div>
  );
};
