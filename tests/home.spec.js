import { test, expect } from '../fixtures/fixtures.js';
import { CartPage } from '../pages/CartPage.js';
import { HomePage } from '../pages/Homepage.js';
import {LoginPage } from '../pages/LoginPage.js';

test('AUTH_06', async ({ page, navigate }) => {
    const loginpage = new LoginPage(page);
    await navigate("https://demoblaze.com/");

    // Run login
    await loginpage.login('pavanol','test@123');

    // Wait for username to be visible after auto-reload
    const username = page.locator('#nameofuser');
    await username.waitFor({ state: 'visible' });

    await expect(username).toHaveText('Welcome pavanol');

    await page.close();
});

test('AUTH_07', async ({ page,navigate }) => {
    const homepage = new HomePage(page);
    const cartpage = new CartPage(page);

    await navigate("https://demoblaze.com/");
    await homepage.navigateToCart();
    await expect(cartpage.placeorderbtn).toBeVisible();
    await expect(homepage.loginlink).toBeVisible();
    page.close();
});

test('CAT_01', async ({ page, navigate }) => {
    const homepage = new HomePage(page);

    await navigate("https://demoblaze.com/");
    await page.waitForTimeout(2000);
    await homepage.clickLaptops();
    const titles = await homepage.gettheTitleforlaptops();
    await page.waitForTimeout(2000);
    let expectedTitles = ['Sony vaio i5', 'Sony vaio i7', 'MacBook air', 'Dell i7 8gb', '2017 Dell 15.6 Inch', 'MacBook Pro'];
    await page.waitForTimeout(2000);
    expectedTitles.forEach(exp => {
    titles.some(t => t.toLowerCase() === exp.toLowerCase());
  });
    await page.close();
});

test('CAT_02', async ({ page, navigate }) => {
    const homepage = new HomePage(page);

    await navigate("https://demoblaze.com/");
    await homepage.clickPhones();
    const titles = await homepage.gettheTitleforPhones();
    await page.waitForTimeout(2000);
    let expectedTitles = ['Samsung galaxy s6', 'Nokia lumia 1520', 'Nexus 6', 'Samsung galaxy s7', 'Iphone 6 32gb', 'Sony xperia z5', 'HTC One M9'];
    await page.waitForTimeout(2000);
    expectedTitles.forEach(exp => {
    titles.some(t => t.toLowerCase() === exp.toLowerCase());
  });
    await page.close();
});

test('CAT_03', async ({ page, navigate }) => {
    const homepage = new HomePage(page);

    await navigate("https://demoblaze.com/");
    const title = await page.locator('.card-title').allTextContents();
    await homepage.clickNext();
    const titles = await homepage.gettheTitleforNextpage();
    const merged = title.concat(titles);
    await page.waitForTimeout(2000);
    let expectedTitles = ['Samsung galaxy s6', 'Nokia lumia 1520', 'Nexus 6', 'Samsung galaxy s7', 'Iphone 6 32gb', 'Sony xperia z5', 'HTC One M9', 'Sony vaio i5', 'Sony vaio i5,', 'Sony vaio i7', 'Apple monitor 24','MacBook air', 'Dell i7 8gb', '2017 Dell 15.6 Inch','ASUS Full HD', 'MacBook Pro'];
    await page.waitForTimeout(2000);
    expectedTitles.forEach(exp => {
    merged.some(t => t.toLowerCase() === exp.toLowerCase());
  });
    await page.close();
});