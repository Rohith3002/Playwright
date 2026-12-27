//To check all checkboxes
import { test, expect } from "@playwright/test";
test("Handling radio button and checkboxes", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  const checkboxes = page.locator("input[type='checkbox']");
  const count = await checkboxes.count();
  console.log(count);
  for (let i = 0; i < count; i++) {
    await checkboxes.nth(i).check();
  }
  for (let i = 0; i < count; i++) {
    await expect(checkboxes.nth(i)).toBeChecked();
  }
  for (let i = 0; i < count; i++) {
    await checkboxes.nth(i).uncheck();
  }
  for (let i = 0; i < count; i++) {
    await expect(checkboxes.nth(i)).not.toBeChecked();
  }
  await page.waitForTimeout(5000);
});
