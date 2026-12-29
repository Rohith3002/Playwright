// Multiple tabs or window - "popup" event appears on the page

// 1. Launch the url - https://demo.automationtesting.in/Windows.html
// 2. Click on the click button
// 3. Move to the child/other window/tab
// 4. Click on Downloads link and validate if the element contains this - "WebDriver Language Bindings"
// 5. Move back to the original page and click on "Home" link
// 6. Validate if the input field is displaying or not

// Step by step process to handle multiple tabs/window using PW

// 1. Launch the url
// 2. wait for "popup" event to appear on the page without using await
// const page1 = page.waitForEvent("popup")
// 3. Identify and click on the element which is responsible for generation of
// "popup" event on the page
// 4. We can store the final result of "popup" event in a variable
// Ex: const newPage = await page1
// 5. Perform any action on the new tab/window, we must use "newPage" object
// 6. Come back to the main/original page and perform any action - we can use "page" fixture

import { test, expect } from "@playwright/test";

test("Handling child windows", async ({ page }) => {
  await page.goto("https://demo.automationtesting.in/Windows.html");
  // 2. wait for "popup" event to appear on the page without using await

  const page1 = page.waitForEvent("popup");
  // 3. Identify and click on the element which is responsible for generation of
  // "popup" event on the page
  // console.log(page1);

  await page.locator("#Tabbed button").click();

  // 4. We can store the final result of "popup" event in a variable

  const newPage = await page1;
  // console.log(newPage);

  // 5. Perform any action on the new tab/window, we must use "newPage" object

  await newPage.getByText("Downloads", { exact: true }).click();

  await expect(newPage.locator("h2#bindings")).toContainText(
    "WebDriver Language Bindings",
  );

  // 6. Come back to the main/original page and perform any action - we can use "page" fixture

  await page.bringToFront();

  await page.getByText("Home", { exact: true }).click();

  await expect(page.getByPlaceholder("Email id for Sign Up")).toBeVisible();
});

test("Handling multiple windows", async ({ page }) => {
  await page.goto("https://demo.automationtesting.in/Windows.html");
  // 2. wait for "popup" event to appear on the page without using await

  const page1 = page.waitForEvent("popup");
  // 3. Identify and click on the element which is responsible for generation of
  // "popup" event on the page
  // console.log(page1);

  await page.locator("#Tabbed button").click();

  // 4. We can store the final result of "popup" event in a variable

  const newPage = await page1;
  // console.log(newPage);

  // 5. Perform any action on the new tab/window, we must use "newPage" object

  await newPage.getByText("Downloads", { exact: true }).click();

  await expect(newPage.locator("h2#bindings")).toContainText(
    "WebDriver Language Bindings",
  );

  // 6. Come back to the main/original page and perform any action - we can use "page" fixture

  const page2 = page.waitForEvent("popup");

  await page.locator("#Tabbed button").click();

  const newPage2 = await page2;

  await newPage2.getByText("Downloads", { exact: true }).click();

  await expect(newPage2.locator("h2#bindings")).toContainText(
    "WebDriver Language Bindings",
  );

  await page.bringToFront();

  await page.getByText("Home", { exact: true }).click();

  await expect(page.getByPlaceholder("Email id for Sign Up")).toBeVisible();
});

test("Handling child windows1", async ({ page }) => {
  await page.goto("https://demo.automationtesting.in/Windows.html");
  // 2. wait for "popup" event to appear on the page without using await

  const [newPage] = await Promise.all([
    page.waitForEvent("popup"),
    page.locator("#Tabbed button").click(),
  ]);

  await newPage.getByText("Downloads", { exact: true }).click();

  await expect(newPage.locator("h2#bindings")).toContainText(
    "WebDriver Language Bindings",
  );

  // 6. Come back to the main/original page and perform any action - we can use "page" fixture

  await page.bringToFront();

  await page.getByText("Home", { exact: true }).click();

  await expect(page.getByPlaceholder("Email id for Sign Up")).toBeVisible();
});
