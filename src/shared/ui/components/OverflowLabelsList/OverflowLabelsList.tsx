import { Button, Label, type LabelProps, Popover } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type Dispatch, type FC, type RefObject, type SetStateAction, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import styles from './OverflowLabelsList.module.scss';

const calculateVisibleCount = (
  rowRef: RefObject<HTMLDivElement | null>,
  listLength: number,
  setVisibleCount: Dispatch<SetStateAction<number>>,
) => {
  let count = listLength;

  flushSync(() => {
    setVisibleCount(count);
  });

  Array.from({ length: listLength }).forEach(() => {
    const rowElement = rowRef.current;

    const isRowContentFits = rowElement && rowElement.scrollWidth >= rowElement.clientWidth + 1;

    if (!isRowContentFits) {
      return;
    }

    count--;

    flushSync(() => {
      setVisibleCount(count);
    });
  });
};

export type TOverflowLabelsListProps = {
  items: string[];
  className?: string;
  labelProps?: Omit<LabelProps, 'children'>;
};

export const OverflowLabelsList: FC<TOverflowLabelsListProps> = ({ items, className, labelProps }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef(items);

  itemsRef.current = items;

  const [visibleCount, setVisibleCount] = useState(items.length);

  const hasOverflow = visibleCount < items.length;

  useLayoutEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const resizeObserver = new ResizeObserver(() => {
      calculateVisibleCount(rowRef, itemsRef.current.length, setVisibleCount);
    });

    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, [items.length]);

  const hiddenItems = items.slice(visibleCount);
  const visibleItems = items.slice(0, visibleCount);

  return (
    <div ref={containerRef} className={clsx(styles.root, className)}>
      <div ref={rowRef} className={styles.row}>
        {visibleItems.map((itemText, itemIndex) => (
          <Label key={`visible-label-${itemIndex}`} {...labelProps}>
            {itemText}
          </Label>
        ))}
        {hasOverflow ? (
          <Popover
            trigger={'click'}
            content={
              <div
                className={styles.popupContent}
                onClick={(event) => {
                  event.stopPropagation();
                }}
              >
                {hiddenItems.map((itemText, itemIndex) => (
                  <Label key={`popup-label-${itemIndex}`} {...labelProps}>
                    {itemText}
                  </Label>
                ))}
              </div>
            }
          >
            <Button
              view={'normal'}
              size={labelProps?.size ?? 'xs'}
              className={styles.moreButton}
              onClick={(event) => {
                event.stopPropagation();
              }}
            >
              ...
            </Button>
          </Popover>
        ) : null}
      </div>
    </div>
  );
};
