
class UploadDownloadPage {
  constructor(page) {
    this.page = page;

    this.uploadInput = page.locator('#uploadFile');
    this.uploadedFilePath = page.locator('#uploadedFilePath');
    this.downloadButton = page.locator('#downloadButton');
  }

  async navigate() {
    await this.page.goto('/upload-download', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async uploadFile(filePath) {
    await this.uploadInput.setInputFiles(filePath);
  }

  async downloadFile() {
    const downloadPromise = this.page.waitForEvent('download');
    await this.downloadButton.click();
    return await downloadPromise;
  }
}

module.exports = UploadDownloadPage;
