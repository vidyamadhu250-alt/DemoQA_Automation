
class ButtonsPage {
  constructor(page) {
    this.page = page;

    this.doubleClickButton = page.locator('#doubleClickBtn');
    this.rightClickButton = page.locator('#rightClickBtn');
    this.dynamicClickButton = page.getByRole('button', {
      name: 'Click Me',
      exact: true
    });

    this.doubleClickMessage = page.locator('#doubleClickMessage');
    this.rightClickMessage = page.locator('#rightClickMessage');
    this.dynamicClickMessage = page.locator('#dynamicClickMessage');
  }

  async navigate() {
    await this.page.goto('/buttons', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async doubleClick() {
    await this.doubleClickButton.dblclick();
  }

  async rightClick() {
    await this.rightClickButton.click({ button: 'right' });
  }

  async dynamicClick() {
    await this.dynamicClickButton.click();
  }
}

module.exports = ButtonsPage;
