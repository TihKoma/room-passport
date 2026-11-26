import { Select } from '@gravity-ui/uikit';
import type { SelectProps } from '@gravity-ui/uikit/build/esm/components/Select/types';
import { useController } from 'react-hook-form';
// eslint-disable-next-line import/no-unresolved
import { type UseControllerProps } from 'react-hook-form/dist/types/controller';

import { TEST_ID } from 'shared/const/testid';

export type TFormSelectProps = Omit<SelectProps, 'onUpdate' | 'value'> & {
  name: string;
  rules?: UseControllerProps['rules'];
};

export const FormSelect = (props: TFormSelectProps) => {
  const { name, rules, ...restProps } = props;
  const {
    field: { value, onChange },
    formState: { errors },
  } = useController({ name, rules });

  const error = errors[name]?.message;

  return (
    <Select
      qa={TEST_ID.components.FormField.field(name)}
      {...restProps}
      errorMessage={typeof error === 'string' ? error : undefined}
      validationState={error ? 'invalid' : undefined}
      value={value}
      onUpdate={onChange}
    />
  );
};
