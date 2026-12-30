import { test, expect } from "@playwright/test";
import searchForTerm from "./test-utils/searchForTerm";
import allPokemonTypes from "@/constants/allPokemonTypes";
import capitalize from "@/utils/capitalize";

test.describe("testing the Pokémon type selector", () => {
  test.describe("component rendering", () => {
    test("the selector should be visible within all of the Pokédex pages", async ({
      page,
    }) => {
      const pokedexPages = [
        "kanto",
        "johto",
        "hoenn",
        "sinnoh",
        "unova",
        "kalos",
        "alola",
        "galar",
        "paldea",
      ];

      for (const pokedexPage of pokedexPages) {
        // Navigate to the Pokédex page
        await page.goto(`${pokedexPage}`);

        // Wait for the page to finish loading
        await expect(
          page.getByRole("heading", {
            name: new RegExp(`${pokedexPage} pokédex`, "i"),
          }),
        ).toBeVisible();

        // Assert it is present within the page
        await expect(
          page.getByRole("combobox", { name: /filter by type/i }),
        ).toBeVisible();
      }
    });

    test("the correct types should be displayed within the options", async ({
      page,
    }) => {
      // Navigate to a Pokédex page
      await page.goto("/kanto");

      // Wait for the selector to be rendered
      await expect(
        page.getByRole("combobox", { name: /filter by type/i }),
      ).toBeVisible();

      // Get all of the available options
      const optionsLocator = page
        .getByRole("combobox", { name: /filter by type/i })
        .locator("option");
      const optionsValues = await optionsLocator.allTextContents();

      // Assert only the correct type names are present
      for (let i = 0; i < allPokemonTypes.length; i++) {
        expect(optionsValues[i + 1]).toBe(capitalize(allPokemonTypes[i]));
      }
    });
  });

  test.describe("component functionality", () => {
    test.beforeEach(async ({ page }) => {
      // Navigate to a Pokédex page
      await page.goto("/kanto");
    });

    test("the list should be filtered based on a selected type", async ({
      page,
    }) => {
      // Select a Pokémon type
      await page
        .getByRole("combobox", { name: /filter by type/i })
        .selectOption("dragon");

      // Wait for the list to finish filtering
      await page.waitForURL(/type=dragon/);

      // Get all Pokémon entries being displayed
      const results = page.getByRole("link", {
        name: "Pokémon list entry",
        exact: true,
      });

      // Confirm the correct amount of entries is being displayed
      const resultsCount = await results.count();
      expect(resultsCount).toEqual(3);

      // Assert the results have been filtered
      await expect(results.nth(0)).toHaveText(/dratini/i);
      await expect(results.nth(1)).toHaveText(/dragonair/i);
      await expect(results.nth(2)).toHaveText(/dragonite/i);
    });

    test("the list can be filtered based on a selected type and a search term simultaneously", async ({
      page,
    }) => {
      // Select a Pokémon type
      await page
        .getByRole("combobox", { name: /filter by type/i })
        .selectOption("fire");

      // Wait for the list to finish filtering
      await page.waitForURL(/type=fire/);

      // Enter a search term
      await searchForTerm(page, "cha");

      // Wait for the list to finish filtering
      await page.waitForURL(/query=cha/);

      // Get all Pokémon entries being displayed
      const results = page.getByRole("link", {
        name: "Pokémon list entry",
        exact: true,
      });

      // Confirm the correct amount of entries is being displayed
      const resultsCount = await results.count();
      expect(resultsCount).toEqual(3);

      // Assert the results have been filtered
      await expect(results.nth(0)).toHaveText(/charmander/i);
      await expect(results.nth(1)).toHaveText(/charmeleon/i);
      await expect(results.nth(2)).toHaveText(/charizard/i);
    });
  });

  test.describe("the url params", () => {
    test.beforeEach(async ({ page }) => {
      // Navigate to a Pokédex page
      await page.goto("/kanto");
    });

    test("the type should be inserted into the URL params", async ({
      page,
    }) => {
      // Select a Pokémon type
      await page
        .getByRole("combobox", { name: /filter by type/i })
        .selectOption("fire");

      // Assert the correct type param is present
      await expect(page).toHaveURL((url) => {
        const params = url.searchParams;
        return params.has("type") && params.get("type") === "fire";
      });
    });

    test("the type param should be preserved when clicking on a Pokédex entry", async ({
      page,
    }) => {
      // Select a Pokémon type
      await page
        .getByRole("combobox", { name: /filter by type/i })
        .selectOption("grass");

      // Wait for the list to finish filtering
      await page.waitForURL(/type=grass/);

      // Select a Pokédex entry
      await page
        .getByRole("link", { name: "Pokémon list entry", exact: true })
        .filter({ hasText: /bulbasaur/i })
        .click();

      // Confirm it has navigated to the Pokémon info page
      await expect(page.getByText(/\# 1/i)).toBeVisible();
      await expect(page.getByText("Bulbasaur", { exact: true })).toBeVisible();
      await expect(page.getByText(/grass/i)).toBeVisible();
      await expect(page.getByText(/poison/i)).toBeVisible();

      // Assert the type param has been preserved
      await expect(page).toHaveURL((url) => {
        const params = url.searchParams;
        return params.has("type") && params.get("type") === "grass";
      });
    });

    test("the type param should be preserved when clicking on the Return button", async ({
      page,
    }) => {
      // Navigate to a Pokémon info page
      await page.goto("/kanto/bulbasaur?type=grass");

      // Confirm it is the correct Pokémon info page
      await expect(page.getByText(/\# 1/i)).toBeVisible();
      await expect(page.getByText("Bulbasaur", { exact: true })).toBeVisible();
      await expect(page.getByText(/grass/i)).toBeVisible();
      await expect(page.getByText(/poison/i)).toBeVisible();

      // Click on the Return button
      await page.getByRole("link", { name: /return/i }).click();

      // Wait for the page to finish loading
      await expect(
        page.getByRole("heading", { name: /kanto pokédex/i }),
      ).toBeVisible();

      // Assert the type param has been preserved
      await expect(page).toHaveURL((url) => {
        const params = url.searchParams;
        return params.has("type") && params.get("type") === "grass";
      });
    });

    test("entering a valid type name on the URL params, should automatically set it on the selector", async ({
      page,
    }) => {
      // Navigate to a Pokédex
      await page.goto("/kanto?type=normal");

      // Wait for the page to finish loading
      await expect(
        page.getByRole("heading", { name: /kanto pokédex/i }),
      ).toBeVisible();

      // Assert the type has been automatically selected
      await expect(
        page.getByRole("combobox", { name: /filter by type/i }),
      ).toHaveValue("normal");
    });

    test("entering an invalid type name on the URL params, should not select any type option", async ({
      page,
    }) => {
      // Navigate to a Pokédex
      await page.goto("/kanto?type=type");

      // Wait for the page to finish loading
      await expect(
        page.getByRole("heading", { name: /kanto pokédex/i }),
      ).toBeVisible();

      // Assert the type has been automatically selected
      await expect(
        page.getByRole("combobox", { name: /filter by type/i }),
      ).toHaveValue("none");
    });
  });
});
