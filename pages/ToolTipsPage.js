
class ToolTipsPage {
  constructor(page) {
    this.page = page;

    this.toolTipButton = page.locator('#toolTipButton');
    this.toolTipTextField = page.locator('#toolTipTextField');

    // These elements are links, not ID-based elements
    this.contraryLink = page.getByRole('link', {
      name: 'Contrary',
      exact: true
    });

    this.sectionLink = page.getByRole('link', {
      name: '1.10.32',
      exact: true
    });

    this.tooltip = page.locator('.tooltip-inner');
  }

  async navigate() {
    await this.page.goto('/tool-tips', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async hoverButton() {
    await this.toolTipButton.hover();
  }

  async hoverTextField() {
    await this.toolTipTextField.hover();
  }

  async hoverContraryLink() {
    await this.contraryLink.hover();
  }

  async hoverSectionLink() {
    await this.sectionLink.hover();
  }
}

module.exports = ToolTipsPage;
