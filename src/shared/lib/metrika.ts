import { Y_METRIKA_ID } from 'shared/const/env';

export enum ReachGoal {}

const parseCookie = (cookie: string) => {
  const entries = cookie.split(';').map((token) => {
    return token.trim().split('=');
  });

  return Object.fromEntries(entries);
};

/** Логирует цель в Яндекс Метрику, подробнее: https://yandex.ru/support/metrica/objects/reachgoal.html */
const logReachGoal = (goal: ReachGoal) => {
  // @ts-ignore/no-explicit-any
  if (typeof globalThis.ym === 'function') {
    const cookies = parseCookie(document.cookie);

    // @ts-ignore/no-explicit-any
    globalThis.ym(Y_METRIKA_ID, 'reachGoal', goal, {
      // eslint-disable-next-line
      staff_login: cookies.yandex_login,
    });
  } else {
    // eslint-disable-next-line no-console
    console.log('LOG Y METRIKA GOAL', goal);
  }
};

export const metrika = {
  logReachGoal,
};
