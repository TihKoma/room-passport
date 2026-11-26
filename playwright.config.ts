import { defineConfig, devices } from '@playwright/test';

import { IS_CODEGEN,  MODE,  OAUTH_TOKEN, WEB_SERVER_URL } from './tests/constants';

import os from 'os';

export default defineConfig({
  testDir: 'tests',
  snapshotPathTemplate:
    '{testDir}/__screenshots__/{platform}/{testFileName}/{arg}/{projectName}{ext}',
  outputDir: 'test-reports/report',
  testMatch: IS_CODEGEN ? 'codegen.ts' : '*.test.{ts,tsx}',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: os.cpus().length,
  reporter: [
    ['html', { open: 'never', outputFolder: 'test-reports/html-report' }],
    ['json', { open: 'never', outputFile: 'test-reports/json-report/index.json' }],
    [
      'html-reporter/playwright',
      {
        path: 'test-reports/html-reporter',
        staticImageAccepter: {
          enabled: true,
          repositoryUrl:
            'https://example.com/org/room-passport',
          serviceUrl: 'https://example.com/api/v1/update-reference',
          axiosRequestOptions: { withCredentials: true },
        },
      },
    ],
    ['list']
  ],
  timeout: 30_000,
  use: {
    baseURL: WEB_SERVER_URL,
    // по умолчанию такой ид используется в гравити
    testIdAttribute: 'data-qa',
    trace: 'retain-on-failure',
    headless: true,
    screenshot: 'only-on-failure',
    acceptDownloads: true,
    ignoreHTTPSErrors: true,
    deviceScaleFactor: 1,
    launchOptions: { args: ['--disable-web-security'] },
    extraHTTPHeaders: { Authorization: `OAuth ${OAUTH_TOKEN}` },
  },
  projects: [
    {
      name: 'Desktop FHD',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1920, height: 1080 } },
    },
    {
      name: 'Desktop HD',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 1024 } },
    }
  ],
  expect: {
    toHaveScreenshot: {
      caret: 'hide',
      animations: 'disabled',
      stylePath: './tests/styles/expectStyles.css'
    },
    timeout: 15_000,
  },
  webServer: {
    command: `npm run test-server -- --mode=${MODE === 'test' ? 'test' : 'development'}`,
    url: WEB_SERVER_URL,
    ignoreHTTPSErrors: true,
    reuseExistingServer: true,
  },
});
