import { Skeleton, type SkeletonProps } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import s from './TextSkeleton.module.scss';

type TTextSkeletonProps = SkeletonProps & {
  variant: 'body-1' | 'caption-1' | 'subheader-1' | 'header-2';
};

export const TextSkeleton: FC<TTextSkeletonProps> = ({ variant, ...props }) => (
  <Skeleton {...props} className={clsx(props.className, s[variant])} />
);
