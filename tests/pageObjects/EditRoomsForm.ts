import { type Page } from '@playwright/test';

import { TEST_ID } from 'shared/const/testid';

import { BaseForm } from './BaseForm';

export class EditRoomsForm extends BaseForm {
  constructor(page: Page) {
    super(page, {
      formTestId: TEST_ID.addRoomForm.root,
      submissionSuccessMessage: 'Изменения сохранены',
      keysToSearch: new Set(),
    });
  }

  public async selectTableRows(indices: number[]) {
    // Выбираем строки по их индексам используя test id
    for (const index of indices) {
      const row = this.page.getByTestId(`${TEST_ID.roomsListPage.tableRoot}-row-${index}`);
      const checkbox = row.locator('input[type="checkbox"]').first();

      await checkbox.check();
    }
  }

  public async scrollToTop() {
    await this.page.getByText('Редактировать переговорки').scrollIntoViewIfNeeded();
  }

  public async openForm() {
    await this.selectTableRows([0]);

    const editButton = this.page.getByTestId(TEST_ID.components.TableSelectActions.editButton);

    await editButton.click();

    await this.formRoot.waitFor({ state: 'visible' });
  }

  public async registerMockRoutes() {
    await this.page.route('**/back/confroom/rooms/**', async (route) => {
      const url = route.request().url();
      const method = route.request().method();

      if (method === 'PATCH') {
        // eslint-disable-next-line sonarjs/prefer-regexp-exec
        const roomIdMatch = url.match(/\/rooms\/(\d+)/);

        if (roomIdMatch) {
          await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({ id: Number.parseInt(roomIdMatch[1], 10) }),
          });

          return;
        }
      }

      await route.fallback();
    });
  }
}
