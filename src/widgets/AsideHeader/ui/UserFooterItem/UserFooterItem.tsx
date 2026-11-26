import { FooterItem } from '@gravity-ui/navigation';
import { type MenuItem } from '@gravity-ui/navigation/build/esm/components/types';
import { Avatar } from '@gravity-ui/uikit';
import { type FC, useCallback } from 'react';

import { useUserStore } from 'entities/User';
import { TEST_ID } from 'shared/const/testid';
import { useShallow } from 'shared/lib/zustand';
import { TextSkeleton } from 'shared/ui';

import { getUserAvatarUrl } from '../../lib/getUserAvatarUrl';

const STAFF_URL = 'https://staff.yandex-team.ru';

type UserFooterItemProps = {
  compact: boolean;
};

export const UserFooterItem: FC<UserFooterItemProps> = ({ compact }) => {
  const [isLoading, login] = useUserStore(useShallow((s) => [s.isLoading, s.data?.login]));

  const itemWrapper = useCallback<NonNullable<MenuItem['itemWrapper']>>(
    ({ title }, makeItem) =>
      makeItem({
        icon: isLoading ? null : (
          <Avatar qa={TEST_ID.common.avatar} imgUrl={login ? getUserAvatarUrl(login) : ''} size={'m'} />
        ),
        title,
      }),
    [isLoading, login],
  );

  return (
    <FooterItem
      compact={compact}
      item={{
        qa: TEST_ID.common.userFooterItem,
        id: 'user',
        itemWrapper,
        title: isLoading ? <TextSkeleton variant={'body-1'} /> : login,
        link: login ? `${STAFF_URL}/${login}/` : undefined,
      }}
    />
  );
};
