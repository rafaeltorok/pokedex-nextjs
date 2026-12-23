import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import { navigateToPokémonPage } from "../test-utils/navigateToPokemonPage";

// Helper functions
async function assertEvolutionRow(
  page: Page,
  type: string,
  name: string,
  description: string,
) {
  // Get all of the evolution rows
  const allRows = page.locator("div[aria-label='Evolution row']");

  // Filter the desired evolution row from the rest
  const evolutionRow = allRows.filter({ hasText: new RegExp(name, "i") });

  // Confirm if all sections for the evolution are correct
  await expect(
    evolutionRow.locator("p[aria-label='Evolution type']"),
  ).toHaveText(new RegExp(type, "i"));

  await expect(
    evolutionRow.locator("p[aria-label='Evolution name']"),
  ).toHaveText(new RegExp(name, "i"));

  await expect(
    evolutionRow.locator("p[aria-label='Evolution description']"),
  ).toHaveText(new RegExp(description, "i"));
}

// Tests
test.describe("the Pokémon evolution chain", () => {
  test("a Pokémon that does not evolve should display a proper message", async ({
    page,
  }) => {
    // Navigate to a Pokémon that does not evolve
    await navigateToPokémonPage(page, "kanto", "151", "mew");

    // Assert the message is present within the evolution section
    await expect(
      page.locator("div[aria-label='Evolution row']").nth(0),
    ).toHaveText(/does not evolve/i);
  });

  test("a Pokémon with no evolution information should display a proper message", async ({
    page,
  }) => {
    // Navigate to a Pokémon that does not have an evolution chain available
    await navigateToPokémonPage(
      page,
      "paldea",
      "925",
      "maushold-family-of-four",
    );

    // Assert the message is present within the evolution section
    await expect(
      page
        .locator("div[aria-label='Evolution row']")
        .filter({ hasText: /no information available/i }),
    ).toBeVisible();
  });

  test("the first form of an evolution chain should display only the next evolution", async ({
    page,
  }) => {
    // Navigate to a Pokémon info page
    await navigateToPokémonPage(page, "kanto", "1", "bulbasaur");

    // Assert it only contains the "To" row for the next evolution form
    const evolutionRows = page.locator("div[aria-label='Evolution row']");
    await expect(evolutionRows).toHaveCount(1);

    // Confirm each section of the evolution details is correct
    await assertEvolutionRow(page, "to", "ivysaur", "lv. 16");
  });

  test("the middle form of an evolution chain should display both the previous and next evolutions", async ({
    page,
  }) => {
    // Navigate to a Pokémon info page
    await navigateToPokémonPage(page, "kanto", "2", "ivysaur");

    // Assert it contains both the "From" and "To" rows
    const evolutionRows = page.locator("div[aria-label='Evolution row']");
    await expect(evolutionRows).toHaveCount(2);

    // Confirm if all sections from the previous evolution are correct
    await assertEvolutionRow(page, "from", "bulbasaur", "lv. 16");

    // Confirm if all sections from the next evolution are correct
    await assertEvolutionRow(page, "to", "venusaur", "lv. 32");
  });

  test("the final form of an evolution chain should display only the previous evolution", async ({
    page,
  }) => {
    // Navigate to a Pokémon info page
    await navigateToPokémonPage(page, "kanto", "3", "venusaur");

    // Assert it contains only the "From" row
    const evolutionRows = page.locator("div[aria-label='Evolution row']");
    await expect(evolutionRows).toHaveCount(1);

    // Confirm if all sections from the previous evolution are correct
    await assertEvolutionRow(page, "from", "ivysaur", "lv. 32");
  });

  test("multiple evolutions should all be displayed within the evolution section", async ({
    page,
  }) => {
    // Navigate to a Pokémon info page
    await navigateToPokémonPage(page, "kanto", "133", "eevee");

    // Get all of the Pokémon evolutions
    const evolutionRows = page.locator("div[aria-label='Evolution row']");

    // Confirm all of the evolutions are after the current Pokémon form
    const rowsCount = await evolutionRows.count();

    for (let i = 0; i < rowsCount; i++) {
      const evolutionType = evolutionRows
        .nth(i)
        .locator("p[aria-label='Evolution type']");
      await expect(evolutionType).toHaveText(/to/i);
    }

    // Assert each individual evolution is being listed correctly
    await expect(
      evolutionRows
        .locator("p[aria-label='Evolution name']")
        .filter({ hasText: /vaporeon/i }),
    ).toBeVisible();
    await expect(
      evolutionRows
        .locator("p[aria-label='Evolution name']")
        .filter({ hasText: /jolteon/i }),
    ).toBeVisible();
    await expect(
      evolutionRows
        .locator("p[aria-label='Evolution name']")
        .filter({ hasText: /flareon/i }),
    ).toBeVisible();
    await expect(
      evolutionRows
        .locator("p[aria-label='Evolution name']")
        .filter({ hasText: /espeon/i }),
    ).toBeVisible();
    await expect(
      evolutionRows
        .locator("p[aria-label='Evolution name']")
        .filter({ hasText: /umbreon/i }),
    ).toBeVisible();
    await expect(
      evolutionRows
        .locator("p[aria-label='Evolution name']")
        .filter({ hasText: /leafeon/i }),
    ).toBeVisible();
    await expect(
      evolutionRows
        .locator("p[aria-label='Evolution name']")
        .filter({ hasText: /glaceon/i }),
    ).toBeVisible();
    await expect(
      evolutionRows
        .locator("p[aria-label='Evolution name']")
        .filter({ hasText: /sylveon/i }),
    ).toBeVisible();
  });

  test("Moon stone evolutions should be properly displayed", async ({
    page,
  }) => {
    // Navigate to a Pokémon page
    await navigateToPokémonPage(page, "kanto", "33", "nidorino");

    // Confirm if all sections for the Moon stone evolution are correct
    await assertEvolutionRow(page, "to", "nidoking", "moon-stone");
  });

  test("Fire stone evolutions should be properly displayed", async ({
    page,
  }) => {
    // Navigate to a Pokémon page
    await navigateToPokémonPage(page, "kanto", "58", "growlithe");

    // Confirm if all sections for the Fire stone evolution are correct
    await assertEvolutionRow(page, "to", "arcanine", "fire-stone");
  });

  test("Water stone evolutions should be properly displayed", async ({
    page,
  }) => {
    // Navigate to a Pokémon page
    await navigateToPokémonPage(page, "kanto", "120", "staryu");

    // Confirm if all sections for the Water stone evolution are correct
    await assertEvolutionRow(page, "to", "starmie", "water-stone");
  });

  test("Leaf stone evolutions should be properly displayed", async ({
    page,
  }) => {
    // Navigate to a Pokémon page
    await navigateToPokémonPage(page, "kanto", "44", "gloom");

    // Confirm if all sections for the Leaf stone evolution are correct
    await assertEvolutionRow(page, "to", "vileplume", "leaf-stone");
  });

  test("trade evolutions should be properly displayed", async ({ page }) => {
    // Navigate to a Pokémon info page
    await navigateToPokémonPage(page, "kanto", "64", "kadabra");

    // Confirm if all sections for the trade evolution are correct
    await assertEvolutionRow(page, "to", "alakazam", "trade");
  });
});
