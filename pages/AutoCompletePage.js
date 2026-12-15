
class AutoCompletePage {
  constructor(page) {
    this.page = page;

    this.multipleInput = page.locator('#autoCompleteMultipleInput');
    this.singleInput = page.locator('#autoCompleteSingleInput');

    this.multipleValues = page.locator(
      '#autoCompleteMultiple .auto-complete__multi-value'
    );

    this.singleValue = page.locator(
      '#autoCompleteSingle .auto-complete__single-value'
    );

    this.suggestions = page.locator(
      '.auto-complete__option'
    );
  }

  async navigate() {
    await this.page.goto('/auto-complete', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async selectMultipleColor(color) {
    await this.multipleInput.fill(color);
    await this.suggestions.filter({ hasText: color }).first().click();
  }

  async selectSingleColor(color) {
    await this.singleInput.fill(color);
    await this.suggestions.filter({ hasText: color }).first().click();
  }
}

module.exports = AutoCompletePage;
