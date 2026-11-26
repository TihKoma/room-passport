import { useEvent } from '@yandex-infradev/shared/hooks';

import { useListLoaderStore } from '../store';
import { type OptionsEntity } from '../types';

export type TListPrefetcherProps = {
  entities: OptionsEntity[];
  refetchExisting?: boolean;
};

export const useEntityOptionsPrefetcher = () => {
  const loadEntity = useListLoaderStore((st) => st.loadEntity);

  return useEvent(async ({ entities, refetchExisting = false }: TListPrefetcherProps) => {
    const { entityState } = useListLoaderStore.getState();
    const entitiesToPrefetch = refetchExisting
      ? entities
      : entities.filter((entity) => entityState[entity].list === null);

    await Promise.all(entitiesToPrefetch.map((entity) => loadEntity({ entity })));
  });
};
