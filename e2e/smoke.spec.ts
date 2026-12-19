import { expect, test } from "@playwright/test"

test("homepage explains the company", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Moving Business")
  await expect(page.getByRole("link", { name: "Discuss a Partnership" })).toBeVisible()
})

test("primary routes render", async ({ page }) => {
  for (const path of ["/about", "/capabilities", "/products", "/global-trade", "/contact", "/request-a-quote", "/supplier-partnership", "/privacy-policy"]) {
    const response = await page.goto(path)
    expect(response?.ok()).toBeTruthy()
  }
})

test("contact form rejects an empty submission", async ({ page }) => {
  await page.goto("/contact")
  await page.getByRole("button", { name: "Send enquiry" }).click()
  await expect(page.getByText("Enter your name.")).toBeVisible()
})

test("admin is not public", async ({ page }) => {
  await page.goto("/admin")
  await expect(page).toHaveURL(/admin\/login/)
  await expect(page.getByRole("heading", { name: "Admin sign in" })).toBeVisible()
})
