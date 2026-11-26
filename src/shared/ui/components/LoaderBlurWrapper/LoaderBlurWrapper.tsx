import { Loader } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, type ReactNode } from 'react';

import s from './LoaderBlurWrapper.module.scss';

type TLoaderBlurWrapperProps = {
  loading: boolean;
  className?: string;
  contentClassName?: string;
  children: ReactNode | ReactNode[];
};

export const LoaderBlurWrapper: FC<TLoaderBlurWrapperProps> = (props) => {
  const { loading, className, contentClassName, children } = props;

  const isChildEmpty = children && Array.isArray(children) && children.length === 0;

  return (
    <div className={clsx(s.root, className)} aria-busy={loading} data-loading={loading ? '' : undefined}>
      <div className={clsx(s.content, loading && s.contentLoading, contentClassName)}>
        {isChildEmpty ? <div className={s.contentEmpty} /> : children}
      </div>
      {loading ? <Loader className={s.loader} size={'m'} /> : null}
    </div>
  );
};
