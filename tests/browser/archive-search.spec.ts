import { test, expect } from "@playwright/test";

test("archive search matches metadata and abstracts and clear restores the archive", async ({ page }) => {
  await page.goto("/archive");
  const search = page.getByRole("searchbox", { name: "Search talks" });
  const talks = page.locator(".archive-talk");
  const originalTitles = await page.locator(".archive-talk-title").allTextContents();
  expect(originalTitles.length).toBeGreaterThan(30);
  for (const term of ["BILLIONAIRE", "Valerie A. Olson", "17 February 2026", "Spring 2026", "Season XI"]) {
    await search.fill(term);
    await expect(talks).toHaveCount(term === "Spring 2026" || term === "Season XI" ? 4 : 1);
    await expect(page.locator(".archive-talk-title").filter({ hasText: "How to Think Like a Space Billionaire" })).toBeVisible();
  }
  // This phrase occurs in the abstract, rather than the talk title or author.
  await search.fill("Stéphane Mallarmé");
  await expect(talks).toHaveCount(1);
  await expect(page.locator(".archive-talk-title")).toContainText("Prelude to the Space Age");
  await search.fill("no-such-talk-xyz");
  await expect(talks).toHaveCount(0);
  await expect(page.getByText("No talks match your search.", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(search).toHaveValue("");
  await expect(talks).toHaveCount(originalTitles.length);
  expect(await page.locator(".archive-talk-title").allTextContents()).toEqual(originalTitles);
  await expect(page.getByRole("navigation", { name: "Archive years" })).toBeVisible();
});
