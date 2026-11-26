import { test } from '@playwright/test';

import { type BookingType, type TAddRoomFormData } from 'features/AddRoom/model/types';

import { expectScreenshot, withHAR } from '../helpers';
import { AddRoomForm } from '../pageObjects/AddRoomForm';
import { RoomsListPage } from '../pageObjects/RoomsListPage';

let homePage: RoomsListPage;
let addRoomForm: AddRoomForm;

const mockData: TAddRoomFormData = {
  nameRu: 'Тестовая переговорка',
  nameEn: 'Test room',
  type: ['Конференц-зал'],
  booking: ['Open' as BookingType],
  office: ['Москва, БЦ «Морозов»'],
  floor: ['Седьмой этаж'],
  roomNumber: 456,
};

test.describe('AddRoomForm', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await withHAR({ page, testInfo });
    homePage = new RoomsListPage(page);
    addRoomForm = new AddRoomForm(page);
    await addRoomForm.registerMockRoutes();

    await homePage.goto();
  });

  test('Open form, submit with empty fields', async ({ page }) => {
    await addRoomForm.openForm();
    await expectScreenshot({ name: `opened_form.png`, page });
    await addRoomForm.submit();
    await expectScreenshot({ name: `all_required_fields.png`, page });
  });

  test('Open form, fill fields and submit', async ({ page }) => {
    await addRoomForm.openForm();
    await expectScreenshot({ name: `opened_form.png`, page });

    await addRoomForm.fillForm(mockData);

    await expectScreenshot({ name: `all_fields_filled.png`, page });
    await addRoomForm.submit();
    await addRoomForm.expectSubmissionSuccess();
    await expectScreenshot({ name: `form_submitted.png`, page });
  });

  test('Open form, fill fields, close form, field', async ({ page }) => {
    await addRoomForm.openForm();
    await expectScreenshot({ name: `opened_form.png`, page });

    await addRoomForm.fillForm(mockData);

    await expectScreenshot({ name: `all_fields_filled.png`, page });

    await addRoomForm.closeForm();
    await addRoomForm.openForm();

    await expectScreenshot({ name: `all_fields_filled.png`, page });
  });
});
