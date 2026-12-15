
const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Buttons Module', () => {

  test.beforeEach(async ({ buttonsPage }) => {
    await buttonsPage.navigate();
  });

  test('Verify Double Click button', async ({ buttonsPage }) => {

    await buttonsPage.doubleClick();

    await expect(buttonsPage.doubleClickMessage)
      .toHaveText('You have done a double click');
  });

  test('Verify Right Click button', async ({ buttonsPage }) => {

    await buttonsPage.rightClick();

    await expect(buttonsPage.rightClickMessage)
      .toHaveText('You have done a right click');
  });

  test('Verify Dynamic Click button', async ({ buttonsPage }) => {

    await buttonsPage.dynamicClick();

    await expect(buttonsPage.dynamicClickMessage)
      .toHaveText('You have done a dynamic click');
  });

});
