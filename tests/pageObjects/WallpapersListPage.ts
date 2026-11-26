import { type Locator, type Page } from '@playwright/test';

import { routes } from 'shared/const/routes';
import { TEST_ID } from 'shared/const/testid';

export class WallpapersListPage {
  private readonly root: Locator;

  constructor(private readonly page: Page) {
    this.root = this.page.getByTestId(TEST_ID.wallpapersListPage.root);
  }

  public get wallpaperCard() {
    return this.page.getByTestId(TEST_ID.wallpapersListPage.card);
  }

  public getWallpaperSwitchForCard(cardIndex: number) {
    return this.wallpaperCard.nth(cardIndex).getByTestId(TEST_ID.wallpapersListPage.wallpaperSwitch);
  }

  public get addWallpaperButton() {
    return this.page.getByTestId(TEST_ID.wallpapersListPage.addWallpaperButton);
  }

  public get galleryButton() {
    return this.page.getByTestId(TEST_ID.wallpapersListPage.galleryButton);
  }

  public get saveButton() {
    return this.page.getByTestId(TEST_ID.wallpapersListPage.saveButton);
  }

  public get cancelButton() {
    return this.page.getByTestId(TEST_ID.wallpapersListPage.cancelButton);
  }

  public get createWallpaperDrawer() {
    return this.page.getByTestId(TEST_ID.wallpapersListPage.createWallpaperDrawer);
  }

  public get wallpaperDetailsDrawer() {
    return this.page.getByTestId(TEST_ID.wallpapersListPage.wallpaperDetailsDrawer);
  }

  public get editButton() {
    return this.page.getByTestId(TEST_ID.wallpapersListPage.editButton);
  }

  public get editSubmitButton() {
    return this.page.getByTestId(TEST_ID.wallpapersListPage.editSubmitButton);
  }

  public get editCancelButton() {
    return this.page.getByTestId(TEST_ID.wallpapersListPage.editCancelButton);
  }

  public get wallpaperForm() {
    return this.page.getByTestId(TEST_ID.wallpapersListPage.wallpaperForm);
  }

  public get imageSelect() {
    return this.page.getByTestId(TEST_ID.components.ImageSelect.root);
  }

  public async goto() {
    await this.page.goto(routes.wallpapers);
    await this.waitForPageLoad();
  }

  public async waitForPageLoad() {
    await this.root.waitFor({ state: 'visible' });
  }

  public async waitForCreateWallpaperDrawer() {
    await this.createWallpaperDrawer.waitFor({ state: 'visible' });
  }

  public async waitForWallpaperDetailsDrawer() {
    await this.wallpaperDetailsDrawer.waitFor({ state: 'visible' });
  }

  public async waitForEditMode() {
    await this.wallpaperForm.waitFor({ state: 'visible' });
  }

  public async fillTitleField(value: string) {
    const field = this.page.getByTestId(TEST_ID.components.FormField.field('title')).locator('input');

    await field.click();
    await field.fill(value);
  }

  public async fillDescriptionField(value: string) {
    const field = this.page.getByTestId(TEST_ID.components.FormField.field('description')).locator('textarea');

    await field.click();
    await field.fill(value);
  }

  public async submitEditForm() {
    await this.editSubmitButton.click();
  }

  public async cancelEdit() {
    await this.editCancelButton.click();
  }

  public async openImageSelect() {
    const select = this.imageSelect.locator('.g-select');

    await select.click();
  }

  public async selectImageFromGallery(imageIndex = 0) {
    const images = this.page.getByTestId(TEST_ID.galleryPage.galleryImage);

    await images.nth(imageIndex).click();
  }

  public async waitForImageSelectPopup() {
    await this.page.locator('.g-select-popup').waitFor({ state: 'visible' });
  }

  public getRoot() {
    return this.root;
  }
}
