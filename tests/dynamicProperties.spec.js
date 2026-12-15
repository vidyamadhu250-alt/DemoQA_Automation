
const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Dynamic Properties Module', () => {

  test.beforeEach(async ({ dynamicPropertiesPage }) => {
    await dynamicPropertiesPage.navigate();
  });

  // Test 1: Verify button becomes enabled after 5 seconds
  test('Verify Enable After button becomes enabled', async ({ dynamicPropertiesPage }) => {
    await expect(dynamicPropertiesPage.enableAfterButton)
      .toBeDisabled();

    await expect(dynamicPropertiesPage.enableAfterButton)
      .toBeEnabled({ timeout: 10000 });
  });

  // Test 2: Verify button becomes visible after 5 seconds
  test('Verify Visible After button becomes visible', async ({ dynamicPropertiesPage }) => {
    await expect(dynamicPropertiesPage.visibleAfterButton)
      .toBeHidden();

    await expect(dynamicPropertiesPage.visibleAfterButton)
      .toBeVisible({ timeout: 10000 });
  });

  // Test 3: Verify button text colour changes
  test('Verify button colour changes', async ({ dynamicPropertiesPage }) => {
    const initialColor = await dynamicPropertiesPage.colorChangeButton
      .evaluate(element => getComputedStyle(element).color);

    await expect.poll(async () => {
      return await dynamicPropertiesPage.colorChangeButton
        .evaluate(element => getComputedStyle(element).color);
    }, { timeout: 10000 }).not.toBe(initialColor);
  });

});
