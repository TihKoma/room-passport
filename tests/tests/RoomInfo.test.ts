import { test } from '@playwright/test';

import { expectScreenshot, withHAR } from '../helpers';
import { RoomInfo } from '../pageObjects/RoomInfo';
import { RoomsListPage } from '../pageObjects/RoomsListPage';

let homePage: RoomsListPage;
let roomInfo: RoomInfo;

test.describe('RoomInfo', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await withHAR({ page, testInfo });
    homePage = new RoomsListPage(page);
    roomInfo = new RoomInfo(page);
    await homePage.goto();
  });

  test('Open modal', async ({ page }) => {
    homePage.getTableRoot().locator('tbody').locator('tr').first().hover({ force: true });
    await roomInfo.openModal();
    await expectScreenshot({ name: `room_info_modal.png`, page });
  });
});
