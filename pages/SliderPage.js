class SliderPage {
  constructor(page) {
    this.page = page;

    this.slider = page.locator('input.range-slider');
    this.sliderValue = page.locator('#sliderValue');
  }

  async navigate() {
    await this.page.goto('/slider', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }

  async getSliderValue() {
    return await this.slider.inputValue();
  }

  async moveSlider(value) {
    await this.slider.fill(String(value));
  }
}

module.exports = SliderPage;