import { test } from '@playwright/test';

import { expectScreenshot, withHAR } from '../helpers';
import { GalleryPage } from '../pageObjects/GalleryPage';

let galleryPage: GalleryPage;

test.describe('Gallery', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await withHAR({ page, testInfo });
    galleryPage = new GalleryPage(page);

    await galleryPage.goto();
  });

  test('Root render', async ({ page }) => {
    await expectScreenshot({ name: `root.png`, page });
  });

  test('Open preview modal', async ({ page }) => {
    await galleryPage.image.first().click();
    await galleryPage.waitForImagePreviewModal();
    await expectScreenshot({ name: `image_preview_modal.png`, page });
    await galleryPage.imagePreviewCloseButton.click();
  });

  test('Open upload modal', async ({ page }) => {
    await galleryPage.addImageButton.click();
    await galleryPage.waitForUploadImageModal();
    await expectScreenshot({ name: `upload_image_modal.png`, page });
  });
});
