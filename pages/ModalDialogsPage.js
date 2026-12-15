
class ModalDialogsPage {
  constructor(page) {
    this.page = page;

    // Modal buttons
    this.smallModalButton = page.locator('#showSmallModal');
    this.largeModalButton = page.locator('#showLargeModal');

    // Modal elements
    this.modalTitle = page.locator('.modal-title');
    this.modalBody = page.locator('.modal-body');

    // Close buttons
    this.smallModalCloseButton = page.locator('#closeSmallModal');
    this.largeModalCloseButton = page.locator('#closeLargeModal');
  }

  async navigate() {
    await this.page.goto('/modal-dialogs', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async openSmallModal() {
    await this.smallModalButton.click();
  }

  async openLargeModal() {
    await this.largeModalButton.click();
  }

  async closeSmallModal() {
    await this.smallModalCloseButton.click();
  }

  async closeLargeModal() {
    await this.largeModalCloseButton.click();
  }
}

module.exports = ModalDialogsPage;
