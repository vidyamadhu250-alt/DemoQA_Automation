
class AlertsPage {
  constructor(page) {
    this.page = page;

    this.simpleAlertButton = page.locator('#alertButton');
    this.timerAlertButton = page.locator('#timerAlertButton');
    this.confirmButton = page.locator('#confirmButton');
    this.promptButton = page.locator('#promtButton');

    this.confirmResult = page.locator('#confirmResult');
    this.promptResult = page.locator('#promptResult');
  }

  async navigate() {
    await this.page.goto('/alerts', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async clickSimpleAlert() {
    await this.simpleAlertButton.click();
  }

  async clickTimerAlert() {
    await this.timerAlertButton.click();
  }

  async clickConfirm() {
    await this.confirmButton.click();
  }

  async clickPrompt() {
    await this.promptButton.click();
  }
}

module.exports = AlertsPage;
