const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Progress Bar Module', () => {

  test.beforeEach(async ({ progressBarPage }) => {
    await progressBarPage.navigate();
  });

  test('Verify initial progress bar value', async ({ progressBarPage }) => {
    await expect(progressBarPage.progressBarValue).toHaveAttribute('aria-valuenow', '0');
  });

  test('Verify progress bar reaches 100 percent', async ({ progressBarPage }) => {
    await progressBarPage.startProgress();

    await expect(progressBarPage.progressBarValue).toHaveAttribute(
      'aria-valuenow',
      '100',
      { timeout: 20000 }
    );
  });


  test('Verify reset button after completion', async ({ progressBarPage }) => {
    await progressBarPage.startProgress();

    await expect(progressBarPage.progressBarValue).toHaveAttribute(
      'aria-valuenow',
      '100',
      { timeout: 20000 }
    );

    await progressBarPage.resetProgress();

    await expect(progressBarPage.progressBarValue).toHaveAttribute('aria-valuenow', '0');
  });

  test('Verify Stop button functionality', async ({ progressBarPage }) => {
  await progressBarPage.startProgress();

  await expect(progressBarPage.startStopButton).toHaveText('Stop');

  await progressBarPage.stopProgress();

  await expect(progressBarPage.startStopButton).toHaveText('Start');
});

});