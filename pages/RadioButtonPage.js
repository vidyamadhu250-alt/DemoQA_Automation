
class RadioButtonPage {
  constructor(page) {
    this.page = page;

    this.yesRadio = page.locator('#yesRadio');
    this.impressiveRadio = page.locator('#impressiveRadio');
    this.noRadio = page.locator('#noRadio');

    this.yesLabel = page.locator('label[for="yesRadio"]');
    this.impressiveLabel = page.locator('label[for="impressiveRadio"]');

    this.result = page.locator('.text-success');
  }

  async navigate() {
    await this.page.goto('/radio-button', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async selectYes() {
    await this.yesLabel.click();
  }

  async selectImpressive() {
    await this.impressiveLabel.click();
  }
}

module.exports = RadioButtonPage;
