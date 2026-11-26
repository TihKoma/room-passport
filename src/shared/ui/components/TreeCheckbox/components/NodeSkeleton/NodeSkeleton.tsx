import { Skeleton } from '@gravity-ui/uikit';
import { type FC } from 'react';

import s from './NodeSkeleton.module.scss';

const SKELETON_ROWS_COUNT = 3;

export const NodeSkeleton: FC = () => (
  <div className={s.root}>
    {Array.from({ length: SKELETON_ROWS_COUNT }, (_, index) => (
      <div key={index} className={s.row}>
        <Skeleton className={s.checkboxPlaceholder} />
        <Skeleton className={s.label} />
      </div>
    ))}
  </div>
);
