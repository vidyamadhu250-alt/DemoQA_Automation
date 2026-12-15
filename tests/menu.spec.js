const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Menu Module', () => {

  test.beforeEach(async ({ menuPage }) => {
    await menuPage.navigate();
  });

  test('Verify main menu items are visible', async ({ menuPage }) => {
    await expect(menuPage.mainItem1).toBeVisible();
    await expect(menuPage.mainItem2).toBeVisible();
    await expect(menuPage.mainItem3).toBeVisible();
  });

  test('Verify submenu appears on hovering Main Item 2', async ({ menuPage }) => {
    await menuPage.hoverMainItem2();

    await expect(menuPage.subItem).toBeVisible();
  });

  test('Verify nested submenu items appear on hover', async ({ menuPage }) => {
    await menuPage.hoverMainItem2();
    await menuPage.hoverSubItem();
    await menuPage.hoverSubSubList();

    await expect(menuPage.subSubItem1).toBeVisible();
    await expect(menuPage.subSubItem2).toBeVisible();
  });

});