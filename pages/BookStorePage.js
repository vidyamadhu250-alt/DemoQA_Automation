
class BookStorePage {
  constructor(page) {
    this.page = page;

    // Locators
    this.searchBox = page.locator('#searchBox');
    this.loginButton = page.getByRole('button', {
      name: 'Login'
    });

    this.pageHeading = page.getByRole('link', {
      name: 'Book Store',
      exact: true
    });

    this.bookRows = page.locator('table tbody tr');
    this.bookTitles = page.locator('table tbody tr td a');
  }

  async navigate() {
    await this.page.goto('/books', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async searchBook(bookName) {
    await this.searchBox.fill(bookName);
  }

  async clearSearch() {
    await this.searchBox.clear();
  }

  async openBook(bookName) {
    await this.page.getByRole('link', {
      name: bookName,
      exact: true
    }).click();
  }

  async clickLogin() {
    await this.loginButton.click();
  }
}

module.exports = BookStorePage;
