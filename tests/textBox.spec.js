

const { test, expect } = require('../fixtures/testFixtures');

const testData = require('../test-data/textBoxData.json');

test('Verify DemoQA Text Box form submission', async ({ textBoxPage }) => {

  // Navigate to Text Box page
  await textBoxPage.navigate();

  // Enter data from JSON
  await textBoxPage.fillTextBoxDetails(
    testData.fullName,
    testData.email,
    testData.currentAddress,
    testData.permanentAddress
  );

  // Submit form
  await textBoxPage.submitForm();

  // Verify submitted information
  await expect(textBoxPage.output).toBeVisible();
  await expect(textBoxPage.output).toContainText(testData.fullName);
  await expect(textBoxPage.output).toContainText(testData.email);

});
