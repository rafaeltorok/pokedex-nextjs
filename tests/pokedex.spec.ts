import { test, expect } from "@playwright/test";
import assertStartersPokedex from "./test-utils/assertStartersPokedex";

test.describe("testing the Pokédex pages", () => {
  test("the Kanto Pokédex page should display the correct Pokémon", async ({
    page,
  }) => {
    await assertStartersPokedex(page, "/kanto", "kanto pokédex", [
      "bulbasaur",
      "charmander",
      "squirtle",
    ]);
  });

  test("the Johto Pokédex page should display the correct Pokémon", async ({
    page,
  }) => {
    await assertStartersPokedex(page, "/johto", "johto pokédex", [
      "chikorita",
      "cyndaquil",
      "totodile",
    ]);
  });

  test("the Hoenn Pokédex page should display the correct Pokémon", async ({
    page,
  }) => {
    await assertStartersPokedex(page, "/hoenn", "hoenn pokédex", [
      "treecko",
      "torchic",
      "mudkip",
    ]);
  });

  test("the Sinnoh Pokédex page should display the correct Pokémon", async ({
    page,
  }) => {
    await assertStartersPokedex(page, "/sinnoh", "sinnoh pokédex", [
      "turtwig",
      "chimchar",
      "piplup",
    ]);
  });

  test("the Unova Pokédex page should display the correct Pokémon", async ({
    page,
  }) => {
    await assertStartersPokedex(page, "/unova", "unova pokédex", [
      "snivy",
      "tepig",
      "oshawott",
    ]);
  });

  test("the Kalos Pokédex page should display the correct Pokémon", async ({
    page,
  }) => {
    await assertStartersPokedex(page, "/kalos", "kalos pokédex", [
      "chespin",
      "fennekin",
      "froakie",
    ]);
  });

  test("the Alola Pokédex page should display the correct Pokémon", async ({
    page,
  }) => {
    await assertStartersPokedex(page, "/alola", "alola pokédex", [
      "rowlet",
      "litten",
      "popplio",
    ]);
  });

  test("the Galar Pokédex page should display the correct Pokémon", async ({
    page,
  }) => {
    await assertStartersPokedex(page, "/galar", "galar pokédex", [
      "grookey",
      "scorbunny",
      "sobble",
    ]);
  });

  test("the Paldea Pokédex page should display the correct Pokémon", async ({
    page,
  }) => {
    await assertStartersPokedex(page, "/paldea", "paldea pokédex", [
      "sprigatito",
      "fuecoco",
      "quaxly",
    ]);
  });

  test("a Pokémon entry can be clicked on", async ({ page }) => {
    // Navigate to a Pokédex page
    await page.goto("/kanto");

    // Click on a Pokémon entry on the list
    await page
      .getByRole("link", { name: "Pokémon list entry", exact: true })
      .filter({ hasText: /bulbasaur/i })
      .click();

    // Confirm the correct Pokémon info is being displayed
    await expect(page.getByText(/\# 1/i)).toBeVisible();
    await expect(page.getByText("Bulbasaur", { exact: true })).toBeVisible();
    await expect(page.getByText(/grass/i)).toBeVisible();
    await expect(page.getByText(/poison/i)).toBeVisible();
  });
});
