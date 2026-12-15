
const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Check Box Module', () => {

  test.beforeEach(async ({ checkBoxPage }) => {
    await checkBoxPage.navigate();
  });

  test('Verify Home checkbox selection', async ({ checkBoxPage }) => {

    await checkBoxPage.selectHome();

    await expect(checkBoxPage.homeCheckbox).toBeChecked();
  });

  test('Verify selected checkbox result', async ({ checkBoxPage }) => {

    await checkBoxPage.selectHome();

    await expect(checkBoxPage.result).toContainText('home');
  });

});
