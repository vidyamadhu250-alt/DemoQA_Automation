
const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Radio Button Module', () => {

  test.beforeEach(async ({ radioButtonPage }) => {
    await radioButtonPage.navigate();
  });

  test('Verify Yes radio button selection', async ({ radioButtonPage }) => {

    await radioButtonPage.selectYes();

    await expect(radioButtonPage.result).toHaveText('Yes');
  });

  test('Verify Impressive radio button selection', async ({ radioButtonPage }) => {

    await radioButtonPage.selectImpressive();

    await expect(radioButtonPage.result).toHaveText('Impressive');
  });

  test('Verify No radio button is disabled', async ({ radioButtonPage }) => {

    await expect(radioButtonPage.noRadio).toBeDisabled();
  });

});
