import { test, expect } from '../fixtures/fixtures.js';
import {SignUpPage} from '../pages/SignUpPage.js';

test('AUTH_01', async ({ page, randomEmail, randomString, navigate }) => {

  const signUpPage = new SignUpPage(page);

  await navigate("https://demoblaze.com/");

  page.once('dialog', async dialog => {
    expect(dialog.message()).toContain('Sign up successful');
    await dialog.accept();
    });
  await signUpPage.signup(randomEmail, randomString);
});
  test('AUTH_02', async ({ page}) => {
  const sighnupPage = new SignUpPage(page)

  await page.goto("https://demoblaze.com/");

  await sighnupPage.signup('pavanol','test@123');

  page.once('dialog', async dialog => {
  expect(dialog.message()).toContain('This user already exist.');
  await dialog.accept(); // MUST be fast  
});
    
});