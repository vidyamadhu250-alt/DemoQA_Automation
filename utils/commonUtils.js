
async function waitForElement(locator) {
  await locator.waitFor({ state: 'visible' });
}

async function clickElement(locator) {
  await locator.click();
}

async function enterText(locator, text) {
  await locator.fill(text);
}

module.exports = {
  waitForElement,
  clickElement,
  enterText
};
