import { getLanguage } from 'shared/lib/i18n';

import { rum } from '../rum';
import { createStore } from '../zustand';

import { getEntityPaginatedList } from './api';
import {
  OptionsEntity,
  type TEntityOption,
  type TListEntityMapping,
  type TLoadEntityProps,
  type TResponseOption,
} from './types';

type TListLoaderStore = {
  entityState: {
    [KEY in OptionsEntity]: {
      isLoading: boolean;
      list: TEntityOption<KEY>[] | null;
    };
  };
};

const mapToOptions = <ENTITY extends OptionsEntity>(options: TResponseOption[]): TEntityOption<ENTITY>[] => {
  const lang = getLanguage();

  return options.map((option) => {
    return {
      value: typeof option.id === 'string' ? option.id : option.id.toString(),
      content: typeof option.name === 'string' ? option.name : option.name[lang],
      originalData: option as TListEntityMapping[ENTITY],
    };
  });
};

const initialState: TListLoaderStore = {
  entityState: Object.values(OptionsEntity).reduce(
    (accumulator, entity) => {
      accumulator[entity] = { isLoading: false, list: null };

      return accumulator;
    },
    {} as TListLoaderStore['entityState'],
  ),
};

export const useListLoaderStore = createStore(initialState, (setState, getState) => {
  return {
    loadEntity: async <ENTITY extends OptionsEntity>({ entity, forceRefresh = false }: TLoadEntityProps<ENTITY>) => {
      const entityState = getState().entityState[entity];

      if (entityState.isLoading || (entityState.list !== null && forceRefresh)) {
        return;
      }

      try {
        setState((state) => {
          state.entityState[entity].isLoading = true;
        });
        const data = await getEntityPaginatedList(entity);

        setState((state) => {
          state.entityState[entity as ENTITY] = {
            isLoading: false,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            list: mapToOptions<ENTITY>(data) as any,
          };
        });
      } catch (error) {
        rum.logError({
          error,
          block: `shared.lib.listLoader.loadEntity.${entity}`,
        });
      } finally {
        setState((state) => {
          state.entityState[entity].isLoading = false;
        });
      }
    },
  };
});

export const getEntityOptionsList = <ENTITY extends OptionsEntity = OptionsEntity>(entity: ENTITY) =>
  useListLoaderStore.getState().entityState[entity].list;
