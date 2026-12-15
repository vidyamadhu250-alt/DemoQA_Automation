
class PracticeFormPage {
  constructor(page) {
    this.page = page;

    // Personal Information
    this.firstName = page.locator('#firstName');
    this.lastName = page.locator('#lastName');
    this.email = page.locator('#userEmail');
    this.mobile = page.locator('#userNumber');
    this.address = page.locator('#currentAddress');

    // Gender
    this.male = page.locator('label[for="gender-radio-1"]');
    this.female = page.locator('label[for="gender-radio-2"]');
    this.other = page.locator('label[for="gender-radio-3"]');

    // Date of Birth
    this.dateOfBirth = page.locator('#dateOfBirthInput');

    // Subjects
    this.subjectsInput = page.locator('#subjectsInput');

    // Hobbies
    this.sports = page.locator('label[for="hobbies-checkbox-1"]');
    this.reading = page.locator('label[for="hobbies-checkbox-2"]');
    this.music = page.locator('label[for="hobbies-checkbox-3"]');

    // Picture Upload
    this.uploadPicture = page.locator('#uploadPicture');

    // State and City
    this.state = page.locator('#state');
    this.city = page.locator('#city');

    // Submit and Confirmation
    this.submitButton = page.locator('#submit');
    this.confirmationModal = page.locator('.modal-content');
    this.modalTitle = page.locator('#example-modal-sizes-title-lg');
    this.closeButton = page.locator('#closeLargeModal');
  }

  // Navigate to Practice Form
  async navigate() {
    await this.page.goto('/automation-practice-form', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  // Fill Personal Details
  async fillPersonalDetails(firstName, lastName, email, mobile) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);
    await this.mobile.fill(mobile);
  }

  // Select Gender
  async selectGender(gender) {
    switch (gender) {
      case 'Male':
        await this.male.click();
        break;

      case 'Female':
        await this.female.click();
        break;

      case 'Other':
        await this.other.click();
        break;

      default:
        throw new Error(`Invalid gender: ${gender}`);
    }
  }

  // Enter Mobile Number
  async enterMobileNumber(mobile) {
    await this.mobile.fill(mobile);
  }

  // Select Date of Birth
  async enterDateOfBirth(date) {
    await this.dateOfBirth.fill(date);
    await this.dateOfBirth.press('Enter');
  }

  // Select Single Subject
  async enterSubject(subject) {
    await this.subjectsInput.fill(subject);
    await this.subjectsInput.press('Enter');
  }

  // Select Multiple Subjects
  async enterSubjects(subjects) {
    for (const subject of subjects) {
      await this.subjectsInput.fill(subject);
      await this.subjectsInput.press('Enter');
    }
  }

  // Select Hobbies
  async selectHobbies() {
    await this.sports.click();
    await this.reading.click();
  }

  // Fill Address
  async fillAddress(address) {
    await this.address.fill(address);
  }

  // Upload Image
  async uploadImage(filePath) {
    await this.uploadPicture.setInputFiles(filePath);
  }

  // Select State
  async selectState(state) {
    await this.state.click();
    await this.page.getByText(state, { exact: true }).last().click();
  }

  // Select City
  async selectCity(city) {
    await this.city.click();
    await this.page.getByText(city, { exact: true }).last().click();
  }

  // Submit Form
  async submitForm() {
    await this.submitButton.click();
  }

  // Close Confirmation Modal
  async closeConfirmationModal() {
    await this.closeButton.click();
  }
}

module.exports = PracticeFormPage;
