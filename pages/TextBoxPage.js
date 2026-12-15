
class TextBoxPage {
  constructor(page) {
    this.page = page;

    this.fullName = page.locator('#userName');
    this.email = page.locator('#userEmail');
    this.currentAddress = page.locator('#currentAddress');
    this.permanentAddress = page.locator('#permanentAddress');
    this.submitButton = page.locator('#submit');
    this.output = page.locator('#output');
  }

  async navigate() {
  await this.page.goto('/text-box', {
    waitUntil: 'domcontentloaded',
    timeout: 60000
  });
}

  async fillTextBoxDetails(name, email, currentAddress, permanentAddress) {
    await this.fullName.fill(name);
    await this.email.fill(email);
    await this.currentAddress.fill(currentAddress);
    await this.permanentAddress.fill(permanentAddress);
  }

  async submitForm() {
    await this.submitButton.click();
  }
}

module.exports = TextBoxPage;
