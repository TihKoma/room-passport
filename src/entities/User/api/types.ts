import { type TLanguage } from 'shared/lib/i18n';

export enum UserRole {
  ReadOnly = 'Просмотр',
  ReadWrite = 'Просмотр и редактирование',
  RoomPublicDescriptionEdit = 'Редактирование публичного описания',
  WallpaperReadWrite = 'Просмотр и редактирование обоев',
}

export type TGetUserInfoResponse = {
  login: string;
  groups: UserRole[];
  language: TLanguage;
};
