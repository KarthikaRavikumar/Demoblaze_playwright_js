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

  getrandomMonth: async ({}, use) => {
    const num = (Math.floor(Math.random() * 12) + 1).toString();
    await use(num);
  },
  getRandomYear: async ({}, use) =>  {
  const minYear = 1900;
  const maxYear = 2026;
  return Math.floor(Math.random() * (maxYear - minYear + 1)) + minYear;
 },

 randomNumber: async ({}, use) => {
    const number = Math.floor(100000 + Math.random() * 900000).toString();
    await use(number);
  }
});

export { expect };