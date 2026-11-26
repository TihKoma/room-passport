import { type Locator, type Page, expect } from '@playwright/test';

import { TEST_ID } from 'shared/const/testid';

export type BaseFormConfig = {
  formTestId: string;
  submissionSuccessMessage: string;
  keysToSearch?: Set<string>;
};

export abstract class BaseForm {
  protected readonly formRoot: Locator;
  protected readonly keysToSearch: Set<string>;
  protected readonly submissionSuccessMessage: string;

  protected constructor(
    protected readonly page: Page,
    config: BaseFormConfig,
  ) {
    this.formRoot = page.getByTestId(config.formTestId);
    this.submissionSuccessMessage = config.submissionSuccessMessage;
    this.keysToSearch = config.keysToSearch ?? new Set();
  }

  public abstract openForm(): Promise<void>;

  public abstract registerMockRoutes(): Promise<void>;

  public async expectSubmissionSuccess() {
    await expect(this.page.getByText(this.submissionSuccessMessage)).toBeVisible();
    await expect(this.formRoot).toBeHidden();
  }

  public async closeForm() {
    await this.page.getByTestId(TEST_ID.components.FormDialog.cancelButton).click();
    await this.waitForFormClose();
  }

  public async waitForFormClose() {
    await this.formRoot.waitFor({ state: 'hidden' });
  }

  public async submit() {
    await this.page.getByTestId(TEST_ID.components.FormDialog.submitButton).click();
  }

  public async fillInputField(name: string, value: string) {
    const locator = this.page.getByTestId(TEST_ID.components.FormField.field(name)).locator('input');

    await locator.click();
    await locator.fill(value);
  }

  public async fillSelectField(name: string, value: string, shouldSearchValue = false) {
    await this.page.getByTestId(TEST_ID.components.FormField.field(name)).click();

    if (shouldSearchValue) {
      const filterInput = this.page.locator('.g-select-filter').locator('input');

      await filterInput.click();
      await filterInput.fill(value);
    }

    await this.page.locator('.g-select-list').locator('.g-select-list__option', { hasText: value }).click();
  }

  public async fillSwitchField(name: string) {
    const switchLocator = this.page.getByTestId(TEST_ID.components.FormField.field(name));

    await switchLocator.click();
  }

  public async fillSwitchKey(name: string, value: boolean) {
    const switchLocator = this.page.getByTestId(TEST_ID.components.FormField.field(name));
    const checkbox = switchLocator.locator('input[type="checkbox"]');
    const isChecked = await checkbox.isChecked().catch(() => false);

    if (value !== isChecked) {
      await this.fillSwitchField(name);
    }
  }

  public async fillMultipleSelectField(name: string, values: string[]) {
    for (const [index, value] of values.entries()) {
      // eslint-disable-next-line unicorn/prefer-ternary
      if (index === 0) {
        await this.fillSelectField(name, value, this.keysToSearch.has(name));
      } else {
        await this.page.locator('.g-select-list').locator('.g-select-list__option', { hasText: value }).click();
      }
    }
  }

  public async fillForm(mockData: Record<string, unknown>) {
    for (const [key, value] of Object.entries(mockData)) {
      if (value === undefined || value === null) {
        continue;
      }

      if (Array.isArray(value)) {
        // Если массив содержит больше одного элемента, это multiple select
        if (value.length > 1 && typeof value[0] === 'string') {
          await this.fillMultipleSelectField(key, value as string[]);
        } else if (value.length > 0 && typeof value[0] === 'string') {
          // Для обычного select берем первое значение
          await this.fillSelectField(key, value[0] as string, this.keysToSearch.has(key));
        }
      } else if (typeof value === 'boolean') {
        await this.fillSwitchKey(key, value);
      } else {
        await this.fillInputField(key, value.toString());
      }
    }

    await this.resetFocus();
  }

  protected async resetFocus() {
    await this.formRoot.click();
  }
}
