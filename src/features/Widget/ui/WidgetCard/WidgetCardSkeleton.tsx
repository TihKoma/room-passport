import { type PropsWithChildren, type ReactNode } from 'react';

import { TextSkeleton } from 'shared/ui';

import { WidgetCard } from './WidgetCard';

import s from './WidgetCard.module.scss';

type TWidgetCardSkeletonProps = PropsWithChildren<{
  title: ReactNode;
  className?: string;
  height?: number;
  withFooterButton?: boolean;
}>;

const EMPTY_FUNCTION = () => null;

export const WidgetCardSkeleton = (props: TWidgetCardSkeletonProps) => {
  const { title, children, className, withFooterButton, height } = props;

  return (
    <WidgetCard
      title={title}
      className={className}
      footerButton={
        withFooterButton
          ? {
              title: <TextSkeleton variant={'body-1'} />,
              onClick: EMPTY_FUNCTION,
              className: s.footerButtonSkeleton,
            }
          : undefined
      }
    >
      {children ?? (
        <div className={s.skeletonContent} style={height ? { height } : undefined}>
          {/** todo: переделать на скелетоны значений в ходе выполнения таски INFRADEV-18893 */}
          <TextSkeleton variant={'body-1'} className={s.skeletonRow} />
          <TextSkeleton variant={'body-1'} className={s.skeletonRow} />
          <TextSkeleton variant={'body-1'} className={s.skeletonRow} />
        </div>
      )}
    </WidgetCard>
  );
};
