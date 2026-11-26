import { $api } from 'shared/api';

import { type TGetUserInfoResponse } from './types';

export const getUserInfo = (): Promise<TGetUserInfoResponse> => {
  return $api.get<TGetUserInfoResponse>('/users/myself/').then((response) => {
    return response.data;
  });
};
