import { test, expect } from "@playwright/test";
import { navigateToPokémonPage } from "./test-utils/navigateToPokemonPage";

test.describe("testing the home page", () => {
  test.beforeEach(async ({ page }) => {
    // Access the main page
    await page.goto("");
  });

  test("main page can be accessed", async ({ page }) => {
    // Assert the main title is visible
    await expect(page).toHaveTitle(/pokédex next/i);
  });

  test("the info and instructions section is rendered", async ({ page }) => {
    // Assert the main section is present within the home page
    await expect(
      page.getByText(/built with next.js and tailwind css./i),
    ).toBeVisible();
    await expect(page.getByText(/features:/i)).toBeVisible();
    await expect(page.getByText(/pokémon info:/i)).toBeVisible();
  });

  test.describe("testing the navigation bar", () => {
    test("the navigation bar is visible", async ({ page }) => {
      // Assert the navigation links are visible
      await expect(page.getByRole("link", { name: /home/i })).toBeVisible();
      await expect(page.getByText(/gens i-iii/i)).toBeVisible();
      await expect(page.getByText(/gens iv-vi/i)).toBeVisible();
      await expect(page.getByText(/gens vii-ix/i)).toBeVisible();
    });

    test("the nav bar dropdown menu works", async ({ page }) => {
      // Open a dropdown menu
      await page.getByText(/gens i-iii/i).click();

      // Confirm the correct generations are being displayed
      await expect(
        page.getByRole("menuitem", { name: /gen i \(kanto\)/i }),
      ).toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen ii \(johto\)/i }),
      ).toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen iii \(hoenn\)/i }),
      ).toBeVisible();

      // Click anywhere on the page to close the menu
      await page.locator("html").click();

      // Confirm the options are not being displayed anymore
      await expect(
        page.getByRole("menuitem", { name: /gen i \(kanto\)/i }),
      ).not.toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen ii \(johto\)/i }),
      ).not.toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen iii \(hoenn\)/i }),
      ).not.toBeVisible();
    });

    test("all of the available generations should be present within the dropdown menus", async ({
      page,
    }) => {
      // Open the 1st dropdown menu
      await page.getByText(/gens i-iii/i).click();

      // Confirm the correct generations are being displayed
      await expect(
        page.getByRole("menuitem", { name: /gen i \(kanto\)/i }),
      ).toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen ii \(johto\)/i }),
      ).toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen iii \(hoenn\)/i }),
      ).toBeVisible();

      // Click anywhere on the page to close the menu
      await page.locator("html").click();

      // Open the 2nd dropdown menu
      await page.getByText(/gens iv-vi/i).click();

      // Confirm the correct generations are being displayed
      await expect(
        page.getByRole("menuitem", { name: /gen iv \(sinnoh\)/i }),
      ).toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen v \(unova\)/i }),
      ).toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen vi \(kalos\)/i }),
      ).toBeVisible();

      // Click anywhere on the page to close the menu
      await page.locator("html").click();

      // Open the 3rd dropdown menu
      await page.getByText(/gens vii-ix/i).click();

      // Confirm the correct generations are being displayed
      await expect(
        page.getByRole("menuitem", { name: /gen vii \(alola\)/i }),
      ).toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen viii \(galar\)/i }),
      ).toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen ix \(paldea\)/i }),
      ).toBeVisible();
    });

    test("clicking on a dropdown menu option should navigate to the respective page", async ({
      page,
    }) => {
      // Open a dropdown menu
      await page.getByText(/gens i-iii/i).click();

      // Click on an option
      await page.getByRole("menuitem", { name: /gen i \(kanto\)/i }).click();

      // Confirm the menu has been closed automatically
      await expect(
        page.getByRole("menuitem", { name: /gen i \(kanto\)/i }),
      ).not.toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen ii \(johto\)/i }),
      ).not.toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen iii \(hoenn\)/i }),
      ).not.toBeVisible();

      // Wait for the page to finish loading the content
      await expect(
        page.getByRole("heading", { name: /loading pokédex/i }),
      ).not.toBeVisible();

      // Assert the URL matches the respective Pokémon generation selected
      await expect(page).toHaveURL(/kanto/);

      // Confirm the correct current page title is visible
      await expect(page).toHaveTitle(/kanto pokédex/i);
    });

    test("the Home link should return the user to the main page", async ({
      page,
    }) => {
      // Open a dropdown menu
      await page.getByText(/gens i-iii/i).click();

      // Click on an option
      await page.getByRole("menuitem", { name: /gen i \(kanto\)/i }).click();

      // Confirm the menu has been closed automatically
      await expect(
        page.getByRole("menuitem", { name: /gen i \(kanto\)/i }),
      ).not.toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen ii \(johto\)/i }),
      ).not.toBeVisible();
      await expect(
        page.getByRole("menuitem", { name: /gen iii \(hoenn\)/i }),
      ).not.toBeVisible();

      // Wait for the page to finish loading the content
      await expect(
        page.getByRole("heading", { name: /loading pokédex/i }),
      ).not.toBeVisible();

      // Confirm the correct Pokédex page has been selected
      await expect(page).toHaveURL(/kanto/);
      await expect(page).toHaveTitle(/kanto pokédex/i);

      // Return to the main page
      await page.getByRole("link", { name: /home/i }).click();

      // Assert it has successfully been returned to the main page
      await expect(page).toHaveTitle(/pokédex next/i);
    });

    test("the nav bar should be visible on the Pokémon list pages", async ({
      page,
    }) => {
      // Navigate to a Pokémon list page
      await page.goto("/kanto");

      // Wait for the page to finish loading the content
      await expect(
        page.getByRole("heading", { name: /loading pokédex/i }),
      ).not.toBeVisible();

      // Confirm the correct Pokémon list is being displayed
      await expect(page).toHaveTitle(/kanto pokédex/i);

      // Assert the nav bar options are all visible
      await expect(page.getByRole("link", { name: /home/i })).toBeVisible();
      await expect(page.getByText(/gens i-iii/i)).toBeVisible();
      await expect(page.getByText(/gens iv-vi/i)).toBeVisible();
      await expect(page.getByText(/gens vii-ix/i)).toBeVisible();
    });

    test("the nav bar should be visible on the Pokémon info pages", async ({
      page,
    }) => {
      // Navigate to a Pokémon info page
      await navigateToPokémonPage(page, "kanto", "1", "bulbasaur");

      // Assert the nav bar options are all visible
      await expect(page.getByRole("link", { name: /home/i })).toBeVisible();
      await expect(page.getByText(/gens i-iii/i)).toBeVisible();
      await expect(page.getByText(/gens iv-vi/i)).toBeVisible();
      await expect(page.getByText(/gens vii-ix/i)).toBeVisible();
    });
  });

  test.describe("testing the footer element", () => {
    test("the footer is visible on the main page", async ({ page }) => {
      // Assert the footer text content is visible
      await expect(
        page.getByText(/developed by rafael g. torok/i),
      ).toBeVisible();
      await expect(page.getByText(/powered by the poké api⇗/i)).toBeVisible();
      await expect(
        page.getByText(
          /Pokémon and Pokémon character names are trademarks of Nintendo/i,
        ),
      ).toBeVisible();
    });

    test("the footer should be visible on the Pokémon list pages", async ({
      page,
    }) => {
      // Navigate to a Pokémon list page
      await page.goto("/kanto");

      // Confirm the correct Pokémon list is being displayed
      await expect(page).toHaveTitle(/kanto pokédex/i);

      // Assert the footer text content is visible
      await expect(
        page.getByText(/developed by rafael g. torok/i),
      ).toBeVisible();
      await expect(page.getByText(/powered by the poké api⇗/i)).toBeVisible();
      await expect(
        page.getByText(
          /Pokémon and Pokémon character names are trademarks of Nintendo/i,
        ),
      ).toBeVisible();
    });

    test("the footer should be visible on the Pokémon info pages", async ({
      page,
    }) => {
      // Navigate to a Pokémon info page
      await navigateToPokémonPage(page, "kanto", "1", "bulbasaur");

      // Assert the footer text content is visible
      await expect(
        page.getByText(/developed by rafael g. torok/i),
      ).toBeVisible();
      await expect(page.getByText(/powered by the poké api⇗/i)).toBeVisible();
      await expect(
        page.getByText(
          /Pokémon and Pokémon character names are trademarks of Nintendo/i,
        ),
      ).toBeVisible();
    });
  });
});
