import { Xmark } from '@gravity-ui/icons';
import { DrawerItem, Drawer as GravityDrawer } from '@gravity-ui/navigation';
import { Button, Icon, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, useEffect } from 'react';
import { createPortal } from 'react-dom';

import { type TDrawerProps } from './types';

import s from './Drawer.module.scss';

export const Drawer: FC<TDrawerProps> = (props) => {
  const { id, visible = false, children, className, title, actions, onClose, qa } = props;

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = visible ? 'hidden' : originalOverflow;

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [visible]);

  return createPortal(
    <GravityDrawer className={s.root} veilClassName={s.veil} onEscape={onClose} onVeilClick={onClose}>
      <DrawerItem id={id} visible={visible} direction={'right'} className={clsx(s.drawer, className)}>
        <div className={s.header} data-qa={qa}>
          <div className={s.headerBlock}>
            <Button className={s.close} view={'outlined'} onClick={onClose} size={'l'}>
              <Icon data={Xmark} />
            </Button>
            <Text variant={'header-1'} className={s.title} ellipsis>
              {title}
            </Text>
          </div>
          <div className={s.headerBlock}>{actions}</div>
        </div>
        <div className={s.content}>{children}</div>
      </DrawerItem>
    </GravityDrawer>,
    globalThis.document.body,
  );
};
