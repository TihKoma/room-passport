/* eslint-disable @stylistic/multiline-comment-style */
/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />
/// <reference types="@yandex-infradev/metrika-scripts/plugin" />

declare namespace React {
  type StatelessComponent<P> = React.FunctionComponent<P>;
}

// Типизация переменных окружений, доступных через import.meta.env.{ENV_NAME}
type ImportMetaEnv = {
  REACT_APP_VERSION: string;
  REACT_APP_NAME: string;
  REACT_CSP_NONCE: string;
  REACT_APP_OAUTH_TOKEN: string;
  REACT_Y_METRIKA_ID: string;
};

type Window = {
  yteamApp: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ym?: (...args: any[]) => void;
};
