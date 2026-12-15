class MenuPage {
  constructor(page) {
    this.page = page;

    this.mainItem1 = page.getByRole('link', {
      name: 'Main Item 1',
      exact: true
    });

    this.mainItem2 = page.getByRole('link', {
      name: 'Main Item 2',
      exact: true
    });

    this.mainItem3 = page.getByRole('link', {
      name: 'Main Item 3',
      exact: true
    });

    this.subItem = page.getByRole('link', {
      name: 'Sub Item',
      exact: true
    }).first();

    this.subSubList = page.getByRole('link', {
      name: 'SUB SUB LIST »',
      exact: true
    });

    this.subSubItem1 = page.getByRole('link', {
      name: 'Sub Sub Item 1',
      exact: true
    });

    this.subSubItem2 = page.getByRole('link', {
      name: 'Sub Sub Item 2',
      exact: true
    });
  }

  async navigate() {
    await this.page.goto('/menu', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async hoverMainItem2() {
    await this.mainItem2.hover();
  }

  async hoverSubItem() {
    await this.subItem.hover();
  }

  async hoverSubSubList() {
    await this.subSubList.hover();
  }
}

module.exports = MenuPage;