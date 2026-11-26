import { type FC } from 'react';
import { useController } from 'react-hook-form';
// eslint-disable-next-line import/no-unresolved
import { type UseControllerProps } from 'react-hook-form/dist/types/controller';

import { LocationsTreeCheckbox } from '../LocationsTreeCheckbox';

type TFormLocationsTreeCheckboxProps = {
  name: string;
  rules?: UseControllerProps['rules'];
  readonly?: boolean;
};

export const FormLocationsTreeCheckbox: FC<TFormLocationsTreeCheckboxProps> = ({ name, rules, readonly }) => {
  const {
    field: { value, onChange },
  } = useController({ name, rules });

  return <LocationsTreeCheckbox value={value} onChange={onChange} readonly={readonly} />;
};
