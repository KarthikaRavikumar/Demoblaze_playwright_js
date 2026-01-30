import { test, expect } from '../fixtures/fixtures.js';
import ProductPage from '../pages/ProductPage.js';

test('PROD_01', async ({ page, navigate}) => {
  const productPage = new ProductPage(page);

  await navigate("https://demoblaze.com/");
  await page.waitForTimeout(2000);

  const num = Math.floor(Math.random() * 9) + 1;
  await productPage.clickrandomProduct(num);

  // productPage exposes locators for visibility checks
  await expect(productPage.productName).toBeVisible();
  await expect(productPage.productPrice).toBeVisible();
  await expect(productPage.productDescription).toBeVisible();
});

test('PROD_02', async ({ page, navigate}) =>{
  const productPage = new ProductPage(page);

  await navigate("https://demoblaze.com/");
  await page.waitForTimeout(2000);

  const num = Math.floor(Math.random() * 9) + 1;
  await productPage.clickrandomProduct(num);
  await page.waitForTimeout(5000);

  expect(await productPage.getWidth()).toBe('400'); 
  expect(await productPage.getHeight()).toBe('280');
});

test('PROD_03', async ({ page }) => {
  const productPage = new ProductPage(page);

  await page.goto('https://demoblaze.com/');

  // Get ALL prices FIRST
  const priceList = await productPage.getPricelist();

  //  Click random product
  const index = Math.floor(Math.random() * priceList.length);
  await productPage.clickrandomProduct(index + 1);

  // Get selected product price
  const selectedPrice = await productPage.getSelectedProductPrice();

  // 4 Validate
  expect(priceList).toContain(selectedPrice);
});
