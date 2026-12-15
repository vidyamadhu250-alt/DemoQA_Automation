const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Date Picker Module', () => {

  test.beforeEach(async ({ datePickerPage }) => {
    await datePickerPage.navigate();
  });

  test('Verify selecting a date', async ({ datePickerPage }) => {
    await datePickerPage.selectDate('12/25/2026');

    await expect(datePickerPage.dateInput).toHaveValue('12/25/2026');
  });

  test('Verify selecting month and year', async ({ datePickerPage }) => {
    await datePickerPage.selectMonthYear('January', '2025');

    await expect(datePickerPage.monthSelect).toHaveValue('0');
    await expect(datePickerPage.yearSelect).toHaveValue('2025');
  });

});