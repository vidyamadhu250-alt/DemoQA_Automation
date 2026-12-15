
class AccordianPage {
  constructor(page) {
    this.page = page;

    this.accordionItems = page.locator(
      '#accordianContainer .accordion-item'
    );

    this.section1Heading = this.accordionItems.nth(0).locator('button.accordion-button');
    this.section2Heading = this.accordionItems.nth(1).locator('button.accordion-button');
    this.section3Heading = this.accordionItems.nth(2).locator('button.accordion-button');

    this.section1Content = this.accordionItems.nth(0).locator('.accordion-collapse');
    this.section2Content = this.accordionItems.nth(1).locator('.accordion-collapse');
    this.section3Content = this.accordionItems.nth(2).locator('.accordion-collapse');
  }

  async navigate() {
    await this.page.goto('/accordian', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async clickSection1() {
    await this.section1Heading.click();
  }

  async clickSection2() {
    await this.section2Heading.click();
  }

  async clickSection3() {
    await this.section3Heading.click();
  }
}

module.exports = AccordianPage;
