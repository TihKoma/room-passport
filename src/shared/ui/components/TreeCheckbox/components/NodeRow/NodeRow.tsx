import { Checkbox, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, type ReactNode } from 'react';

import { exhaustiveCheck } from 'shared/lib/exhaustiveCheck';
import type { TCheckboxState } from 'shared/ui';

import s from './NodeRow.module.scss';

type TNodeRowProps = {
  label: ReactNode;
  state: TCheckboxState;
  endAdornment?: ReactNode;
  className?: string;
  onCheck: (checked: boolean) => void;
  disabled?: boolean;
  readonly?: boolean;
};

const stateToCheckboxProps = (state: TCheckboxState): { checked: boolean; indeterminate: boolean } => {
  switch (state) {
    case 'checked': {
      return { checked: true, indeterminate: false };
    }

    case 'indeterminate': {
      return { checked: false, indeterminate: true };
    }

    case 'unchecked': {
      return { checked: false, indeterminate: false };
    }

    default: {
      exhaustiveCheck(state, 'shared.ui.components.TreeCheckbox.components.NodeRow.stateToCheckboxProps');

      return state;
    }
  }
};

const handleStopPropagation = (event: React.MouseEvent<HTMLSpanElement>) => {
  event.stopPropagation();
};

export const NodeRow: FC<TNodeRowProps> = ({ label, state, onCheck, endAdornment, className, disabled, readonly }) => {
  const { checked, indeterminate } = stateToCheckboxProps(state);
  const isDisabled = disabled ?? readonly;

  return (
    <div className={clsx(s.row, className)}>
      {readonly ? null : (
        <span onClick={isDisabled ? undefined : handleStopPropagation}>
          <Checkbox
            checked={checked}
            indeterminate={indeterminate}
            onUpdate={isDisabled ? undefined : onCheck}
            size={'m'}
            disabled={isDisabled}
          />
        </span>
      )}
      {typeof label === 'string' ? (
        <Text className={s.label} variant={'body-1'}>
          {label}
        </Text>
      ) : (
        label
      )}
      {endAdornment}
    </div>
  );
};
