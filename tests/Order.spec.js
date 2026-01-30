import { test, expect } from '../fixtures/fixtures.js';
import ProductPage from '../pages/ProductPage.js';
import { HomePage } from '../pages/Homepage.js';
import { CartPage } from '../pages/CartPage.js';

test('ORDER_01', async ({ page, navigate }) => {

    const productPage = new ProductPage(page);
    const homepage = new HomePage(page);
    const cartPage = new CartPage(page);
  
    await navigate('https://demoblaze.com/index.html');

    // Adding product to cart
    const num1 = Math.floor(Math.random() * 9) + 1;
    await productPage.clickrandomProduct(num1);
    await productPage.addProductToCart();

    // Navigate to cart and verify the item is present
    await homepage.navigateToCart();
    const cartRows = page.locator('#tbodyid tr');
    await expect(cartRows).toHaveCount(1);
    await cartPage.clickplaceOrder();

    //validate the order form modal is visible
    const orderModal = cartPage.orderModal;
    await expect(orderModal).toBeVisible();
});