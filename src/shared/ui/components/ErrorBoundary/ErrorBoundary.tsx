import { type FC, type PropsWithChildren } from 'react';
import { ErrorBoundary as ErrorBoundaryBase, type ErrorBoundaryProps } from 'react-error-boundary';

import { handleError } from '../../../lib/handleError';
import { ErrorFallback } from '../ErrorFallback';

export const ErrorBoundary: FC<
  PropsWithChildren<
    Pick<ErrorBoundaryProps, 'fallbackRender' | 'onError'> & {
      className?: string;
      block: string;
    }
  >
> = (props) => {
  const { children, fallbackRender, onError, className, block } = props;

  return (
    <ErrorBoundaryBase
      fallbackRender={fallbackRender || (() => <ErrorFallback className={className} />)}
      onError={
        onError ||
        ((error) => {
          handleError({ error, block });
        })
      }
    >
      {children}
    </ErrorBoundaryBase>
  );
};
