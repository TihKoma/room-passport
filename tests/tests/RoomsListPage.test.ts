import { test } from '@playwright/test';

import { TEST_ID } from 'shared/const/testid';

import { expectScreenshot, withHAR } from '../helpers';
import { RoomsListPage } from '../pageObjects/RoomsListPage';

let roomsListPage: RoomsListPage;

test.describe('RoomsList', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await withHAR({ page, testInfo });
    roomsListPage = new RoomsListPage(page);

    await roomsListPage.goto();
  });

  test('Root render', async ({ page }) => {
    await expectScreenshot({ name: `root.png`, page });
  });

  test('Select filter and table', async ({ page }) => {
    await page.getByTestId(TEST_ID.roomsListPage.filter.addButton).click();
    await page.getByText('Страна').click();
    await page.getByTestId(TEST_ID.roomsListPage.filter.input('countries')).getByRole('textbox').fill('россия');
    await page.getByText('Россия').click();

    await roomsListPage.waitForPageLoad();

    await expectScreenshot({ name: `countries_filter.png`, page });

    await page.getByTestId(TEST_ID.roomsListPage.filter.addButton).click();
    await page.getByText('VIP').click();
    await roomsListPage.waitForPageLoad();

    await expectScreenshot({ name: `vip_filter.png`, page });
  });

  test('Search by text', async ({ page }) => {
    await roomsListPage.searchInput.fill('Синий кит');

    await page.waitForTimeout(1500);
    await roomsListPage.waitForPageLoad();

    await expectScreenshot({ name: `search_by_text.png`, page });
  });

  test('Combined search and city filter', async ({ page }) => {
    await page.getByTestId(TEST_ID.roomsListPage.filter.addButton).click();
    await page.getByText('Город').click();
    await page.getByTestId(TEST_ID.roomsListPage.filter.input('cities')).getByRole('textbox').fill('екатеринбург');
    await page.getByText('Екатеринбург').click();

    await roomsListPage.waitForPageLoad();

    await roomsListPage.searchInput.fill('азия');

    // Ждем debounce
    await page.waitForTimeout(1500);
    await roomsListPage.waitForPageLoad();

    await expectScreenshot({ name: `search_with_city_filter.png`, page });
  });

  test('Numeric range filter for distance from TV to table', async ({ page }) => {
    await page.getByTestId(TEST_ID.roomsListPage.filter.addButton).click();
    await page.getByText('Кол-во основных посадочных мест').click();

    await page.waitForTimeout(1500);

    const root = page.getByTestId(TEST_ID.roomsListPage.filter.range('seats'));

    await root.waitFor({ state: 'visible' });

    await expectScreenshot({ name: `numeric_range_filter_open.png`, page });

    await root.getByLabel('От:').fill('10');
    await root.getByLabel('До:').fill('20');

    await root.getByRole('button', { name: 'Применить' }).click();

    await roomsListPage.waitForPageLoad();

    await expectScreenshot({ name: `numeric_range_filter_submit.png`, page });
  });
});
