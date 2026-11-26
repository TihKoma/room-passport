export const routes = {
  roomsList: '/',
  room: '/room/:roomId',
  wallpapers: '/wallpapers',
  gallery: '/wallpapers/gallery',
} as const;

export { getRoute } from '@yandex-infradev/shared/getRoute';
