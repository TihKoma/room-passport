import { test } from '@playwright/test';

import { type TEditRoomsFormData } from 'features/EditRooms/model/types';

import { expectScreenshot, withHAR } from '../helpers';
import { EditRoomsForm } from '../pageObjects/EditRoomsForm';
import { RoomsListPage } from '../pageObjects/RoomsListPage';

let homePage: RoomsListPage;
let editRoomsForm: EditRoomsForm;

const mockData: TEditRoomsFormData = {
  status: ['OK'],
  vendor: ['cisco', 'zoom'],
  control: ['Проводом'],
  hatch1: ['Панконнект'],
  hatch2: ['Панконнект'],
  hatch3: ['Панконнект'],
  mountPad: ['На входной вдери'],
  mountTv: ['На столе'],
  tableModel: ['Большой стол'],
  chairModel: ['Стул'],
  mountCodec: ['На стене'],
  isVoice: true,
  seats: 10,
  additionalSeats: 5,
  table: true,
  tableW: 1200,
  tableL: 2400,
  tableD: 1500,
  markerBoard: true,
  markerBoardCamera: true,
  countDisplay: 2,
  vip: true,
  falseFloor: false,
  dstFromTvToSeat: 3000,
  dstFromTvToFloor: 1500,
  roomArea: 25,
};

test.describe('EditRoomsForm', () => {
  test.beforeEach(async ({ page }, testInfo) => {
    await withHAR({ page, testInfo });
    homePage = new RoomsListPage(page);
    editRoomsForm = new EditRoomsForm(page);
    await editRoomsForm.registerMockRoutes();

    await homePage.goto();
  });

  test('Select some rows by checkbox', async ({ page }) => {
    await editRoomsForm.selectTableRows([0, 1, 2]);
    await expectScreenshot({ name: `selected_rows.png`, page });
  });

  test('Open form, check all fields render', async ({ page }) => {
    await editRoomsForm.openForm();
    await expectScreenshot({ name: `opened_form.png`, page });
  });

  test('Fill form, close form, restore values', async ({ page }) => {
    await editRoomsForm.openForm();
    await expectScreenshot({ name: `opened_form.png`, page });

    await editRoomsForm.fillForm(mockData);

    await editRoomsForm.scrollToTop();
    await expectScreenshot({ name: `all_fields_filled.png`, page });

    await editRoomsForm.closeForm();
    await editRoomsForm.openForm();

    await expectScreenshot({ name: `all_fields_filled.png`, page });
  });

  test('Fill form and submit', async ({ page }) => {
    await editRoomsForm.openForm();
    await expectScreenshot({ name: `opened_form.png`, page });

    await editRoomsForm.fillForm(mockData);

    await editRoomsForm.scrollToTop();
    await expectScreenshot({ name: `all_fields_filled.png`, page });
    await editRoomsForm.submit();
    await editRoomsForm.expectSubmissionSuccess();
    await expectScreenshot({ name: `form_submitted.png`, page });
  });
});
