import { type FC, type ReactNode } from 'react';

import { type UserRole, useUserStore } from 'entities/User';

type TAccessGuardProps = {
  children: ReactNode;
  requiredRoles: UserRole[];
};

export const AccessGuard: FC<TAccessGuardProps> = (props) => {
  const { children, requiredRoles } = props;

  const user = useUserStore((s) => s.data);

  const hasAccess = user?.groups.some((role) => requiredRoles.includes(role));

  return hasAccess ? children : null;
};
