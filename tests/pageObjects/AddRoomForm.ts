import { type Page } from '@playwright/test';

import { TEST_ID } from 'shared/const/testid';

import { BaseForm } from './BaseForm';

export class AddRoomForm extends BaseForm {
  constructor(page: Page) {
    super(page, {
      formTestId: TEST_ID.addRoomForm.root,
      submissionSuccessMessage: 'Вы добавили новую переговорку',
      keysToSearch: new Set(['office']),
    });
  }

  public async openForm() {
    await this.page.getByTestId(TEST_ID.roomsListPage.addRoomButton).click();
    await this.formRoot.waitFor({ state: 'visible' });
  }

  public async registerMockRoutes() {
    await this.page.route('**/back/confroom/rooms/', async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify({ id: '9999' }),
        });

        return;
      }

      await route.fallback();
    });
  }
}
