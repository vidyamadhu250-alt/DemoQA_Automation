
const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Alerts Module', () => {

  test.beforeEach(async ({ alertsPage }) => {
    await alertsPage.navigate();
  });

  // Test 1: Simple Alert
  test('Verify simple alert', async ({ alertsPage }) => {
    alertsPage.page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('alert');
      await dialog.accept();
    });

    await alertsPage.clickSimpleAlert();
  });

  // Test 2: Timer Alert
  test('Verify timer alert', async ({ alertsPage }) => {
    const dialogPromise = new Promise(resolve => {
      alertsPage.page.once('dialog', async dialog => {
        expect(dialog.type()).toBe('alert');
        await dialog.accept();
        resolve();
      });
    });

    await alertsPage.clickTimerAlert();
    await dialogPromise;
  });

  // Test 3: Confirmation Alert - OK
  test('Verify confirmation alert - OK', async ({ alertsPage }) => {
    alertsPage.page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('confirm');
      await dialog.accept();
    });

    await alertsPage.clickConfirm();
    await expect(alertsPage.confirmResult).toContainText('Ok');
  });

  // Test 4: Confirmation Alert - Cancel
  test('Verify confirmation alert - Cancel', async ({ alertsPage }) => {
    alertsPage.page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('confirm');
      await dialog.dismiss();
    });

    await alertsPage.clickConfirm();
    await expect(alertsPage.confirmResult).toContainText('Cancel');
  });

  // Test 5: Prompt Alert
  test('Verify prompt alert', async ({ alertsPage }) => {
    alertsPage.page.once('dialog', async dialog => {
      expect(dialog.type()).toBe('prompt');
      await dialog.accept('Playwright User');
    });

    await alertsPage.clickPrompt();
    await expect(alertsPage.promptResult).toContainText('Playwright User');
  });

});
