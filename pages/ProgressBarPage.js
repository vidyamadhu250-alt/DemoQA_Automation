class ProgressBarPage {
  constructor(page) {
    this.page = page;

    this.progressBar = page.locator('#progressBar');
    this.progressBarValue = page.locator('#progressBar .progress-bar');
    this.startStopButton = page.locator('#startStopButton');
    this.resetButton = page.locator('#resetButton');
  }

  async navigate() {
    await this.page.goto('/progress-bar', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async startProgress() {
    await this.startStopButton.click();
  }

 
  async resetProgress() {
    await this.resetButton.click();
  }

   async stopProgress() {
  await this.startStopButton.click();
}

}

module.exports = ProgressBarPage;