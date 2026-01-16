import { test as base, expect } from '@playwright/test'; 

export const test = base.extend({
  randomEmail: async ({}, use) => {
    const email = `test_${Math.random().toString(36).substring(2, 10)}@demo.com`;
    await use(email);
  },

  randomString: async ({}, use) => {
    const str = Math.random().toString(36).substring(2, 12);
    await use(str);
  },

  navigate: async ({ page }, use) => {
    await use(async (url) => {
      await page.goto(url, { timeout: 45000 });
    });
  },
});

export { expect };