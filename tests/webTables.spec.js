
const { test, expect } = require('../fixtures/testFixtures');

const testData = require('../test-data/webTablesData.json');

test.describe('DemoQA Web Tables Module', () => {

  test.beforeEach(async ({ webTablesPage }) => {
    await webTablesPage.navigate();
  });

  // Test 1: Add Employee
  test('Verify adding a new employee', async ({ webTablesPage }) => {

    await webTablesPage.addEmployee(testData);

    const employeeRow = webTablesPage.tableRows.filter({
      hasText: testData.email
    });

    await expect(employeeRow).toBeVisible();
    await expect(employeeRow).toContainText(testData.firstName);
    await expect(employeeRow).toContainText(testData.lastName);
    await expect(employeeRow).toContainText(testData.department);

  });

  // Test 2: Search Employee
  test('Verify searching for an employee', async ({ webTablesPage }) => {

    await webTablesPage.searchEmployee('Cierra');

    const employeeRow = webTablesPage.tableRows.filter({
      hasText: 'Cierra'
    });

    await expect(employeeRow).toBeVisible();
    await expect(employeeRow).toContainText('Cierra');

  });

  // Test 3: Edit Employee
  test('Verify editing an employee', async ({ webTablesPage }) => {

    await webTablesPage.addEmployee(testData);

    await webTablesPage.editEmployee(
      testData.email,
      testData.updatedEmployee
    );

    const updatedRow = webTablesPage.tableRows.filter({
      hasText: testData.updatedEmployee.email
    });

    await expect(updatedRow).toBeVisible();
    await expect(updatedRow).toContainText(
      testData.updatedEmployee.firstName
    );
    await expect(updatedRow).toContainText(
      testData.updatedEmployee.email
    );
    await expect(updatedRow).toContainText(
      testData.updatedEmployee.department
    );

  });

  // Test 4: Delete Employee
  test('Verify deleting an employee', async ({ webTablesPage }) => {

    await webTablesPage.addEmployee(testData);

    await webTablesPage.deleteEmployee(testData.email);

    const employeeRow = webTablesPage.tableRows.filter({
      hasText: testData.email
    });

    await expect(employeeRow).toHaveCount(0);

  });

});
