import { type SelectOption } from '@gravity-ui/uikit';

import { useEntityOptionsList } from 'shared/lib/entityOptions';
import { type OptionsEntity } from 'shared/lib/entityOptions/types';

import { FormSelect, type TFormSelectProps } from '../FormSelect';

const EMPTY_ARRAY: SelectOption[] = [];

type TFormEntitySelectProps = Omit<TFormSelectProps, 'options' | 'loading'> & {
  entity: OptionsEntity;
};

export const FormEntitySelect = (props: TFormEntitySelectProps) => {
  const { entity, ...restProps } = props;
  const { list, isLoading } = useEntityOptionsList({ entity });

  return <FormSelect {...restProps} options={list ?? EMPTY_ARRAY} loading={isLoading} />;
};
