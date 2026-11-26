import { CircleInfo } from '@gravity-ui/icons';
import { Text, Tooltip } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, type ReactNode } from 'react';

import s from './FormField.module.scss';

type TFormFieldProps = {
  label?: string;
  tooltip?: string;
  children: ReactNode;
  required?: boolean;
  className?: string;
  /**
   * @default vertical
   */
  variant?: 'horizontal' | 'vertical';
};

/**
 * Универсальный компонент для отображения поля формы с лейблом и тултипом
 */
export const FormField: FC<TFormFieldProps> = (props) => {
  const { label, tooltip, children, required, className, variant = 'vertical' } = props;

  return (
    <div className={clsx(s.field, className, s[`field_${variant}`])}>
      <div className={clsx(s.labelContainer, s[`labelContainer_${variant}`])}>
        {label ? (
          <Text className={s.label} color={variant === 'vertical' ? 'primary' : 'secondary'}>
            {label}
            {required ? <span className={s.required}> *</span> : null}
          </Text>
        ) : null}
        {tooltip ? (
          <Tooltip content={tooltip} className={s.tooltip}>
            <div className={s.tooltipTrigger}>
              <CircleInfo />
            </div>
          </Tooltip>
        ) : null}
      </div>
      {children}
    </div>
  );
};
