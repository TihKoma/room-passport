import { ArrowLeft } from '@gravity-ui/icons';
import { Button, Icon, Text } from '@gravity-ui/uikit';
import type { FC, ReactNode } from 'react';
import { Link } from 'react-router';

import { type routes } from 'shared/const/routes';

import s from './PageLayout.module.scss';

type PageLayoutProps = {
  title: ReactNode;
  children: ReactNode;
  actions?: ReactNode;
  backButtonRoute?: (typeof routes)[keyof typeof routes];
};

export const PageLayout: FC<PageLayoutProps> = (props) => {
  const { title, actions, backButtonRoute, children } = props;

  return (
    <div className={s.root}>
      <div className={s.header}>
        <div className={s.title}>
          {backButtonRoute ? (
            <Button view={'flat'} size={'l'} component={Link} to={backButtonRoute} className={s.backButton}>
              <Icon data={ArrowLeft} />
            </Button>
          ) : null}

          {typeof title === 'string' ? (
            <Text variant={'header-1'} as={'h2'} ellipsis>
              {title}
            </Text>
          ) : (
            title
          )}
        </div>

        {actions ? <div className={s.actions}>{actions}</div> : null}
      </div>

      <div className={s.content}>{children}</div>
    </div>
  );
};
