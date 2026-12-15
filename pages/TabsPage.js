class TabsPage {
  constructor(page) {
    this.page = page;

    this.tabList = page.locator('.nav-tabs');
    this.originTab = page.locator('#demo-tab-origin');
    this.useTab = page.locator('#demo-tab-use');
    this.whatTab = page.locator('#demo-tab-what');

    this.activeTab = page.locator('.nav-link.active');
    this.tabContent = page.locator('.tab-content .tab-pane.active');
  }

  async navigate() {
    await this.page.goto('/tabs', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async clickOriginTab() {
    await this.originTab.click();
  }

  async clickUseTab() {
    await this.useTab.click();
  }

  async clickWhatTab() {
    await this.whatTab.click();
  }
}

module.exports = TabsPage;