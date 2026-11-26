import config from '@yandex-infradev/linter/eslint-config';

export default [
  ...config,
  {
    files: ['tests/**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      parserOptions: {
        project: ['./tests/tsconfig.json'],
      },
    },
  },
  {
    rules: {
      'sonarjs/function-return-type': 'off',
      'arrow-body-style': 'off',
      'react/jsx-handler-names': 'off',
    },
  },
];
