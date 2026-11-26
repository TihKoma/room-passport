import { Text, TextInput, type TextInputProps } from '@gravity-ui/uikit';
import { useController } from 'react-hook-form';
// eslint-disable-next-line import/no-unresolved
import { type UseControllerProps } from 'react-hook-form/dist/types/controller';

import { TEST_ID } from 'shared/const/testid';

import s from './FormTextInput.module.scss';

type TFormTextInputProps = Omit<TextInputProps, 'onUpdate' | 'value'> & {
  name: string;
  rules?: UseControllerProps['rules'];
  maxLength?: number;
};

export const FormTextInput = (props: TFormTextInputProps) => {
  const { name, rules, maxLength, ...restProps } = props;
  const {
    field: { value, onChange },
    formState: { errors },
  } = useController({ name, rules });

  const error = errors[name]?.message;

  const handleChange = (inputValue: string) => {
    if (maxLength && inputValue.length > maxLength) {
      onChange(inputValue.slice(0, maxLength));
    } else {
      onChange(inputValue);
    }
  };

  return (
    <div className={s.root}>
      <TextInput
        qa={TEST_ID.components.FormField.field(name)}
        {...restProps}
        errorMessage={error as string | undefined}
        validationState={error ? 'invalid' : undefined}
        value={value ?? ''}
        onUpdate={handleChange}
      />
      {maxLength ? (
        <Text variant={'caption-2'} color={'secondary'}>{`${value?.length ?? 0}/${maxLength}`}</Text>
      ) : undefined}
    </div>
  );
};
