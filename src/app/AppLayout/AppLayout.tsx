import { type FC } from 'react';

import { useUserStore } from 'entities/User';
import { rum } from 'shared/lib/rum';
import { ErrorBoundary, Loader } from 'shared/ui/components';
import { AsideHeader } from 'widgets/AsideHeader';

import { AppOutlet } from '../AppOutlet';

export const AppLayout: FC = () => {
  rum.useUpdatePage();

  const { isLoading } = useUserStore();

  return (
    <AsideHeader>
      {isLoading ? (
        <Loader />
      ) : (
        <ErrorBoundary block={`AppLayout-${globalThis.location.pathname}`}>
          <AppOutlet />
        </ErrorBoundary>
      )}
    </AsideHeader>
  );
};
