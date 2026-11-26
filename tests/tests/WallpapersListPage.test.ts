import { test } from '@playwright/test';

import { TEST_ID } from 'shared/const/testid';

import { expectScreenshot, withHAR } from '../helpers';
import { WallpapersListPage } from '../pageObjects/WallpapersListPage';

let wallpapersListPage: WallpapersListPage;

test.describe('WallpapersList', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await withHAR({ page, testInfo });
    wallpapersListPage = new WallpapersListPage(page);

    await wallpapersListPage.goto();
  });

  test('Root render', async ({ page }) => {
    await expectScreenshot({ name: `root.png`, page });
  });

  test('Open create wallpaper drawer', async ({ page }) => {
    await wallpapersListPage.addWallpaperButton.click();
    await wallpapersListPage.waitForCreateWallpaperDrawer();
    await expectScreenshot({ name: `create_wallpaper_drawer.png`, page });
  });

  test('Open wallpaper details drawer', async ({ page }) => {
    const firstCard = wallpapersListPage.wallpaperCard.first();

    if ((await firstCard.count()) > 0) {
      await firstCard.click();
      await wallpapersListPage.waitForWallpaperDetailsDrawer();
      await expectScreenshot({ name: `wallpaper_details_drawer.png`, page });
    }
  });

  test('Wallpaper card drag and drop', async ({ page }) => {
    const cards = wallpapersListPage.wallpaperCard;
    const cardCount = await cards.count();

    if (cardCount > 1) {
      await cards.first().dragTo(cards.last());
      await expectScreenshot({ name: `wallpaper_card_drag_and_drop.png`, page });
    }
  });

  test('Open edit mode', async ({ page }) => {
    const firstCard = wallpapersListPage.wallpaperCard.first();

    if ((await firstCard.count()) > 0) {
      await firstCard.click();
      await wallpapersListPage.waitForWallpaperDetailsDrawer();
      await wallpapersListPage.editButton.click();
      await wallpapersListPage.waitForEditMode();
      await expectScreenshot({ name: `edit_mode.png`, page });
    }
  });

  // TODO: Fix this test INFRADEV-22142
  test.skip('Fill edit form', async ({ page }) => {
    const firstCard = wallpapersListPage.wallpaperCard.first();

    if ((await firstCard.count()) > 0) {
      await firstCard.click();
      await wallpapersListPage.waitForWallpaperDetailsDrawer();
      await wallpapersListPage.editButton.click();
      await wallpapersListPage.waitForEditMode();

      await wallpapersListPage.fillTitleField('Название обоев');
      await wallpapersListPage.fillDescriptionField('Описание обоев');

      await expectScreenshot({ name: `edit_form_filled.png`, page });
    }
  });

  test('Cancel edit', async ({ page }) => {
    const firstCard = wallpapersListPage.wallpaperCard.first();

    if ((await firstCard.count()) > 0) {
      await firstCard.click();
      await wallpapersListPage.waitForWallpaperDetailsDrawer();
      await wallpapersListPage.editButton.click();
      await wallpapersListPage.waitForEditMode();

      await wallpapersListPage.fillTitleField('Название обоев');
      await wallpapersListPage.fillDescriptionField('Описание обоев');
      await wallpapersListPage.cancelEdit();
      await wallpapersListPage.wallpaperForm.waitFor({ state: 'hidden' });

      await expectScreenshot({ name: `edit_cancelled.png`, page });
    }
  });

  test('Open image select', async ({ page }) => {
    const firstCard = wallpapersListPage.wallpaperCard.first();

    if ((await firstCard.count()) > 0) {
      await firstCard.click();
      await wallpapersListPage.waitForWallpaperDetailsDrawer();
      await wallpapersListPage.editButton.click();
      await wallpapersListPage.waitForEditMode();

      await wallpapersListPage.openImageSelect();
      await wallpapersListPage.waitForImageSelectPopup();

      await expectScreenshot({ name: `image_select_opened.png`, page });
    }
  });

  test('Select image from gallery', async ({ page }) => {
    const firstCard = wallpapersListPage.wallpaperCard.first();

    if ((await firstCard.count()) > 0) {
      await firstCard.click();
      await wallpapersListPage.waitForWallpaperDetailsDrawer();
      await wallpapersListPage.editButton.click();
      await wallpapersListPage.waitForEditMode();

      await wallpapersListPage.openImageSelect();
      await wallpapersListPage.waitForImageSelectPopup();

      const images = page.getByTestId(TEST_ID.galleryPage.galleryImage);
      const imageCount = await images.count();

      if (imageCount > 0) {
        await wallpapersListPage.selectImageFromGallery(0);
        await page.waitForTimeout(300);

        await expectScreenshot({ name: `image_selected.png`, page });
      }
    }
  });

  // TODO: Fix this test INFRADEV-22142
  test.skip('Wallpaper switch toggle', async ({ page }) => {
    const cardCount = await wallpapersListPage.wallpaperCard.count();

    if (cardCount > 0) {
      const firstCardSwitch = wallpapersListPage.getWallpaperSwitchForCard(0);
      const switchControl = firstCardSwitch.locator('[role="switch"]');

      await firstCardSwitch.waitFor({ state: 'visible' });

      const isChecked = await switchControl.getAttribute('aria-checked');

      if (isChecked === 'true') {
        await expectScreenshot({ name: `wallpaper_toggle_on.png`, page });

        await firstCardSwitch.click();

        await expectScreenshot({ name: `wallpaper_toggle_off.png`, page });
      } else {
        await expectScreenshot({ name: `wallpaper_toggle_off.png`, page });

        await firstCardSwitch.click();

        await expectScreenshot({ name: `wallpaper_toggle_on.png`, page });
      }
    }
  });
});
