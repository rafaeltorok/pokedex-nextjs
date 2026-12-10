import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

export default async function searchForTerm(page: Page, term: string) {
  // Select the search bar element
  const searchbox = page.getByRole("searchbox", {
    name: "Search bar",
    exact: true,
  });
  await expect(searchbox).toBeVisible();

  // Type on the search bar
  await searchbox.fill(term);

  // Assert the correct input term is present within the search bar
  await expect(searchbox).toHaveValue(term);
}
