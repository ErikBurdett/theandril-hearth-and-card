import { docScreenshot, reviewCases } from "./screenshots";
import { test, expect } from "@playwright/test";
import { quietSet } from "../../src/content/the-quiet";
import { unwrittenSet } from "../../src/content/unwritten-world";
import { cards, sets } from "../../src/content/catalog";
import { SAVE_KEY } from "../../src/sim/game";
import oldSave from "../../src/sim/fixtures/pre-living-cultures-save.json" with { type: "json" };

test("The Quiet reads as a Book chapter VII volume with its cover painting and authored scene", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Grimoire, card collection", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Set histories", exact: true })
    .click();
  await expect(page.locator(".set-spines button")).toHaveCount(sets.length);
  await page
    .locator(".set-spines button")
    .filter({ hasText: quietSet.name })
    .click();
  const record = page.locator(".set-record");
  await expect(record).toContainText("RR 2311–2313");
  await expect(record).toContainText("what can a neighbor still promise");
  await expect(record).toContainText("not a cause");
  await record.locator(".text-link").click();
  const reader = page.getByRole("dialog", { name: /^Inspect / });
  await expect(reader).toContainText("VII. The Failing and the Ashfall");
  await expect(reader).toContainText("The Keeper Who Stayed");
  await expect(reader).toContainText("witnessing her neighbors' bargains");
  const art = reader.locator("img.full-card-art");
  await expect(art).toHaveAttribute("src", /the-quiet\.22\.webp$/);
  await expect
    .poll(() =>
      art.evaluate(
        (image: HTMLImageElement) =>
          image.complete && image.naturalWidth === 256,
      ),
    )
    .toBe(true);
  await docScreenshot(page, "the-quiet-reader.png", { animations: "disabled" });
  await page.keyboard.press("Escape");
  await expect(record.locator(".text-link")).toBeFocused();
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: width === 360 ? 740 : 844 });
    const kicker = record.locator(".eyebrow").first();
    // Align to the scrollport's top to exercise the sticky-control collision,
    // rather than letting a centered heading happen to miss the close button.
    await kicker.evaluate((el) => el.scrollIntoView({ block: "start" }));
    const closeBox = (await page
      .getByRole("button", { name: "Return to tavern" })
      .boundingBox())!;
    const kickerBox = (await kicker.boundingBox())!;
    expect(kickerBox.y).toBeGreaterThanOrEqual(
      closeBox.y + closeBox.height + 8,
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await docScreenshot(page, `the-quiet-history-${width}.png`, {
      animations: "disabled",
    });
    await record.locator(".text-link").click();
    const closeReader = reader.getByRole("button", {
      name: "Close card inspection",
    });
    await expect(closeReader).toBeFocused();
    const button = (await closeReader.boundingBox())!;
    expect(button.width).toBeGreaterThanOrEqual(43.9);
    expect(button.height).toBeGreaterThanOrEqual(43.9);
    const sheet = reader.locator(".card-detail");
    expect((await sheet.boundingBox())!.y).toBeGreaterThanOrEqual(
      button.y + button.height + 8,
    );
    // The record can scroll to the top without entering the close-button area.
    await reader
      .locator(".detail-record")
      .evaluate((el) => el.scrollIntoView({ block: "start" }));
    await expect(closeReader).toBeInViewport();
    await docScreenshot(page, `the-quiet-reader-${width}.png`, {
      animations: "disabled",
    });
    if (width === 360) await closeReader.click();
    else await page.keyboard.press("Escape");
    await expect(reader).toHaveCount(0);
    await expect(record.locator(".text-link")).toBeFocused();
  }
  expect(errors).toEqual([]);
});

// The authored volumes, releases 13 and 14, each show 80 individual paintings;
// an ordinary run checks the newest.
for (const volume of reviewCases([quietSet, unwrittenSet], [unwrittenSet]))
  test(`the binder shows all 80 ${volume.name} cards with loaded individual paintings`, async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .getByRole("button", { name: "Grimoire, card collection", exact: true })
      .click();
    await page.getByLabel("Filter expansion").selectOption(volume.id);
    // A new ledger owns none of the set; show the whole catalog page.
    await page.getByLabel("Owned only").uncheck();
    await expect(page.getByText(/^80 cards · page 1 of 1/)).toBeVisible();
    const faces = page.locator(".card-grid .full-art-card");
    await expect(faces).toHaveCount(80);
    const images = page.locator(".card-grid .full-art-card img");
    await expect(images).toHaveCount(80);
    const sources = await images.evaluateAll((list) =>
      list.map((image) => (image as HTMLImageElement).getAttribute("src")),
    );
    expect(new Set(sources).size).toBe(80);
    expect(
      sources.every((src) =>
        new RegExp(`/art/optimized/cards/${volume.id}\\.\\d+\\.webp$`).test(
          src!,
        ),
      ),
    ).toBe(true);
    for (const index of [0, 39, 79]) {
      const image = images.nth(index);
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate(
            (element: HTMLImageElement) =>
              element.complete && element.naturalWidth === 256,
          ),
        )
        .toBe(true);
    }
    await faces.first().scrollIntoViewIfNeeded();
    await docScreenshot(page, `${volume.id}-binder.png`);
    expect(cards.filter((c) => c.setId === volume.id)).toHaveLength(80);
  });

test("The Unwritten World reads as a Book chapter I volume whose tellings stay beliefs", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Grimoire, card collection", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Set histories", exact: true })
    .click();
  await page
    .locator(".set-spines button")
    .filter({ hasText: unwrittenSet.name })
    .click();
  const record = page.locator(".set-record");
  await expect(record).toContainText("Before RR 1");
  await expect(record).toContainText("what did people already owe");
  await expect(record).toContainText("never the making itself");
  await record.locator(".text-link").click();
  const reader = page.getByRole("dialog", { name: /^Inspect / });
  await expect(reader).toContainText("I. The Unwritten World");
  await expect(reader).toContainText("Three Valleys, One Fire");
  const art = reader.locator("img.full-card-art");
  await expect(art).toHaveAttribute("src", /unwritten-world\.64\.webp$/);
  await expect
    .poll(() =>
      art.evaluate(
        (image: HTMLImageElement) =>
          image.complete && image.naturalWidth === 256,
      ),
    )
    .toBe(true);
  await docScreenshot(page, "unwritten-world-reader.png", {
    animations: "disabled",
  });
});

test("an older ledger gains an empty Quiet shelf, orders a pack and keeps its cards on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(
    ({ key, save }) => {
      if (!localStorage.getItem(key))
        localStorage.setItem(key, JSON.stringify(save));
    },
    { key: SAVE_KEY, save: oldSave },
  );
  await page.goto("/");
  await page
    .getByRole("button", { name: "Counter, stockroom", exact: true })
    .click();
  await page.getByLabel("Restock quantity").selectOption("1");
  const product = page.locator(".product").filter({
    has: page.getByRole("heading", { name: quietSet.name, exact: true }),
  });
  await expect(product).toContainText("0 in stock");
  // Release 14 arrived later still and gains its own empty shelf too.
  await expect(
    page.locator(".product").filter({
      has: page.getByRole("heading", { name: unwrittenSet.name, exact: true }),
    }),
  ).toContainText("0 in stock");
  await product.getByRole("button", { name: "Order 1 · 32 crowns" }).click();
  await expect(product).toContainText("1 incoming");
  await page.getByRole("button", { name: "Open shop", exact: true }).click();
  await expect(product).toContainText("1 in stock", { timeout: 16000 });
  await page.getByRole("button", { name: "Close shop", exact: true }).click();
  await page
    .getByRole("button", { name: "Boosters, booster packs", exact: true })
    .click();
  await page
    .locator(".pack-set-row > button:first-child")
    .filter({ hasText: quietSet.name })
    .click();
  await page.getByRole("button", { name: "Break the seal" }).click();
  await page.getByRole("button", { name: /Reveal all/ }).click();
  await expect(page.locator(".reveal-grid .full-art-card")).toHaveCount(14);
  await docScreenshot(page, "the-quiet-pack-mobile.png", {
    animations: "disabled",
  });
  await page.reload();
  const saved = await page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key)!),
    SAVE_KEY,
  );
  expect(saved.products["the-quiet"].stock).toBe(0);
  expect(
    saved.lastPack.every((id: string) => id.startsWith("the-quiet.")),
  ).toBe(true);
  for (const id of saved.lastPack)
    expect(saved.collection[id]).toBeGreaterThan(0);
});
