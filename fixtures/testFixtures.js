
const { test: base, expect } = require('@playwright/test');

const TextBoxPage = require('../pages/TextBoxPage');
const RadioButtonPage = require('../pages/RadioButtonPage');
const CheckBoxPage = require('../pages/CheckBoxPage');
const ButtonsPage = require('../pages/ButtonsPage');
const WebTablesPage = require('../pages/WebTablesPage');
const BookStorePage = require('../pages/BookStorePage');
const LoginPage = require('../pages/LoginPage');
const RegisterPage = require('../pages/RegisterPage');
const AlertsPage = require('../pages/AlertsPage');
const UploadDownloadPage = require('../pages/UploadDownloadPage');
const DynamicPropertiesPage = require('../pages/DynamicPropertiesPage');
const ModalDialogsPage = require('../pages/ModalDialogsPage');
const ToolTipsPage = require('../pages/ToolTipsPage');
const AccordianPage = require('../pages/AccordianPage');
const AutoCompletePage = require('../pages/AutoCompletePage');
const DatePickerPage = require('../pages/DatePickerPage');
const SliderPage = require('../pages/SliderPage');
const ProgressBarPage = require('../pages/ProgressBarPage');
const TabsPage = require('../pages/TabsPage');
const MenuPage = require('../pages/MenuPage');
const PracticeFormPage = require('../pages/PracticeFormPage');
const { captureScreenshot } = require('../utils/screenshotUtils');
const commonUtils = require('../utils/commonUtils');

const test = base.extend({

  textBoxPage: async ({ page }, use) => {
    const textBox = new TextBoxPage(page);
    await use(textBox);
  },

  radioButtonPage: async ({ page }, use) => {
    const radioButton = new RadioButtonPage(page);
    await use(radioButton);
},

checkBoxPage: async ({ page }, use) => {
    const checkBox = new CheckBoxPage(page);
    await use(checkBox);
},

buttonsPage: async ({ page }, use) => {
    const buttons = new ButtonsPage(page);
    await use(buttons);
},

webTablesPage: async ({ page }, use) => {
    const webTables = new WebTablesPage(page);
    await use(webTables);
},

bookStorePage: async ({ page }, use) => {
  const bookStore = new BookStorePage(page);
  await use(bookStore);
},

loginPage: async ({ page }, use) => {
  const login = new LoginPage(page);
  await use(login);
},

registerPage: async ({ page }, use) => {
  const register = new RegisterPage(page);
  await use(register);
},

alertsPage: async ({ page }, use) => {
  const alerts = new AlertsPage(page);
  await use(alerts);
},

uploadDownloadPage: async ({ page }, use) => {
  const uploadDownload = new UploadDownloadPage(page);
  await use(uploadDownload);
},

dynamicPropertiesPage: async ({ page }, use) => {
  const dynamicProperties = new DynamicPropertiesPage(page);
  await use(dynamicProperties);
},

modalDialogsPage: async ({ page }, use) => {
  const modalDialogs = new ModalDialogsPage(page);
  await use(modalDialogs);
},

toolTipsPage: async ({ page }, use) => {
  const toolTips = new ToolTipsPage(page);
  await use(toolTips);
},

accordianPage: async ({ page }, use) => {
  const accordian = new AccordianPage(page);
  await use(accordian);
},

autoCompletePage: async ({ page }, use) => {
  const autoComplete = new AutoCompletePage(page);
  await use(autoComplete);
},

datePickerPage: async ({ page }, use) => {
  const datePicker = new DatePickerPage(page);
  await use(datePicker);
},

sliderPage: async ({ page }, use) => {
  const slider = new SliderPage(page);
  await use(slider);
},

progressBarPage: async ({ page }, use) => {
  const progressBar = new ProgressBarPage(page);
  await use(progressBar);
},

tabsPage: async ({ page }, use) => {
  const tabs = new TabsPage(page);
  await use(tabs);
},

menuPage: async ({ page }, use) => {
  const menu = new MenuPage(page);
  await use(menu);
},

practiceFormPage: async ({ page }, use) => {
  const practiceForm = new PracticeFormPage(page);
  await use(practiceForm);
},

  screenshotUtils: async ({ page }, use) => {
    await use({
      capture: (name) => captureScreenshot(page, name)
    });
  },

  commonUtils: async ({}, use) => {
    await use(commonUtils);
  }

});

module.exports = { test, expect };
