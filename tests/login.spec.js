import { test, expect } from '../fixtures/fixtures.js';
import {LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/Homepage.js';

test('AUTH_03', async ({ page, navigate}) => {

  const loginpage = new LoginPage(page);

  await navigate("https://demoblaze.com/");

  await loginpage.login('pavanol','test@123');

  await 

  await expect(page.locator('#nameofuser')).toHaveText('Welcome pavanol');

});
test('AUTH_04', async ({page, randomEmail, randomString, navigate}) => {
    const loginpage = new LoginPage(page);

  await navigate("https://demoblaze.com/");

  // MUST start listening for dialog BEFORE login
  const dialogPromise = page.waitForEvent('dialog');

  // Attempt invalid login
  await loginpage.login(randomEmail, randomString);

  // Wait for the alert dialog
  const dialog = await dialogPromise;

  // Assertion
  await expect(dialog.message()).toContain("User does not exist.");
  await dialog.accept();
});
test('AUTH_05', async ({ page}) => {

  const loginpage = new LoginPage(page);
  const homepage = new HomePage(page);

  await page.goto("https://demoblaze.com/");

  await loginpage.login('pavanol','test@123');
  await homepage.logout();

  await expect(page.locator('#nameofuser')).toBeHidden();
  await expect(page.locator('#login2')).toBeVisible();

});