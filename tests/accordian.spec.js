
const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Accordion Module', () => {

  test.beforeEach(async ({ accordianPage }) => {
    await accordianPage.navigate();
  });

  
  // Test 1: Verify first section is expanded by default
test('Verify first section is expanded by default', async ({ accordianPage }) => {
  await expect(accordianPage.section1Heading)
    .toHaveAttribute('aria-expanded', 'true');

  await expect(accordianPage.section1Content).toBeVisible();
});


  // Test 2: Verify second section expands
  test('Verify second section expands', async ({ accordianPage }) => {
    await accordianPage.clickSection2();

    await expect(accordianPage.section2Heading)
      .toHaveAttribute('aria-expanded', 'true');

    await expect(accordianPage.section2Content).toBeVisible();
  });

  // Test 3: Verify third section expands
  test('Verify third section expands', async ({ accordianPage }) => {
    await accordianPage.clickSection3();

    await expect(accordianPage.section3Heading)
      .toHaveAttribute('aria-expanded', 'true');

    await expect(accordianPage.section3Content).toBeVisible();
  });

  // Test 4: Verify switching between sections
  test('Verify switching between accordion sections', async ({ accordianPage }) => {
    await accordianPage.clickSection2();

    await expect(accordianPage.section2Heading)
      .toHaveAttribute('aria-expanded', 'true');

    await accordianPage.clickSection3();

    await expect(accordianPage.section3Heading)
      .toHaveAttribute('aria-expanded', 'true');

    await expect(accordianPage.section2Content).toBeHidden();
  });

});
