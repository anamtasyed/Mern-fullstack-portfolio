import { test, expect } from '@playwright/test';

test('home page loads with nav links', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'About', exact: true })).toBeVisible();
});

test('about page loads', async ({ page }) => {
  await page.goto('/about');
  await expect(page.locator('body')).toContainText('About');
});

test('contact form has all fields', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.locator('input[name="name"]')).toBeVisible();
  await expect(page.locator('input[name="email"]')).toBeVisible();
  await expect(page.locator('textarea[name="message"]')).toBeVisible();
});