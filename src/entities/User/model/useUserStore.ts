import { handleError } from 'shared/lib/handleError';
import { setLanguage } from 'shared/lib/i18n';
import { createStore } from 'shared/lib/zustand';

import { getUserInfo } from '../api';
import { type TGetUserInfoResponse } from '../api';
import { t } from '../lib';

import { type TUserInfo } from './types';

type TUserState = {
  data: TUserInfo | null;
  isLoading: boolean;
};

const initialState: TUserState = {
  data: null,
  isLoading: true,
};

export const useUserStore = createStore(initialState, (setState) => {
  const setUserInfo = (userInfo?: TGetUserInfoResponse) => {
    setState({
      data: userInfo ?? null,
    });
  };

  const fetchUserInfo = async () => {
    setState({ data: null, isLoading: true });

    try {
      const data = await getUserInfo();

      setLanguage(data.language);
      setUserInfo(data);

      setState({ isLoading: false });
    } catch (error) {
      handleError({ error, message: t('getUserInfoError'), block: 'entities.User.useUserStore.fetchUserInfo' });

      setState({ isLoading: false });
    }
  };

  return { fetchUserInfo };
});

export const { fetchUserInfo } = useUserStore.getState();
