import { useMemo } from 'react';

import { useUserStore } from 'entities/User';
import { UserRole } from 'entities/User/api/types';

export const useCanAddRoom = (): boolean => {
  const user = useUserStore((s) => s.data);

  return useMemo(() => {
    if (!user) {
      return false;
    }

    return user.groups.includes(UserRole.ReadWrite);
  }, [user]);
};
