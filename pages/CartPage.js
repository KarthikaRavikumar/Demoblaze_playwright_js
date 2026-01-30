export class CartPage {
  constructor(page) {
    this.page = page;
    this.placeorderbtn = page.locator('.btn.btn-success');
    this.firstelement = page.locator('//*[@id="tbodyid"]/tr[1]/td[4]/a');
  // Order modal locator (used after clicking Place Order)
  this.orderModal = page.locator('#orderModal');
  }
  //Click on Place Order button
  async clickplaceOrder() {
    await this.placeorderbtn.waitFor({ state: 'visible' }); 
    await this.placeorderbtn.click();
  }
    // Delete a random item from the cart table (#tbodyid > tr)
  async deletetheRandomCartItem() {
    const rows = this.page.locator('#tbodyid > tr');
    const count = await rows.count();
    if (count === 0) return; // nothing to delete
    // Use deterministic delete (first row) to avoid flakiness in tests.
    const idx = 0;
    // delete button is in the 4th td as an <a>
    const rowLocator = rows.nth(idx);
    const deleteBtn = rowLocator.locator('td:nth-child(4) a');

    // Accept any confirmation/dialog that might block the click
    this.page.once('dialog', async dialog => {
      try { await dialog.accept(); } catch (e) { /* ignore */ }
    });

    // Click and wait for the cart row count to decrease by 1 (polling)
    await deleteBtn.click();

    const expected = Math.max(0, count - 1);
    const timeout = 10000;
    const interval = 250;
    const maxTries = Math.ceil(timeout / interval);
    for (let i = 0; i < maxTries; i++) {
      const newCount = await rows.count();
      if (newCount === expected) return;
      await this.page.waitForTimeout(interval);
    }
    // If we get here, the row didn't disappear in time
    throw new Error('Timed out waiting for cart row to be removed');
  }
}