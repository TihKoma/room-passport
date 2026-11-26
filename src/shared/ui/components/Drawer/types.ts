import type { PropsWithChildren } from 'react';

export type TDrawerProps = {
  id: string;
  visible?: boolean;
  onClose: () => void;
  className?: string;
  title?: string;
  actions?: React.ReactNode | React.ReactNode[];
  qa?: string;
} & PropsWithChildren;
