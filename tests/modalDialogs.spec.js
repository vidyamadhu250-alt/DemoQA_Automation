
const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Modal Dialogs Module', () => {

  test.beforeEach(async ({ modalDialogsPage }) => {
    await modalDialogsPage.navigate();
  });

  // Test 1: Verify Small Modal
  test('Verify small modal opens with correct title and content', async ({ modalDialogsPage }) => {
    await modalDialogsPage.openSmallModal();

    await expect(modalDialogsPage.modalTitle)
      .toHaveText('Small Modal');

    await expect(modalDialogsPage.modalBody)
      .toContainText('This is a small modal. It has very less content');
  });

  // Test 2: Verify Small Modal Close
  test('Verify small modal closes successfully', async ({ modalDialogsPage }) => {
    await modalDialogsPage.openSmallModal();

    await expect(modalDialogsPage.modalTitle)
      .toHaveText('Small Modal');

    await modalDialogsPage.closeSmallModal();

    await expect(modalDialogsPage.modalTitle).toBeHidden();
  });

  // Test 3: Verify Large Modal
  test('Verify large modal opens with correct title and content', async ({ modalDialogsPage }) => {
    await modalDialogsPage.openLargeModal();

    await expect(modalDialogsPage.modalTitle)
      .toHaveText('Large Modal');

    await expect(modalDialogsPage.modalBody).toBeVisible();
  });

  // Test 4: Verify Large Modal Close
  test('Verify large modal closes successfully', async ({ modalDialogsPage }) => {
    await modalDialogsPage.openLargeModal();

    await expect(modalDialogsPage.modalTitle)
      .toHaveText('Large Modal');

    await modalDialogsPage.closeLargeModal();

    await expect(modalDialogsPage.modalTitle).toBeHidden();
  });

});
