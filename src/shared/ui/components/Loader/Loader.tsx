import { Loader as GravityLoader, type LoaderSize } from '@gravity-ui/uikit';
import { type FC } from 'react';

import s from './Loader.module.scss';

type TLoaderProps = {
  size?: LoaderSize;
  className?: string;
};

export const Loader: FC<TLoaderProps> = (props) => {
  const { size = 'm', className } = props;

  return (
    <div className={s.loaderContainer}>
      <GravityLoader size={size} className={className} />
    </div>
  );
};
