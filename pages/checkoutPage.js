// pages/CheckoutPage.js
const { expect } = require('@playwright/test');

class CheckoutPage {
  constructor(page) {
    this.page = page;
  }

  async completeCheckout() {
    await this.page.fill('#first-name', 'John');
    await this.page.fill('#last-name', 'Doe');
    await this.page.fill('#postal-code', '12345');

    await this.page.click('button:has-text("Continue")');
    await this.page.click('button:has-text("Finish")');
  }

  async verifyOrderSuccess() {
    await expect(this.page.locator('.complete-header'))
      .toHaveText('Thank you for your order!');
  }
}

module.exports = { CheckoutPage };