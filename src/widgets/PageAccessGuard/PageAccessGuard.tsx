import { type FC, type ReactNode } from 'react';

import { type UserRole, useUserStore } from 'entities/User';
import AccessDeniedImage from 'shared/images/403_image.svg?react';
import { ErrorPageLayout } from 'widgets/ErrorPageLayout';
import { useTranslation } from 'widgets/PageAccessGuard/ErrorPageGuard.i18n';

type TAccessGuardProps = {
  children: ReactNode;
  requiredRoles: UserRole[];
};

export const PageAccessGuard: FC<TAccessGuardProps> = (props) => {
  const { children, requiredRoles } = props;
  const { t } = useTranslation();

  const user = useUserStore((s) => s.data);
  const hasAccess = user?.groups?.some((role) => requiredRoles.includes(role));

  if (!hasAccess) {
    return (
      <ErrorPageLayout
        image={<AccessDeniedImage />}
        title={t('error403Title')}
        description={t('error403Description')}
      />
    );
  }

  return children;
};
