
const { test, expect } = require('../fixtures/testFixtures');

const bookData = require('../test-data/bookStoreData.json');
const registerData = require('../test-data/registerData.json');
const loginData = require('../test-data/loginData.json');

test.describe('DemoQA Book Store Application', () => {

  // BOOK STORE MODULE

  test('Verify Book Store page is displayed', async ({ bookStorePage }) => {
    await bookStorePage.navigate();

    await expect(bookStorePage.pageHeading).toBeVisible();
    await expect(bookStorePage.searchBox).toBeVisible();
    await expect(bookStorePage.loginButton).toBeVisible();
  });

  test('Verify book list is displayed', async ({ bookStorePage }) => {
    await bookStorePage.navigate();

    await expect(bookStorePage.bookRows).toHaveCount(8);
    await expect(bookStorePage.bookTitles.first()).toBeVisible();
  });

  test('Verify searching a book by title', async ({ bookStorePage }) => {
    await bookStorePage.navigate();

    await bookStorePage.searchBook(bookData.searchBook);

    await expect(
      bookStorePage.bookTitles.filter({
        hasText: bookData.expectedBook
      })
    ).toBeVisible();
  });

  test('Verify opening a book', async ({ bookStorePage }) => {
    await bookStorePage.navigate();

    await bookStorePage.openBook(bookData.expectedBook);

    await expect(bookStorePage.page).toHaveURL(/\/books\?search=/);
  });

  test('Verify no results for invalid book search', async ({ bookStorePage }) => {
    await bookStorePage.navigate();

    await bookStorePage.searchBook(bookData.invalidSearch);

    await expect(bookStorePage.bookTitles).toHaveCount(0);
  });


  // LOGIN MODULE

  test('Verify Login page is displayed', async ({ loginPage }) => {
    await loginPage.navigate();

    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.newUserButton).toBeVisible();
  });

  test('Verify login with invalid credentials', async ({ loginPage }) => {
    await loginPage.navigate();

    await loginPage.login(
      loginData.invalidUsername,
      loginData.invalidPassword
    );

    await expect(loginPage.errorMessage).toContainText(
      'Invalid username or password!'
    );
  });

  test('Verify navigation from Login to Register page', async ({ loginPage, registerPage }) => {
    await loginPage.navigate();

    await loginPage.clickNewUser();

    await expect(registerPage.firstName).toBeVisible();
    await expect(registerPage.lastName).toBeVisible();
  });


  // REGISTER MODULE

  test('Verify Register page is displayed', async ({ registerPage }) => {
    await registerPage.navigate();

    await expect(registerPage.firstName).toBeVisible();
    await expect(registerPage.lastName).toBeVisible();
    await expect(registerPage.username).toBeVisible();
    await expect(registerPage.password).toBeVisible();
    await expect(registerPage.registerButton).toBeVisible();
    await expect(registerPage.backToLoginButton).toBeVisible();
  });

  test('Verify registration form accepts input data', async ({ registerPage }) => {
    await registerPage.navigate();

    await registerPage.fillRegistrationDetails(registerData);

    await expect(registerPage.firstName).toHaveValue(registerData.firstName);
    await expect(registerPage.lastName).toHaveValue(registerData.lastName);
    await expect(registerPage.username).toHaveValue(registerData.username);
    await expect(registerPage.password).toHaveValue(registerData.password);
  });

  test('Verify navigation from Register to Login page', async ({ registerPage, loginPage }) => {
    await registerPage.navigate();

    await registerPage.backToLogin();

    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();
  });

});
