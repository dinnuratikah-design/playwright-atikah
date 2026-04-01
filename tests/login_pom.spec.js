// tests/login.spec.js
const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { CartPage } = require('../pages/cartPage');

test.only('valid login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const cartPage = new CartPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await loginPage.verifyLoginSuccess();
  await cartPage.addProduct('Sauce Labs Backpack');
 // await cartPage.verifyProductInCart('Sauce Labs Backpack');
  await cartPage.removeProduct();
  await cartPage.addProduct('Sauce Labs Onesie');
  //await cartPage.verifyProductInCart('Sauce Labs Onesie');
});

test('invalid login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('invalid_user', 'wrong_password');
  await loginPage.verifyLoginError();
});