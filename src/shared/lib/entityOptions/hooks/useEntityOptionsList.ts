import { useEffect } from 'react';

import { useListLoaderStore } from '../store';
import { type OptionsEntity } from '../types';

export type TUseEntityOptionsProps<ENTITY extends OptionsEntity> = {
  entity?: ENTITY;
};

export const useEntityOptionsList = <ENTITY extends OptionsEntity>(props: TUseEntityOptionsProps<ENTITY>) => {
  const { entity } = props;
  const store = useListLoaderStore((st) => (entity ? st.entityState[entity] : null));
  const loadEntity = useListLoaderStore((st) => st.loadEntity);

  useEffect(() => {
    if (entity && store?.list === null) {
      void loadEntity({ entity });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entity]);

  return { isLoading: store?.isLoading, list: store?.list };
};
