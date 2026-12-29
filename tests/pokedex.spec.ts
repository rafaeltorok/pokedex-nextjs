import { test, expect } from "@playwright/test";
import assertStartersPokedex from "./test-utils/assertStartersPokedex";

test.describe("testing the Pokédex pages", () => {
  test.describe("Pokédex pages rendering", () => {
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
  });

  test.describe("Pokédex page functionality", () => {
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

  test.describe("the Pokémon counter", () => {
    test.beforeEach(async ({ page }) => {
      // Navigate to a Pokédex page
      await page.goto("/kanto");
    });

    test("the counter should display the total amount of Pokémon by default", async ({
      page,
    }) => {
      await expect(page.getByText(/total pokémon: 151/i)).toBeVisible();
    });

    test("it should display the amount of search results when there is a search term present", async ({
      page,
    }) => {
      // Insert the search term within the URL params
      await page.goto("/kanto?query=saur");

      // Wait for the page to finish loading
      await expect(
        page.getByRole("heading", { name: /kanto pokédex/i }),
      ).toBeVisible();

      // Confirm the amount of entries being displayed is correct
      const pokemonEntries = await page
        .getByRole("link", { name: "Pokémon list entry", exact: true })
        .count();

      // Assert the correct amount of search results is being displayed
      await expect(
        page.getByText(new RegExp(`search results: ${pokemonEntries}`, "i")),
      ).toBeVisible();
    });

    test("when no search results were found, the counter should not be visible", async ({
      page,
    }) => {
      // Insert the search term within the URL params
      await page.goto("/kanto?query=missingno");

      // Wait for the page to finish loading
      await expect(
        page.getByRole("heading", { name: /kanto pokédex/i }),
      ).toBeVisible();

      // Confirm there is a proper message being displayed within the page
      await expect(
        page.getByRole("heading", { name: /no pokémon found/i }),
      ).toBeVisible();

      // Assert the counter is not being displayed
      await expect(page.getByText(/search results:/i)).not.toBeVisible();
    });
  });

  test.describe("the search query params", () => {
    test("the search query param should be preserved when selecting a Pokémon entry", async ({
      page,
    }) => {
      // Insert the search term within the URL params
      await page.goto("/kanto?query=saur");

      // Wait for the page to finish loading
      await expect(
        page.getByRole("heading", { name: /kanto pokédex/i }),
      ).toBeVisible();

      // Click on a search result
      await page
        .getByRole("link")
        .filter({ hasText: /bulbasaur/i })
        .click();

      // Assert the correct query param is present
      await expect(page).toHaveURL((url) => {
        const params = url.searchParams;
        return params.has("query") && params.get("query") === "saur";
      });
    });

    test("the Return button should preserve the search query param", async ({
      page,
    }) => {
      // Insert the search term within the URL params
      await page.goto("/kanto?query=saur");

      // Wait for the page to finish loading
      await expect(
        page.getByRole("heading", { name: /kanto pokédex/i }),
      ).toBeVisible();

      // Click on a search result
      await page
        .getByRole("link")
        .filter({ hasText: /bulbasaur/i })
        .click();

      // Wait for the Return button to be rendered
      await expect(page.getByRole("link", { name: /return/i })).toBeVisible();

      // Click on the button
      await page.getByRole("link", { name: /return/i }).click();

      // Assert the query param is still present
      await expect(page).toHaveURL((url) => {
        const params = url.searchParams;
        return params.has("query") && params.get("query") === "saur";
      });
    });
  });
});
