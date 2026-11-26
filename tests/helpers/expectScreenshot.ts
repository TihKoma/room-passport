import { type Page, expect } from '@playwright/test';

export type TExpectScreenshot = {
  name: string;
  page: Page;
};

export const expectScreenshot = async ({ page, name }: TExpectScreenshot) => {
  await expect.soft(page).toHaveScreenshot(name, { fullPage: true, animations: 'disabled' });
};
