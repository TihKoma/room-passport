import { Switch, type SwitchProps } from '@gravity-ui/uikit';
import { useController } from 'react-hook-form';
// eslint-disable-next-line import/no-unresolved
import { type UseControllerProps } from 'react-hook-form/dist/types/controller';

import { TEST_ID } from 'shared/const/testid';

type TFormSwitchProps = Omit<SwitchProps, 'onUpdate' | 'checked'> & {
  name: string;
  rules?: UseControllerProps['rules'];
};

export const FormSwitch = (props: TFormSwitchProps) => {
  const { name, rules, ...restProps } = props;
  const {
    field: { value, onChange },
  } = useController({ name, rules });

  return (
    <Switch
      qa={TEST_ID.components.FormField.field(name)}
      size={'l'}
      {...restProps}
      checked={value ?? false}
      onUpdate={onChange}
    />
  );
};
