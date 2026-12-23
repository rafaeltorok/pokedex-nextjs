import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";
import getPercentage from "@/utils/getPercentage";

// Helper functions
async function selectPokemonForComparison(
  page: Page,
  first: string,
  second: string,
) {
  // Select the first Pokémon
  await page.getByRole("combobox", { name: /first pokémon/i }).fill(first);
  await page.getByRole("option", { name: first, exact: true }).click();

  // Select the second Pokémon
  await page.getByRole("combobox", { name: /second pokémon/i }).fill(second);
  await page.getByRole("option", { name: second, exact: true }).click();

  // Confirm the selected Pokémon
  await page.getByRole("button", { name: /confirm/i }).click();

  // Wait for the loading message to disappear
  await expect(
    page.getByText(/loading comparison, please wait/i),
  ).not.toBeVisible();
}

test.describe("the Compare Pokémon stats page", () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the comparison page
    await page.goto("/compare");

    // Wait for the page to finish loading first
    await expect(page.getByText(/first pokémon/i)).toBeVisible();
    await expect(page.getByText(/second pokémon/i)).toBeVisible();
  });

  test.describe("basic page rendering", () => {
    test("the comparison selector section should be properly displayed", async ({
      page,
    }) => {
      // Assert both input fields are visible
      await expect(
        page.getByRole("combobox", { name: /first pokémon/i }),
      ).toBeVisible();
      await expect(
        page.getByRole("combobox", { name: /first pokémon/i }),
      ).toBeVisible();

      // Assert the selection control buttons are visible
      await expect(
        page.locator("button", { hasText: /confirm/i }),
      ).toBeVisible();
      await expect(page.locator("button", { hasText: /swap/i })).toBeVisible();
    });

    test("the comparison table should be displayed", async ({ page }) => {
      // Assert the main headers are visible
      await expect(
        page.locator("div[aria-label='Comparison table']"),
      ).toContainText(/stats/i);

      await expect(
        page.locator("div[aria-label='Comparison table']"),
      ).toContainText(/difference/i);

      // Assert each stat row is visible within the table
      await expect(
        page
          .locator("div[aria-label='Comparison table']")
          .filter({ hasText: /hp/i }),
      ).toBeVisible();
      await expect(
        page
          .locator("div[aria-label='Comparison table']")
          .filter({ hasText: /attack/i }),
      ).toBeVisible();
      await expect(
        page
          .locator("div[aria-label='Comparison table']")
          .filter({ hasText: /defense/i }),
      ).toBeVisible();
      await expect(
        page
          .locator("div[aria-label='Comparison table']")
          .filter({ hasText: /sp\. attack/i }),
      ).toBeVisible();
      await expect(
        page
          .locator("div[aria-label='Comparison table']")
          .filter({ hasText: /sp\. defense/i }),
      ).toBeVisible();
      await expect(
        page
          .locator("div[aria-label='Comparison table']")
          .filter({ hasText: /speed/i }),
      ).toBeVisible();
      await expect(
        page
          .locator("div[aria-label='Comparison table']")
          .filter({ hasText: /total/i }),
      ).toBeVisible();
    });
  });

  test.describe("the comparison selector", () => {
    test("any two Pokémon can be selected", async ({ page }) => {
      // Select two Pokémon for the comparison
      await selectPokemonForComparison(page, "Venusaur", "Charizard");

      // Wait for the loading message to disappear
      await expect(
        page.getByText(/loading comparison, please wait/i),
      ).not.toBeVisible();

      // Assert each Pokémon option has been added to the URL params
      await expect(page).toHaveURL((url) => {
        const params = url.searchParams;
        return (
          url.pathname === "/compare" &&
          params.get("first") === "venusaur" &&
          params.get("second") === "charizard"
        );
      });
    });

    test("only a single Pokémon can be selected", async ({ page }) => {
      // Select only the first Pokémon
      await page
        .getByRole("combobox", { name: /first pokémon/i })
        .fill("pikachu");
      await page.getByRole("option", { name: /pikachu/i }).click();

      // Confirm the selected Pokémon
      await page.getByRole("button", { name: /confirm/i }).click();

      // Wait for the loading message to disappear
      await expect(
        page.getByText(/loading comparison, please wait/i),
      ).not.toBeVisible();

      // Assert only one Pokémon option has been added to the URL params
      await expect(page).toHaveURL((url) => {
        const params = url.searchParams;
        return (
          url.pathname === "/compare" &&
          params.get("first") === "pikachu" &&
          !params.get("second")
        );
      });
    });

    test("another Pokémon can be selected after selecting a previous one", async ({
      page,
    }) => {
      // Select two Pokémon for the comparison
      await selectPokemonForComparison(page, "Venusaur", "Charizard");

      // Assert both Pokémon have been correctly selected
      await expect(page).toHaveURL((url) => {
        const params = url.searchParams;
        return (
          url.pathname === "/compare" &&
          params.get("first") === "venusaur" &&
          params.get("second") === "charizard"
        );
      });

      // Select another Pokémon for the comparison
      await page
        .getByRole("combobox", { name: /second pokémon/i })
        .fill("pikachu");
      await page.getByRole("option", { name: /pikachu/i }).click();

      // Confirm the selected Pokémon
      await page.getByRole("button", { name: /confirm/i }).click();

      // Wait for the loading message to disappear
      await expect(
        page.getByText(/loading comparison, please wait/i),
      ).not.toBeVisible();

      // Assert the new Pokémon selected has been correctly added into the URL params
      await expect(page).toHaveURL((url) => {
        const params = url.searchParams;
        return (
          url.pathname === "/compare" &&
          params.get("first") === "venusaur" &&
          params.get("second") === "pikachu"
        );
      });
    });

    test("the filtering by search term should work properly", async ({
      page,
    }) => {
      // Enter a search term
      await page.getByRole("combobox", { name: /first pokémon/i }).fill("saur");

      // Assert only the related Pokémon are being displayed
      const options = page.getByRole("option");
      const totalOptions = await options.count();

      for (let i = 0; i < totalOptions; i++) {
        await expect(options.nth(i)).toContainText(/saur/i);
      }
    });

    test("an amount of results above the limit should display a proper message", async ({
      page,
    }) => {
      // Enter a very vague search term
      await page.getByRole("combobox", { name: /first pokémon/i }).fill("a");

      // Assert a proper message is being displayed
      await expect(
        page.getByRole("option", { name: /too many results/i }),
      ).toBeVisible();

      // Confirm no other options are being displayed besides the message
      await expect(page.getByRole("option")).toHaveCount(1);
    });

    test("no search results found should display a proper message", async ({
      page,
    }) => {
      // Enter an invalid Pokémon name
      await page
        .getByRole("combobox", { name: /first pokémon/i })
        .fill("missigno");

      // Assert a proper message is being displayed
      await expect(page.getByText(/no pokémon were found/i)).toBeVisible();

      // Confirm no options are available
      await expect(page.getByRole("option")).toHaveCount(0);
    });
  });

  test.describe("the stats comparison table", () => {
    test("basic Pokémon information should be displayed within the table", async ({
      page,
    }) => {
      // Select two Pokémon for the comparison
      await selectPokemonForComparison(page, "Venusaur", "Charizard");

      // Assert the ID values and names are present
      await expect(
        page.locator("div[aria-label='Comparison table']"),
      ).toContainText(/\# 3/i);
      await expect(
        page.locator("div[aria-label='Comparison table']"),
      ).toContainText(/venusaur/i);

      await expect(
        page.locator("div[aria-label='Comparison table']"),
      ).toContainText(/\# 6/i);
      await expect(
        page.locator("div[aria-label='Comparison table']"),
      ).toContainText(/charizard/i);

      // Assert both sprite pictures are present
      await expect(
        page
          .locator("div[aria-label='Comparison table']")
          .getByRole("img", { name: "Pokémon picture" })
          .nth(0),
      ).toBeVisible();
      await expect(
        page
          .locator("div[aria-label='Comparison table']")
          .getByRole("img", { name: "Pokémon picture" })
          .nth(1),
      ).toBeVisible();

      // Assert the Pokémon types are present
      await expect(
        page.locator("div[aria-label='Comparison table']"),
      ).toContainText(/grass/i);
      await expect(
        page.locator("div[aria-label='Comparison table']"),
      ).toContainText(/poison/i);
      await expect(
        page.locator("div[aria-label='Comparison table']"),
      ).toContainText(/fire/i);
      await expect(
        page.locator("div[aria-label='Comparison table']"),
      ).toContainText(/flying/i);
    });

    test("both stats should be properly displayed", async ({ page }) => {
      const firstPokemonStats = [80, 82, 83, 100, 100, 80, 525];
      const secondPokemonStats = [78, 84, 78, 109, 85, 100, 534];

      // Select two Pokémon for the comparison
      await selectPokemonForComparison(page, "Venusaur", "Charizard");

      // Assert the stat values for the first Pokémon are being correctly displayed
      for (let i = 0; i < firstPokemonStats.length; i++) {
        await expect(
          page.getByLabel("Comparison data field first pokémon").nth(i),
        ).toHaveText(String(firstPokemonStats[i]));
      }

      // Assert the stat values for the second Pokémon are being correctly displayed
      for (let i = 0; i < secondPokemonStats.length; i++) {
        await expect(
          page.getByLabel("Comparison data field second pokémon").nth(i),
        ).toHaveText(String(secondPokemonStats[i]));
      }
    });

    test("the percentage values should be correctly displayed", async ({
      page,
    }) => {
      const firstPokemonStats = [80, 82, 83, 100, 100, 80, 525];
      const secondPokemonStats = [78, 84, 78, 109, 85, 100, 534];
      const percentageValues: string[] = [];

      // Calculate the difference in percentage
      for (let i = 0; i < firstPokemonStats.length; i++) {
        percentageValues.push(
          getPercentage(firstPokemonStats[i], secondPokemonStats[i]),
        );
      }

      // Select two Pokémon for the comparison
      await selectPokemonForComparison(page, "Venusaur", "Charizard");

      // Assert each one of the percentage values are being correctly displayed
      for (let i = 0; i < percentageValues.length; i++) {
        await expect(
          page.getByLabel("Comparison row percentage").nth(i),
        ).toHaveText(percentageValues[i]);
      }
    });

    test("Pokémon with identical stat values should display the percentage difference as 0%", async ({
      page,
    }) => {
      // Select two Pokémon for the comparison that have the same stat values
      await selectPokemonForComparison(page, "Mew", "Jirachi");

      // Assert the identical percentage differences are being displayed as 0%
      for (let i = 0; i < 7; i++) {
        await expect(
          page.getByLabel("Comparison row percentage").nth(i),
        ).toHaveText("0%");
      }
    });

    test("a percentage difference measure in the thousands, should be properly formatted", async ({
      page,
    }) => {
      // Select two Pokémon for the comparison
      await selectPokemonForComparison(page, "Shedinja", "Pikachu");

      // Assert the percentage difference is properly formatted
      await expect(
        page.getByLabel("Comparison row percentage").nth(0),
      ).toHaveText("+3.400%");
    });

    test("small percentage differences should be rounded to only a single decimal case", async ({
      page,
    }) => {
      // Select two Pokémon for the comparison
      await selectPokemonForComparison(page, "Charmander", "Squirtle");

      // Assert small percentage differences are being properly formatted
      await expect(
        page.getByLabel("Comparison row percentage").nth(1),
      ).toHaveText("-7,7%");
      await expect(
        page.getByLabel("Comparison row percentage").nth(6),
      ).toHaveText("+1,6%");
    });
  });
});
