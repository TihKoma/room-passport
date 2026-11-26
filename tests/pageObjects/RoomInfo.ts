import { type Locator, type Page } from '@playwright/test';

import { TEST_ID } from 'shared/const/testid';

export class RoomInfo {
  private modalRoot: Locator;

  constructor(private readonly page: Page) {
    this.modalRoot = page.getByTestId(TEST_ID.roomInfo.modal);
  }

  public async openModal() {
    await this.page.getByTestId(TEST_ID.roomInfo.button).first().click();
    await this.modalRoot.waitFor({ state: 'visible' });
  }

  public getModalRoot() {
    return this.modalRoot;
  }
}
