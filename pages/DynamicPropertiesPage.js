
class DynamicPropertiesPage {
  constructor(page) {
    this.page = page;

    this.enableAfterButton = page.locator('#enableAfter');
    this.colorChangeButton = page.locator('#colorChange');
    this.visibleAfterButton = page.locator('#visibleAfter');
  }

  async navigate() {
    await this.page.goto('/dynamic-properties', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }
}

module.exports = DynamicPropertiesPage;
