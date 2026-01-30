import { test, expect } from '../fixtures/fixtures.js';
import ProductPage from '../pages/ProductPage.js';
import { HomePage } from '../pages/Homepage.js';
import { CartPage } from '../pages/CartPage.js';

test('CART_01', async ({ page, navigate }) => {
  const productPage = new ProductPage(page);

  await navigate('https://demoblaze.com/index.html');

  // Select a product first, then add it to the cart
  await productPage.clickrandomProduct(1);
  await productPage.addProductToCart();

  await page.locator('#cartur').click();

  const cartRows = page.locator('#tbodyid tr');
  await expect(cartRows).toHaveCount(1);
});

test('CART_02', async ({ page, navigate }) => {
    const productPage = new ProductPage(page);
    const homepage = new HomePage(page);
    await navigate('https://demoblaze.com/index.html')
    const cartRows = page.locator('#tbodyid tr');

  // Click a random product 1 and add to cart
  await productPage.clickrandomProduct(1);
  await productPage.addProductToCart();
  await navigate('https://demoblaze.com/index.html');

  // Click a random product 2 and add to cart
  await productPage.clickrandomProduct(2);
  await productPage.addProductToCart();
  await homepage.navigateToCart();

    //Verify both products are in the cart
    await expect(cartRows).toHaveCount(2);
});

test('CART_03', async ({ page, navigate }) => {

    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const homepage = new HomePage(page);
    
    await navigate('https://demoblaze.com/index.html')
    const cartRows = page.locator('#tbodyid tr');

  // Click a random product 1 and add to cart
  await productPage.clickrandomProduct(1);
  await productPage.addProductToCart();
  await navigate('https://demoblaze.com/index.html');

  // Click a random product 2 and add to cart
  await productPage.clickrandomProduct(2);
  await productPage.addProductToCart();
  await homepage.navigateToCart();

    //Delete a random product from cart
  // Ensure precondition: two items in cart
  await expect(cartRows).toHaveCount(2);

  // Delete a random product from cart
  await cartPage.deletetheRandomCartItem();

  //Verify only one product remains in the cart
  await expect(cartRows).toHaveCount(1);
});

test('CART_04', async ({ page, navigate }) => {
    const productPage = new ProductPage(page);
    const homepage = new HomePage(page);
    await navigate('https://demoblaze.com/index.html')

  // Click a random product 1 and add to cart
  await productPage.clickrandomProduct(1);
  await productPage.addProductToCart();
  await navigate('https://demoblaze.com/index.html');

  // Click a random product 2 and add to cart
  await productPage.clickrandomProduct(2);
  await productPage.addProductToCart();
  await homepage.navigateToCart();

  // Verify both products are in the cart
  const rowPriceCells = page.locator('#tbodyid tr td:nth-child(3)');
  await expect(page.locator('#tbodyid tr')).toHaveCount(2);

  // Wait for total to be populated and stable
  await page.locator('#totalp').waitFor({ state: 'visible' });

  // Read individual prices from the cart rows and compute expected total
  const priceTexts = await rowPriceCells.allTextContents();
  const prices = priceTexts.map(t => Number(t.replace('$', '').replace(/,/g, '').trim()));
  const totalPriceText = (await page.locator('#totalp').textContent()) || '0';
  const totalPrice = Number(totalPriceText.replace(/[^\d.]/g, '').trim());
  const expectedTotal = prices.reduce((s, p) => s + p, 0);
  expect(totalPrice).toBe(expectedTotal);
    });
async function addProductToCart(page, productPage) {
  const addToCartRequest = page.waitForResponse(response =>
    response.url().includes('/addtocart') && response.status() === 200
  );

  page.once('dialog', async dialog => {
    await dialog.accept();
  });

  await productPage.clickAddToCart();
  await addToCartRequest;
}
test('CART_05', async ({ page, navigate }) => {
  const productPage = new ProductPage(page);
  const homepage = new HomePage(page);

  await navigate('https://demoblaze.com/index.html');

  // ---------- First product ----------

  await productPage.clickrandomProduct(1);
  await productPage.addProductToCart();

  await homepage.navigateToCart();
  const cartRows = page.locator('#tbodyid tr');
  await expect(cartRows).toHaveCount(1);

  await navigate('https://demoblaze.com/index.html');

  // ---------- Second product ----------

  await productPage.clickrandomProduct(2);
  await productPage.addProductToCart();

  await navigate('https://demoblaze.com/index.html');

  // ---------- Verify cart has 2 products ----------
  await homepage.navigateToCart();
  await expect(cartRows).toHaveCount(2);
  await page.close();
});