// pages/CartPage.js
const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.cart-item');
    this.removeButton = page.locator('button:has-text("Remove")');
  }

  async addProduct(productName) {
    await this.page.click(`text=${productName}`);
    await this.page.click(':text-is("Add to cart")');
    await this.page.click(':text-is("Back to products")');
  }

  async removeProduct() {
    await this.removeButton.first().click();
  }

  async verifyProductInCart(productName) {
    await expect(this.cartItems).toContainText(productName);
  }
}

module.exports = { CartPage };