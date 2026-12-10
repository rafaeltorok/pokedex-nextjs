import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

export default async function assertStartersPokedex(
  page: Page,
  url: string,
  title: string,
  starters: string[],
) {
  // Navigate to a Pokédex page
  await page.goto(url);

  // Confirm it is the correct one
  await expect(page).toHaveURL(url);
  await expect(
    page.getByRole("heading", { name: new RegExp(title, "i") }),
  ).toBeVisible();

  // Assert the current Pokémon generation starters are being displayed
  for (const starter of starters) {
    await expect(page.getByText(new RegExp(starter, "i"))).toBeVisible();
  }
}
