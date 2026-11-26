import { type Locator, type Page } from '@playwright/test';

import { routes } from 'shared/const/routes';
import { TEST_ID } from 'shared/const/testid';

export class GalleryPage {
  private readonly root: Locator;

  constructor(private readonly page: Page) {
    this.root = this.page.getByTestId(TEST_ID.galleryPage.root);
  }

  public get image() {
    return this.page.getByTestId(TEST_ID.components.WallpaperImage.image).first();
  }

  public get addImageButton() {
    return this.page.getByTestId(TEST_ID.galleryPage.addImageButton);
  }

  public get imagePreviewModal() {
    return this.page.getByTestId(TEST_ID.components.ImagePreview.root);
  }

  public get uploadImageModalSubmitButton() {
    return this.page.getByTestId(TEST_ID.components.FormDialog.submitButton);
  }

  public get imagePreviewCloseButton() {
    return this.page.getByTestId(TEST_ID.components.Modal.closeButton);
  }

  public async goto() {
    await this.page.goto(routes.gallery);
    await this.waitForPageLoad();
  }

  public async waitForPageLoad() {
    await this.root.waitFor({ state: 'visible' });
  }

  public async waitForImagePreviewModal() {
    await this.imagePreviewModal.waitFor({ state: 'visible' });
  }

  public async waitForUploadImageModal() {
    await this.uploadImageModalSubmitButton.waitFor({ state: 'visible' });
  }

  public getRoot() {
    return this.root;
  }
}
