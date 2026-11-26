import react from '@vitejs/plugin-react';
import { vitePluginMetrika } from '@yandex-infradev/metrika-scripts/plugin';
import {
  csp,
  mergePolicies,
  YMetricaCSP,
} from '@yandex-infradev/vite-plugin-csp';
import { defineConfig, loadEnv } from 'vite';
import { checker } from 'vite-plugin-checker';
import svgr from 'vite-plugin-svgr';
import tsconfigPaths from 'vite-tsconfig-paths';
import { bundleStatsPlugin } from '@yandex-infradev/bundle-size/plugin';

import { createHmac } from 'node:crypto';
import path from "node:path";
import autoprefixer from "autoprefixer";

export default defineConfig(({ mode }) => {
  const configEnv = loadEnv(mode, process.cwd(), 'CONFIG');
  const env = loadEnv(mode, process.cwd(), 'REACT');
  const appName = env.REACT_APP_NAME;
  const appVersion = env.REACT_APP_VERSION;

  const getBasePath = () => {
    if (mode !== 'production') {
      return undefined;
    }

    if (env.REACT_APP_DEPLOY_FROM_BRANCH) {
      return `//cdn.example.com/test/${env.REACT_APP_DEPLOY_FROM_BRANCH}`;
    }

    return `//cdn.example.com/${createHmac('sha256', env.REACT_APP_NAME).update(env.REACT_APP_NAME).digest('hex')}`;
  };

  return {
    css: {
      modules: {
        localsConvention: 'camelCase',
        generateScopedName:
          mode === 'production' ? '[local]--[hash:base64:10]' : '[path][name]__[local]--[hash:base64:10]',
      },
      preprocessorOptions: {
        scss: {
          silenceDeprecations: ['legacy-js-api'],
        },
      },
      postcss: {
        plugins: [autoprefixer()]
      }
    },
    plugins: [
      vitePluginMetrika({
        appName,
        appVersion,
        mode,
        rumCounter: {},
        errorCounter: {
          project: `${appName}_frontend`,
        },
        metrika: {
          id: env.REACT_Y_METRIKA_ID,
          settings: {
            clickmap: true,
            trackLinks: true,
            accurateTrackBounce: true,
            webvisor: true,
          },
        },
      }),
      react(),
      tsconfigPaths(),
      svgr(),
      checker({
        overlay: {
          initialIsOpen: false,
          position: 'br',
        },
        terminal: true,
        typescript: true,
        stylelint: {
          lintCommand: 'stylelint "src/**/*.{css,scss}"',
        },
        eslint: {
          useFlatConfig: true,
          lintCommand: 'eslint "src/**/*.{ts,tsx}"',
        },
        enableBuild: false,
      }),
      bundleStatsPlugin,
      csp({
        algorithm: 'sha256',
        policy: mergePolicies(
          {
            'default-src': ["'self'", 'yastatic.net'],
            'script-src': ["'self'", "'strict-dynamic'"],
            'style-src': ["'self'", 'yastatic.net', 's3.mdst.yandex.net', 's3.mds.yandex.net', "'unsafe-inline'", "fonts.googleapis.com"],
            'img-src': ["'self'", 'yastatic.net', 's3.mdst.yandex.net', 's3.mds.yandex.net', 'data:', '*.example.com', 'blob:'],
            'connect-src': [
              'yastatic.net',
              'staff.example.com',
              'search.example.com',
              'passport.example.com',
              'magiclinks.example.com',
              'yandex.ru',
              'mc.yandex.ru',
              'wss://mc.yandex.ru',
              "'self'",
              '*.example.com',
            ],
            'font-src': ['yastatic.net', 'fonts.googleapis.com', 'fonts.gstatic.com', "'self'"],
            'frame-src': [
              'passport.example.com',
              'forms.example.com',
              'forms.yandex.ru',
              'gnc.example.com',
              "'self'",
            ],
            'manifest-src': ["'self'"],
          },
          YMetricaCSP,
        ),
        nginxConfigPath: path.resolve(__dirname, 'nginx', 'csp_nginx.conf'),
      }),
    ],
    html: {
      cspNonce: env.REACT_CSP_NONCE,
    },
    build: {
      target: 'modules',
      outDir: 'build',
      assetsDir: 'static',
      /** По умолчанию Vite вставляет импортируемые модули (svg картинки) инлайн,
       * если их размер меньше 4KiB, но такое поведение не разрешено по CSP у нас,
       * установка assetsInlineLimit в 0 отключает это поведение */
      assetsInlineLimit: 0,
      minify: 'terser',
      terserOptions: {
        compress: {
          passes: 2,
        },
      },
    },
    base: getBasePath(),
    server: {
      port: 3000,
      host: configEnv.CONFIG_HOST,
      https: {
        key: configEnv.CONFIG_SSL_KEY_FILE,
        cert: configEnv.CONFIG_SSL_CRT_FILE,
      },
      proxy: {
        '/back': {
          target: configEnv.CONFIG_API_PROXY_URL,
          headers: {
            Authorization: `OAuth ${configEnv.CONFIG_OAUTH_TOKEN}`,
          },
          changeOrigin: true,
          secure: false,
        },
      },
    },
    envPrefix: 'REACT',
    preview: {
      port: 3000,
      host: mode === 'test' ? '127.0.0.1' : configEnv.CONFIG_HOST,
      https:
        mode === 'test'
          ? false
          : Boolean(configEnv.CONFIG_SSL_KEY_FILE && configEnv.CONFIG_SSL_CRT_FILE) && {
          key: configEnv.CONFIG_SSL_KEY_FILE,
          cert: configEnv.CONFIG_SSL_CRT_FILE,
        },
      proxy: {
        '/back': {
          target: configEnv.CONFIG_API_PROXY_URL,
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
