import { type AccordionProps, Accordion as GravityAccordion } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, type PropsWithChildren } from 'react';

import s from './Accordion.module.scss';

type TAccordionProps = PropsWithChildren<{
  header: React.ReactNode;
  onExpandedChange?: (expanded: boolean) => void;
  className?: string;
  innerContentClassName?: string;
  startContentAdornment?: React.ReactNode;
  size?: AccordionProps['size'];
  isExpanded?: boolean;
}>;

export const Accordion: FC<TAccordionProps> = ({
  header,
  children,
  onExpandedChange,
  className,
  innerContentClassName,
  startContentAdornment,
  size = 'm',
  isExpanded,
}) => {
  return (
    <GravityAccordion className={clsx(s.root, className)} size={size}>
      <GravityAccordion.Item summary={header} onUpdate={onExpandedChange} expanded={isExpanded}>
        {startContentAdornment}
        <div className={clsx(s.innerContent, innerContentClassName)}>{children}</div>
      </GravityAccordion.Item>
    </GravityAccordion>
  );
};
