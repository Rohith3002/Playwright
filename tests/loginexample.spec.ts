import { test, expect } from "playwright/test";
test("Login into application", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/login");
  await page.getByRole("textbox", { name: "Username" }).fill("practice");
  await expect
    .soft(page.getByRole("textbox", { name: "Username" }))
    .toHaveValue("practice");
  await page.getByLabel("Password").fill("SuperSecretPassword!");
  await expect
    .soft(page.getByLabel("Password"))
    .toHaveValue("SuperSecretPassword!");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.locator("h1")).toContainText("Secure Area");
  await expect(page.getByText("View Profile", { exact: true })).toBeVisible();
  await expect(page.getByText("Logout", { exact: true })).toBeVisible();
});
