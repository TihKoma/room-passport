import { Suspense, lazy } from 'react';
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router';

import { UserRole } from 'entities/User';
import { NotFound } from 'pages';
import { routes } from 'shared/const/routes';
import { PageAccessGuard } from 'widgets/PageAccessGuard';

import { AppLayout } from '../AppLayout';

const RoomsListPage = lazy(() => import('pages/RoomsList').then((module) => ({ default: module.RoomsListPage })));
const RoomPage = lazy(() => import('pages/Room').then((module) => ({ default: module.RoomPage })));
const WallpapersPage = lazy(() => import('pages/Wallpapers').then((module) => ({ default: module.WallpapersPage })));
const GalleryPage = lazy(() => import('pages/Gallery').then((module) => ({ default: module.GalleryPage })));

const getBaseName = () => {
  if (!globalThis.location.host.includes('test')) {
    return;
  }

  const regex = /^(\/INFRADEV-\d+\/)/;

  return regex.exec(globalThis.location.pathname)?.[0];
};

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route Component={AppLayout}>
      <Route
        path={routes.roomsList}
        element={
          <PageAccessGuard requiredRoles={[UserRole.ReadOnly, UserRole.ReadWrite]}>
            <RoomsListPage />
          </PageAccessGuard>
        }
      />
      <Route
        path={routes.room}
        element={
          <PageAccessGuard requiredRoles={[UserRole.ReadOnly, UserRole.ReadWrite]}>
            <RoomPage />
          </PageAccessGuard>
        }
      />
      <Route
        path={routes.wallpapers}
        element={
          <PageAccessGuard requiredRoles={[UserRole.WallpaperReadWrite, UserRole.ReadOnly, UserRole.ReadWrite]}>
            <WallpapersPage />
          </PageAccessGuard>
        }
      />
      <Route
        path={routes.gallery}
        element={
          <PageAccessGuard requiredRoles={[UserRole.WallpaperReadWrite, UserRole.ReadOnly, UserRole.ReadWrite]}>
            <GalleryPage />
          </PageAccessGuard>
        }
      />
      <Route path={'*'} Component={NotFound} />
    </Route>,
  ),
  { basename: getBaseName() },
);

export const AppRouter = () => {
  return (
    <Suspense>
      <RouterProvider router={router} />
    </Suspense>
  );
};
