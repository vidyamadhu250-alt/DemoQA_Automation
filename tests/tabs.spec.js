const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Tabs Module', () => {

  test.beforeEach(async ({ tabsPage }) => {
    await tabsPage.navigate();
  });

  test('Verify default tab is active', async ({ tabsPage }) => {
    await expect(tabsPage.activeTab).toHaveText('What');
    await expect(tabsPage.tabContent).toBeVisible();
  });

  test('Verify Origin tab functionality', async ({ tabsPage }) => {
    await tabsPage.clickOriginTab();

    await expect(tabsPage.originTab).toHaveClass(/active/);
    await expect(tabsPage.tabContent).toContainText('Lorem Ipsum');
  });

  test('Verify Use tab functionality', async ({ tabsPage }) => {
    await tabsPage.clickUseTab();

    await expect(tabsPage.useTab).toHaveClass(/active/);
    await expect(tabsPage.tabContent).toContainText('Lorem Ipsum');
  });

  test('Verify What tab functionality', async ({ tabsPage }) => {
    await tabsPage.clickWhatTab();

    await expect(tabsPage.whatTab).toHaveClass(/active/);
    await expect(tabsPage.tabContent).toBeVisible();
  });

});