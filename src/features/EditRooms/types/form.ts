import { type OptionsEntity } from 'shared/lib/entityOptions/types';

export type TFormFieldDescriptor =
  | {
      type: 'string';
    }
  | {
      type: 'number';
    }
  | {
      type: 'boolean';
    }
  | {
      type: 'selectEntities';
      entity: OptionsEntity;
      multiple?: boolean;
      convertToNumber?: boolean;
    };

export type TFormDescriptor = Record<string, TFormFieldDescriptor>;

type TValueTypeMapping = {
  string: string;
  number: number | null;
  boolean: boolean;
  selectEntities: string[];
};

export type TFormValuesFromDescriptor<DESCRIPTOR extends TFormDescriptor> = {
  [KEY in keyof DESCRIPTOR]: TValueTypeMapping[DESCRIPTOR[KEY]['type']];
};
