const { test, expect } = require('../fixtures/testFixtures');

test.describe('DemoQA Slider Module', () => {

  test.beforeEach(async ({ sliderPage }) => {
    await sliderPage.navigate();
  });

  test('Verify default slider value', async ({ sliderPage }) => {
    await expect(sliderPage.slider).toHaveValue('25');
  });

  test('Verify changing slider value', async ({ sliderPage }) => {
    await sliderPage.moveSlider('75');

    await expect(sliderPage.slider).toHaveValue('75');
  });

  test('Verify slider displayed value', async ({ sliderPage }) => {
    await sliderPage.moveSlider('60');

    await expect(sliderPage.sliderValue).toHaveValue('60');
  });

});