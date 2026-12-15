
const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Tool Tips Module', () => {

  test.beforeEach(async ({ toolTipsPage }) => {
    await toolTipsPage.navigate();
  });

  // Test 1: Verify button tooltip
  test('Verify button tooltip', async ({ toolTipsPage }) => {
    await toolTipsPage.hoverButton();

    await expect(toolTipsPage.toolTipButton)
      .toHaveAttribute('aria-describedby', /.+/);

    await expect(toolTipsPage.page.locator('.tooltip-inner'))
      .toHaveText('You hovered over the Button');
  });

  // Test 2: Verify text field tooltip
  test('Verify text field tooltip', async ({ toolTipsPage }) => {
    await toolTipsPage.hoverTextField();

    await expect(toolTipsPage.page.locator('.tooltip-inner'))
      .toHaveText('You hovered over the text field');
  });

  
test('Verify Contrary link tooltip', async ({ toolTipsPage }) => {
  await toolTipsPage.hoverContraryLink();

  await expect(toolTipsPage.tooltip)
    .toHaveText('You hovered over the Contrary');
});

test('Verify section link tooltip', async ({ toolTipsPage }) => {
  await toolTipsPage.hoverSectionLink();

  await expect(toolTipsPage.tooltip)
    .toHaveText('You hovered over the 1.10.32');
});


});
