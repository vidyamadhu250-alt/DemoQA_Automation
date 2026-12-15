
class LoginPage {
  constructor(page) {
    this.page = page;

    this.username = page.locator('#userName');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login');
    this.newUserButton = page.locator('#newUser');

    this.errorMessage = page.locator('#name');
  }

  async navigate() {
    await this.page.goto('/login', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async clickNewUser() {
    await this.newUserButton.click();
  }
}

module.exports = LoginPage;
