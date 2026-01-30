export async function addProductToCart(page, productPage) {
  // Ensure the product's Add to cart button is visible
  try {
    await productPage.addToCartBtn.waitFor({ state: 'visible', timeout: 3000 });
  } catch (e) {
    // ignore if not present yet
  }

  // Wait for dialog in parallel with clicking the add button
  await Promise.all([
    page.waitForEvent('dialog', { timeout: 3000 }).then(async dialog => {
      try { await dialog.accept(); } catch (e) { /* ignore */ }
    }).catch(() => null),
    // Use productPage API if available
    (async () => {
      if (typeof productPage.clickAddToCart === 'function') {
        await productPage.clickAddToCart();
      } else if (typeof productPage.clickaddtocart === 'function') {
        await productPage.clickaddtocart();
      } else if (typeof productPage.addToCart === 'function') {
        await productPage.addToCart();
      } else {
        // fallback: click a common selector
        await page.locator('a:has-text("Add to cart")').click().catch(() => null);
      }
    })(),
  ]);

  // Allow small time for the cart to update
  await page.waitForTimeout(500);
}
