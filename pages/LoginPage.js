// pages/LoginPage.js
const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username, password) {
    await this.page.fill('#user-name', username);
    await this.page.fill('#password', password);
    await this.page.click('#login-button');
  }

  async verifyLoginSuccess() {
    await expect(this.page).toHaveURL(/inventory/);
  }

  async verifyLoginError() {
    await expect(this.page.locator(':text-is("Epic sadface: Username and password do not match any user in this service")')).toBeVisible();
    //await page.locator(':text-is("Epic sadface: Username and password do not match any user in this service")');
  }
}

module.exports = { LoginPage };