class DatePickerPage {
  constructor(page) {
    this.page = page;

    this.dateInput = page.locator('#datePickerMonthYearInput');
    this.dateTimeInput = page.locator('#dateAndTimePickerInput');

    this.monthSelect = page.locator('.react-datepicker__month-select');
    this.yearSelect = page.locator('.react-datepicker__year-select');

    this.calendar = page.locator('.react-datepicker');
    this.selectedDate = page.locator('.react-datepicker__day--selected');
  }

  async navigate() {
    await this.page.goto('/date-picker', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async selectDate(date) {
    await this.dateInput.click();
    await this.dateInput.fill(date);
    await this.dateInput.press('Enter');
  }

  async selectMonthYear(month, year) {
    await this.dateInput.click();
    await this.monthSelect.selectOption({ label: month });
    await this.yearSelect.selectOption(year);
  }
}

module.exports = DatePickerPage;