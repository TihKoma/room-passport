export const getUserAvatarUrl = (login: string, size = 60) => {
  return `//center.yandex-team.ru/api/v1/user/${login}/avatar/${size}.jpg`;
};
