
class CheckBoxPage {
  constructor(page) {
    this.page = page;

    this.homeCheckbox = page.getByRole('checkbox', {
      name: 'Select Home'
    });

    this.homeLabel = page.locator(
      '.rc-tree-node-content-wrapper[title="Home"]'
    );

    this.result = page.locator('#result');
  }

  async navigate() {
    await this.page.goto('/checkbox', {
      waitUntil: 'commit',
      timeout: 60000
    });

    await this.homeCheckbox.waitFor({
      state: 'visible',
      timeout: 15000
    });
  }

  async selectHome() {
    await this.homeCheckbox.click();
  }
}

module.exports = CheckBoxPage;
