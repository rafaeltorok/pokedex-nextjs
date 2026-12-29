import { test, expect } from "@playwright/test";
import { navigateToPokémonPage } from "../test-utils/navigateToPokemonPage";

test.describe("testing the Pokémon info page", () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to a Pokémon page
    await navigateToPokémonPage(page, "kanto", "6", "charizard");
  });

  test.describe("page rendering", () => {
    test("the Pokémon info sections should be displayed", async ({ page }) => {
      // Assert the basic info sections are being displayed
      await expect(page.getByText(/stats/i)).toBeVisible();
      await expect(page.getByText(/abilities/i)).toBeVisible();
      await expect(page.getByText(/evolution/i)).toBeVisible();
    });

    test("the Pokémon sprite should be visible", async ({ page }) => {
      // Assert the sprite picture is present within the info page
      await expect(
        page.getByRole("img", { name: "Pokémon picture" }),
      ).toBeVisible();
    });

    test("the nav arrows should be visible", async ({ page }) => {
      // Assert both the previous and next arrow buttons are present
      await expect(page.getByRole("link", { name: "▶" })).toBeVisible();
      await expect(page.getByRole("link", { name: "◀" })).toBeVisible();
    });

    test("the return button should be present", async ({ page }) => {
      // Assert the Return button is being rendered within the page
      await expect(page.getByRole("link", { name: /return/i })).toBeVisible();
    });
  });

  test.describe("the nav arrow buttons", () => {
    test("the previous button should not be present on the first Pokédex entry", async ({
      page,
    }) => {
      // Navigate to the first Pokédex entry
      await navigateToPokémonPage(page, "kanto", "1", "bulbasaur");

      // Assert only the next arrow button is present
      await expect(page.getByRole("link", { name: "▶" })).toBeVisible();
      await expect(page.getByRole("link", { name: "◀" })).not.toBeVisible();
    });

    test("the next button should not be present on the last Pokédex entry", async ({
      page,
    }) => {
      // Navigate to the first Pokédex entry
      await navigateToPokémonPage(page, "kanto", "151", "mew");

      // Assert only the next arrow button is present
      await expect(page.getByRole("link", { name: "▶" })).not.toBeVisible();
      await expect(page.getByRole("link", { name: "◀" })).toBeVisible();
    });

    test("when there are no search terms available, it should cycle within the default Pokédex order", async ({
      page,
    }) => {
      // Navigate to a Pokédex entry
      await navigateToPokémonPage(page, "kanto", "3", "venusaur");

      // Navigate to the next page
      await page.getByRole("link", { name: "▶" }).click();

      // Confirm it is the correct page
      await expect(page.getByText("# 4")).toBeVisible();
      await expect(
        page.getByRole("main").getByText(new RegExp("charmander", "i")),
      ).toBeVisible();
    });

    test("when there is a search term, it should cycle between the search results", async ({
      page,
    }) => {
      // Enter the search term within the URL params
      await page.goto("/kanto/charizard?query=ch");

      // Navigate to the next page
      await page.getByRole("link", { name: "▶" }).click();

      // Confirm it is the correct page
      await expect(page.getByText("# 25")).toBeVisible();
      await expect(
        page.getByRole("main").getByText(new RegExp("pikachu", "i")),
      ).toBeVisible();
    });

    test("with only a single search result, it should display no nav arrows", async ({
      page,
    }) => {
      // Enter the search term within the URL params
      await page.goto("/kanto/pikachu?query=pikachu");

      // Confirm it is the correct page
      await expect(page.getByText("# 25")).toBeVisible();
      await expect(
        page.getByRole("main").getByText(new RegExp("pikachu", "i")),
      ).toBeVisible();

      // Assert neither nav arrows are present
      await expect(page.getByRole("link", { name: "▶" })).not.toBeVisible();
      await expect(page.getByRole("link", { name: "◀" })).not.toBeVisible();
    });
  });
});
