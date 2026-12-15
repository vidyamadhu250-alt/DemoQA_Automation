
class RegisterPage {
  constructor(page) {
    this.page = page;

    // Form locators
    this.firstName = page.locator('#firstname');
    this.lastName = page.locator('#lastname');
    this.username = page.locator('#userName');
    this.password = page.locator('#password');

    this.registerButton = page.locator('#register');
    this.backToLoginButton = page.getByRole('button', {
      name: 'Back to Login'
    });
  }

  async navigate() {
    await this.page.goto('/register', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async fillRegistrationDetails(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.username.fill(data.username);
    await this.password.fill(data.password);
  }

  async clickRegister() {
    await this.registerButton.click();
  }

  async backToLogin() {
    await this.backToLoginButton.click();
  }
}

module.exports = RegisterPage;
