import { test, expect } from '../fixtures/fixtures.js';
import { ProductPage } from '../pages/ProductPage.js';
import { HomePage } from '../pages/Homepage.js';
import { LoginPage } from '../pages/LoginPage.js';

test('CART_01', async ({ page, navigate }) => {
    const productPage = new ProductPage(page);
    await navigate('https://demoblaze.com/index.html')
    //Click a random product
    const num = Math.floor(Math.random() * 9) + 1;
    await productPage.clickrandomProduct(num);
    //add the product to cart
    await productPage.clickAddToCart();
    //Handle the alert popup
    page.on('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
    });
});

test('CART_02', async ({ page, navigate }) => {
    const productPage = new ProductPage(page);
    const homepage = new HomePage(page);
    await navigate('https://demoblaze.com/index.html')
    //Click a random product 1
    const num = Math.floor(Math.random() * 9) + 1;
    await productPage.clickrandomProduct(num);
    //add the product to cart
    await productPage.clickAddToCart();
    //Handle the alert popup
    page.on('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
    await homepage.homelink.click();
    //Click a random product 2
    const num2 = Math.floor(Math.random() * 9) + 1;
    await productPage.clickrandomProduct(num2);
    //add the product to cart
    await productPage.clickAddToCart();
    //Handle the alert popup
    page.on('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
    await homepage.cartLink.click();
    //Verify both products are in the cart
    await expect(page.locator('table#cartTable tbody tr')).toHaveCount(2);
    });
    });  
});

test('CART_03', async ({ page, navigate }) => {
    const productPage = new ProductPage(page);
    const homepage = new HomePage(page);
    await navigate('https://demoblaze.com/index.html')
    //Click a random product 1
    const num = Math.floor(Math.random() * 9) + 1;
    await productPage.clickrandomProduct(num);
    //add the product to cart
    await productPage.clickAddToCart();
    //Handle the alert popup
    page.on('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
    await homepage.homelink.click();
    //Click a random product 2
    const num2 = Math.floor(Math.random() * 9) + 1;
    await productPage.clickrandomProduct(num2);
    //add the product to cart
    await productPage.clickAddToCart();
    //Handle the alert popup
    page.on('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
    });
    await homepage.cartLink.click();
    //Delete a random product from cart
    await cartPage.deletetheRandomCartItem();
    //Verify only one product remains in the cart
    await expect(page.locator('table#cartTable tbody tr')).toHaveCount(1);  
});
    });

test('CART_04', async ({ page, navigate }) => {
    const productPage = new ProductPage(page);
    const homepage = new HomePage(page);
    await navigate('https://demoblaze.com/index.html')
    //Click a random product 1
    const num = Math.floor(Math.random() * 9) + 1;
    await productPage.clickrandomProduct(num);
    //add the product to cart
    await productPage.clickAddToCart();
    //get product price1
    const price1 = await productPage.getProductPrice().textContent();
    //Handle the alert popup
    page.on('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
    await homepage.homelink.click();
    //Click a random product 2
    const num2 = Math.floor(Math.random() * 9) + 1;
    await productPage.clickrandomProduct(num2);
    //get product price2
    const price2 = await productPage.getProductPrice().textContent();
    //add the product to cart
    await productPage.clickAddToCart();
    //Handle the alert popup
    page.on('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);
        await dialog.accept();
    await homepage.homelink.click();
    await homepage.cartLink.click();
    //Verify both products are in the cart
    await expect(page.locator('table#cartTable tbody tr')).toHaveCount(2);
    //Verify the total price
    await expect(page.locator('Rel cssSelector td:nth-child(3)')).toContainText(price1.replace('$', '').trim());
    await expect(page.locator('Rel cssSelector td:nth-child(3)')).toContainText(price2.replace('$', '').trim());
    const totalPriceText = await page.locator('#totalp').textContent();
    const totalPrice = Number(totalPriceText);
    const expectedTotal = Number(price1.replace('$', '').trim()) + Number(price2.replace('$', '').trim());
    expect(totalPrice).toBe(expectedTotal);
    });
});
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
  const num1 = Math.floor(Math.random() * 9) + 1;
  await productPage.clickrandomProduct(num1);

  await addProductToCart(page, productPage);

  await homepage.cartLink.click();
  const cartRows = page.locator('#tbodyid tr');
  await expect(cartRows).toHaveCount(1);

  // ---------- Second product ----------
  await homepage.homelink.click();

  let num2;
  do {
    num2 = Math.floor(Math.random() * 9) + 1;
  } while (num2 === num1);

  await productPage.clickrandomProduct(num2);

  await addProductToCart(page, productPage);

  await homepage.cartLink.click();
  await expect(cartRows).toHaveCount(2);
  await page.close();
});