
class WebTablesPage {
  constructor(page) {
    this.page = page;

    this.addButton = page.locator('#addNewRecordButton');
    this.searchBox = page.locator('#searchBox');

    this.firstName = page.locator('#firstName');
    this.lastName = page.locator('#lastName');
    this.email = page.locator('#userEmail');
    this.age = page.locator('#age');
    this.salary = page.locator('#salary');
    this.department = page.locator('#department');
    this.submitButton = page.locator('#submit');

    this.tableRows = page.locator(
      '.web-tables-wrapper table tbody tr'
    );
  }

  async navigate() {
    await this.page.goto('/webtables', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async addEmployee(data) {
    await this.addButton.click();

    await this.fillEmployeeDetails(data);

    await this.submitButton.click();
  }

  async fillEmployeeDetails(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.email.fill(data.email);
    await this.age.fill(String(data.age));
    await this.salary.fill(String(data.salary));
    await this.department.fill(data.department);
  }

  async searchEmployee(name) {
    await this.searchBox.fill(name);
  }

  async editEmployee(email, updatedData) {
    const employeeRow = this.tableRows.filter({
      hasText: email
    });

    await employeeRow.locator('span[title="Edit"]').click();

    await this.fillEmployeeDetails(updatedData);

    await this.submitButton.click();
  }

  async deleteEmployee(email) {
    const employeeRow = this.tableRows.filter({
      hasText: email
    });

    await employeeRow.locator('span[title="Delete"]').click();
  }
}

module.exports = WebTablesPage;
