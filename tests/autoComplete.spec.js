const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Auto Complete Module', () => {

  test.beforeEach(async ({ autoCompletePage }) => {
    await autoCompletePage.navigate();
  });

  test('Verify selecting a single color', async ({ autoCompletePage }) => {
    await autoCompletePage.selectSingleColor('Red');

    await expect(autoCompletePage.singleValue).toHaveText('Red');
  });

  test('Verify selecting multiple colors', async ({ autoCompletePage }) => {
    await autoCompletePage.selectMultipleColor('Red');
    await autoCompletePage.selectMultipleColor('Blue');

    await expect(autoCompletePage.multipleValues).toHaveCount(2);
    await expect(autoCompletePage.multipleValues).toContainText(['Red', 'Blue']);
  });

  test('Verify removing a selected color', async ({ autoCompletePage }) => {
    await autoCompletePage.selectMultipleColor('Red');
    await autoCompletePage.selectMultipleColor('Blue');

    await autoCompletePage.page
      .getByLabel('Remove Red')
      .click();

    await expect(autoCompletePage.multipleValues).toHaveCount(1);
    await expect(autoCompletePage.multipleValues).toContainText('Blue');
  });

});