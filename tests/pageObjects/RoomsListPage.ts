import { type Locator, type Page } from '@playwright/test';

import { routes } from 'shared/const/routes';
import { TEST_ID } from 'shared/const/testid';

export class RoomsListPage {
  private readonly tableRoot: Locator;

  constructor(private readonly page: Page) {
    this.tableRoot = this.page.getByTestId(TEST_ID.roomsListPage.tableRoot);
  }

  public get searchInput() {
    return this.page.getByTestId(TEST_ID.roomsListPage.searchInput).getByRole('textbox');
  }

  public async goto() {
    await this.page.goto(routes.roomsList);
    await this.waitForPageLoad();
  }

  public async waitForPageLoad() {
    await this.tableRoot.waitFor({ state: 'visible' });
  }

  public getTableRoot() {
    return this.tableRoot;
  }
}
