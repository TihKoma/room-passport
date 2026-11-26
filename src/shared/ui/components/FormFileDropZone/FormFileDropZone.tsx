import { useController } from 'react-hook-form';
// eslint-disable-next-line import/no-unresolved
import { type UseControllerProps } from 'react-hook-form/dist/types/controller';

import { TEST_ID } from 'shared/const/testid';

import { FileDropZone, type TFileDropZoneProps } from '../FileDropZone';

type TFormFileDropZoneProps = Omit<TFileDropZoneProps, 'onUpdate' | 'value'> & {
  name: string;
  rules?: UseControllerProps['rules'];
};

export const FormFileDropZone = (props: TFormFileDropZoneProps) => {
  const { name, rules, ...restProps } = props;
  const {
    field: { value, onChange },
    formState: { errors },
  } = useController({ name, rules });

  const error = errors[name]?.message;

  return (
    <FileDropZone
      qa={TEST_ID.components.FormField.field(name)}
      {...restProps}
      errorMessage={error as string | undefined}
      value={value ?? null}
      onChange={onChange}
    />
  );
};
