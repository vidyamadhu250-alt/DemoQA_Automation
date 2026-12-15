
const { test, expect } = require('../fixtures/testFixtures');
const practiceFormData = require('../test-data/practiceFormData.json');
const path = require('path');

test.describe('DemoQA Practice Form Module', () => {

  test.beforeEach(async ({ practiceFormPage }) => {
    await practiceFormPage.navigate();
  });

  // TC 1: Verify Practice Form page loads
  test('Verify Practice Form page loads', async ({ practiceFormPage }) => {
    await expect(practiceFormPage.firstName).toBeVisible();
    await expect(practiceFormPage.lastName).toBeVisible();
    await expect(practiceFormPage.email).toBeVisible();
    await expect(practiceFormPage.mobile).toBeVisible();
    await expect(practiceFormPage.address).toBeVisible();
    await expect(practiceFormPage.submitButton).toBeVisible();
  });

  // TC 2: Verify entering all fields and submitting the form
  test('Verify entering all fields and submitting the form', async ({ practiceFormPage }) => {
    const user = practiceFormData.validUser;

    await practiceFormPage.fillPersonalDetails(
      user.firstName,
      user.lastName,
      user.email,
      user.mobile
    );

    await practiceFormPage.selectGender(user.gender);
    await practiceFormPage.enterDateOfBirth(user.dateOfBirth);
    await practiceFormPage.enterSubjects(user.subjects);
    await practiceFormPage.selectHobbies();
    await practiceFormPage.fillAddress(user.address);
    await practiceFormPage.selectState(user.state);
    await practiceFormPage.selectCity(user.city);

    const imagePath = path.join(
      __dirname,
      '../test-data/downloads/sampleFile.jpeg'
    );

    await practiceFormPage.uploadImage(imagePath);
    await practiceFormPage.submitForm();

    await expect(practiceFormPage.confirmationModal).toBeVisible();
    await expect(practiceFormPage.modalTitle)
      .toHaveText('Thanks for submitting the form');
  });

  // TC 3: Verify mandatory field validation
  test('Verify validation when a mandatory field is missing', async ({ practiceFormPage }) => {
    const user = practiceFormData.validUser;

    await practiceFormPage.lastName.fill(user.lastName);
    await practiceFormPage.email.fill(user.email);
    await practiceFormPage.mobile.fill(user.mobile);
    await practiceFormPage.selectGender(user.gender);

    await practiceFormPage.submitForm();

    const firstNameRequired = await practiceFormPage.firstName.evaluate(
      element => element.validity.valueMissing
    );

    expect(firstNameRequired).toBe(true);
    await expect(practiceFormPage.confirmationModal).not.toBeVisible();
  });

  // TC 4: Verify email and mobile validation
  test('Verify email and mobile number validation', async ({ practiceFormPage }) => {
    const invalidUser = practiceFormData.invalidUser;

    await practiceFormPage.firstName.fill('Arun');
    await practiceFormPage.lastName.fill('Menon');
    await practiceFormPage.email.fill(invalidUser.email);
    await practiceFormPage.mobile.fill('123456789012');

    const emailIsValid = await practiceFormPage.email.evaluate(
      element => element.checkValidity()
    );

    expect(emailIsValid).toBe(false);

    await expect(practiceFormPage.mobile).toHaveAttribute('maxlength', '10');
    await expect(practiceFormPage.mobile).toHaveValue('1234567890');
  });

  // TC 5: Verify empty form submission
  test('Verify validation when all fields are empty and Submit is clicked', async ({ practiceFormPage }) => {
    await practiceFormPage.submitForm();

    const firstNameRequired = await practiceFormPage.firstName.evaluate(
      element => element.validity.valueMissing
    );

    const mobileRequired = await practiceFormPage.mobile.evaluate(
      element => element.validity.valueMissing
    );

    expect(firstNameRequired).toBe(true);
    expect(mobileRequired).toBe(true);

    await expect(practiceFormPage.confirmationModal).not.toBeVisible();
  });

  // TC 6: Verify submitting the form with only mandatory fields
  test('Verify submitting the form with only mandatory fields', async ({ practiceFormPage }) => {
    const user = practiceFormData.validUser;

    await practiceFormPage.fillPersonalDetails(
      user.firstName,
      user.lastName,
      user.email,
      user.mobile
    );

    await practiceFormPage.selectGender(user.gender);

    await practiceFormPage.submitForm();

    await expect(practiceFormPage.confirmationModal).toBeVisible();

    await expect(practiceFormPage.modalTitle)
      .toHaveText('Thanks for submitting the form');
  });

  // TC 7: Verify Close button functionality after form submission
  test('Verify Close button functionality after successful submission', async ({ practiceFormPage }) => {
    const user = practiceFormData.validUser;

    await practiceFormPage.fillPersonalDetails(
      user.firstName,
      user.lastName,
      user.email,
      user.mobile
    );

    await practiceFormPage.selectGender(user.gender);

    await practiceFormPage.submitForm();

    await expect(practiceFormPage.confirmationModal).toBeVisible();

    await practiceFormPage.closeConfirmationModal();

    await expect(practiceFormPage.confirmationModal).not.toBeVisible();
  });

});
