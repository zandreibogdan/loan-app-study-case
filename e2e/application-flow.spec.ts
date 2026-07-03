import { test, expect } from '@playwright/test';

/**
 * End-to-end happy path:
 * start application -> complete steps -> submit -> see offers -> select ->
 * sign with (mock) BankID -> reach confirmation.
 *
 * The test uses the built-in "Fill in sample data" button to populate the form
 * quickly, then drives the flow the way a user would.
 */
test('user completes the full loan journey to confirmation', async ({ page }) => {
  await page.goto('/');

  // Landing -> start application.
  await page.getByRole('link', { name: 'Start your application' }).click();
  await expect(page.getByRole('heading', { name: 'Apply for a loan', level: 1 })).toBeVisible();

  // Prefill the whole draft with sample data.
  await page.getByRole('button', { name: 'Fill in sample data' }).click();

  // Advance through the four input steps to the review step.
  for (let i = 0; i < 4; i++) {
    await page.getByRole('button', { name: 'Continue' }).click();
  }

  // Submit from the review step.
  await page.getByRole('button', { name: 'Submit application' }).click();

  // Dashboard shows processing then offers become ready.
  await expect(page.getByRole('heading', { name: 'My pages', level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Compare offers' }).click({ timeout: 15_000 });

  // Offer comparison -> select the first offer.
  await expect(page.getByRole('heading', { name: 'Compare offers', level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Select this offer' }).first().click();

  // BankID signing -> run the success scenario.
  await expect(page.getByRole('heading', { name: 'Sign with BankID', level: 1 })).toBeVisible();
  await page.getByRole('button', { name: 'Start (success)' }).click();

  // Confirmation.
  await expect(
    page.getByRole('heading', { name: 'Thank you! Your application is complete', level: 1 }),
  ).toBeVisible({ timeout: 15_000 });
});
