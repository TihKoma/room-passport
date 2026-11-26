import { createGetUrl } from '@yandex-infradev/shared/api';

import { ENTITY_OPTIONS_TRANSFORMERS, OPTIONS_FOR_ENTITIES_MAPPING } from 'shared/lib/entityOptions/constants';
import { rum } from 'shared/lib/rum';

import { $api } from '../../api';
import { type TPaginator } from '../../types';

import { type OptionsEntity, type TListEntityMapping } from './types';

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 1000;

const isPaginator = (data: unknown): data is TPaginator<Record<string, unknown>> => {
  return (
    !Array.isArray(data) && data !== null && typeof data === 'object' && 'page' in data && typeof data.page === 'number'
  );
};

const getUrl = createGetUrl('', { withTrailingSlash: false });

export const getEntityPaginatedList = <ENTITY extends OptionsEntity>(
  entity: ENTITY,
  limit: number = DEFAULT_LIMIT,
  page: number = DEFAULT_PAGE,
): Promise<TListEntityMapping[ENTITY][]> => {
  return $api.get(getUrl(`${OPTIONS_FOR_ENTITIES_MAPPING[entity]}`, { _limit: limit, page })).then((response) => {
    const mapper = ENTITY_OPTIONS_TRANSFORMERS[entity];

    if (mapper !== undefined) {
      return mapper(response.data);
    }

    if (isPaginator(response.data)) {
      return response.data.result;
    }

    if (Array.isArray(response.data)) {
      return response.data;
    }

    rum.logError({
      block: 'shared.lib.entityOptions.api',
      error: `Unknown structure for entity: "${entity}"`,
    });

    return [];
  });
};
