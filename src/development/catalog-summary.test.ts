import { it, expect } from "vitest";
import { readFileSync } from "node:fs";
import summary from "./catalog-summary.json";
import { catalogSummary } from "./catalog-summary";

it("keeps the helper page's committed catalog counts and the page description in step with the live catalog", () => {
  // Run npm run site:build-data after adding or removing sets, cards or recipes.
  expect(summary).toEqual(catalogSummary());
  // The search and link-preview description names the card count too.
  const description = readFileSync("index.html", "utf8").match(
    /<meta name="description" content="([^"]+)"/,
  )?.[1];
  expect(description).toContain(
    `collect ${summary.cards.toLocaleString("en-US")} illustrated cards`,
  );
});
