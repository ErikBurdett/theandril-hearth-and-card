import { spawn } from "node:child_process";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { chromium, type Page } from "@playwright/test";
import { SAVE_KEY } from "../src/sim/game";
import { stationButtonName } from "../src/ui/stations";

// Automated accessibility audit of the production build: axe-core's WCAG 2.2
// A/AA rules on each player-facing screen at a desktop and a phone width,
// once as a new keeper and once from the newest published save. Automated
// rules find missing names, roles, contrast and structure faults; they do not
// replace a keyboard-only or screen-reader session. Evidence, not a gate:
// `--check` exits non-zero on any serious or critical violation.
const PORT = 5177,
  BASE = process.env.PAGES_BASE ?? builtBase(),
  URL = `http://127.0.0.1:${PORT}${BASE}`,
  OUT = process.env.A11Y_OUT ?? "docs/reports/accessibility.json",
  axeSource = readFileSync(
    createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
    "utf8",
  ),
  fixtures = "src/sim/fixtures",
  newestSave = readdirSync(fixtures)
    .filter((f) => f.startsWith("published-"))
    .sort(
      (a, b) =>
        statSync(`${fixtures}/${b}`).mtimeMs -
        statSync(`${fixtures}/${a}`).mtimeMs,
    )[0];

function builtBase() {
  try {
    const html = readFileSync("dist/index.html", "utf8");
    const base = /(?:src|href)="([^"]*\/)assets\//.exec(html)?.[1];
    return base?.startsWith("/") ? base : "/";
  } catch {
    return "/";
  }
}

/** Opens a station from the dock, through the phone menu when it is folded away. */
async function visit(page: Page, station: string) {
  const tab = page.getByRole("button", {
    name: stationButtonName(station),
    exact: true,
  });
  if (!(await tab.isVisible()))
    await page.getByRole("button", { name: "Open tavern menu" }).click();
  await tab.click();
}

type Screen = {
  id: string;
  save?: "new" | "published";
  path?: string;
  open?: (page: Page) => Promise<void>;
};
const screens: Screen[] = [
  { id: "tavern" },
  {
    id: "tavern-notices",
    open: async (p) => {
      await p.getByRole("button", { name: /Tavern notices/ }).click();
    },
  },
  { id: "collection", open: (p) => visit(p, "Card collection") },
  {
    id: "card-inspection",
    open: async (p) => {
      await visit(p, "Card collection");
      await p
        .getByRole("button", { name: /^Inspect / })
        .first()
        .click();
      await p.getByRole("button", { name: "Close card inspection" }).waitFor();
    },
  },
  {
    id: "set-histories",
    open: async (p) => {
      await visit(p, "Card collection");
      await p.getByRole("button", { name: "Set histories" }).click();
      const entries = p.locator(".faction-entry");
      await entries.first().waitFor();
      // Open every folio entry so the audit reads all of their text.
      await entries.evaluateAll((all) =>
        all.forEach((entry) => ((entry as HTMLDetailsElement).open = true)),
      );
    },
  },
  {
    id: "pack-opened",
    open: async (p) => {
      await visit(p, "Booster packs");
      await p.getByRole("button", { name: "Break the seal" }).click();
      await p.getByRole("button", { name: "Reveal all cards" }).click();
      await p.locator(".reveal-grid .playing-card").first().waitFor();
    },
  },
  { id: "stockroom", open: (p) => visit(p, "Stockroom") },
  { id: "practice", save: "new", open: (p) => visit(p, "Duel table") },
  {
    id: "duel",
    // The published save was captured mid-duel, so the table opens on play.
    save: "published",
    open: async (p) => {
      await visit(p, "Duel table");
      await p.getByRole("button", { name: /^Your hearth, \d+ life/ }).waitFor();
    },
  },
  {
    id: "kitchen",
    open: async (p) => {
      await visit(p, "Hospitality");
      await p.getByRole("button", { name: "Kitchen & cellar" }).click();
    },
  },
  { id: "chronicle", open: (p) => visit(p, "Chronicle") },
  { id: "development-helper", path: "updates/" },
  { id: "roadmap", path: "updates/roadmap/" },
];
const viewports = [
  { width: 1366, height: 768 },
  { width: 390, height: 844 },
];

const server = spawn(
  "npx",
  [
    "vite",
    "preview",
    "--host",
    "127.0.0.1",
    "--port",
    String(PORT),
    "--base",
    BASE,
  ],
  { stdio: "ignore" },
);
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
type Finding = {
  rule: string;
  impact: string;
  help: string;
  helpUrl: string;
  screens: string[];
  nodes: number;
  examples: { screen: string; target: string; html: string; summary: string }[];
};
const findings = new Map<string, Finding>(),
  audited: {
    screen: string;
    viewport: string;
    violations: number;
    scrollStops: number;
  }[] = [],
  skipped: { screen: string; viewport: string; reason: string }[] = [];
try {
  for (let i = 0; ; i++) {
    try {
      if ((await fetch(URL)).ok) break;
    } catch {}
    if (i > 100) throw Error("preview server did not start");
    await new Promise((r) => setTimeout(r, 200));
  }
  const published = readFileSync(`${fixtures}/${newestSave}`, "utf8");
  for (const viewport of viewports)
    for (const screen of screens) {
      const label = `${viewport.width}px`,
        page = await browser.newPage({ viewport });
      await page.emulateMedia({ reducedMotion: "reduce" });
      if ((screen.save ?? "published") === "published" && !screen.path)
        await page.addInitScript(
          ({ key, raw }) => {
            if (!localStorage.getItem(key)) localStorage.setItem(key, raw);
          },
          { key: SAVE_KEY, raw: published },
        );
      try {
        await page.goto(URL + (screen.path ?? ""));
        await page.waitForLoadState("networkidle");
        await screen.open?.(page);
        await page.waitForTimeout(300);
        await page.addScriptTag({ content: axeSource });
        const result = await page.evaluate(() =>
          (
            window as unknown as {
              axe: { run: (o: object) => Promise<{ violations: unknown[] }> };
            }
          ).axe.run({
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
            },
            resultTypes: ["violations"],
          }),
        );
        type Violation = {
          id: string;
          impact: string;
          help: string;
          helpUrl: string;
          nodes: { target: string[]; html: string; failureSummary: string }[];
        };
        // axe judges contrast only for text in view, and skips text a scrolling
        // panel clips, so walk every scrolling container a screenful at a time.
        const sweep = await page.evaluate(async () => {
          const axe = (
            window as unknown as {
              axe: {
                run: (o: object) => Promise<{ violations: unknown[] }>;
              };
            }
          ).axe;
          const page = document.scrollingElement ?? document.documentElement;
          const scrollers = [page, ...document.querySelectorAll("*")].filter(
            (el, i, all) =>
              all.indexOf(el) === i &&
              el.scrollHeight > el.clientHeight + 8 &&
              (el === page ||
                /auto|scroll/.test(getComputedStyle(el).overflowY)),
          );
          const found: unknown[] = [];
          let stops = 0;
          for (const el of scrollers) {
            const step = Math.max(200, el.clientHeight * 0.8);
            for (
              let top = step, n = 0;
              top < el.scrollHeight && n < 80;
              top += step, n++
            ) {
              el.scrollTo({ top, behavior: "instant" as ScrollBehavior });
              await new Promise((r) => requestAnimationFrame(() => r(null)));
              stops++;
              const r = await axe.run({
                runOnly: ["color-contrast"],
                resultTypes: ["violations"],
              });
              found.push(...r.violations);
            }
            el.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          }
          return { stops, violations: found };
        });
        const violations: Violation[] = [];
        for (const v of [
          ...result.violations,
          ...sweep.violations,
        ] as Violation[]) {
          const known = violations.find((k) => k.id === v.id);
          if (!known) violations.push({ ...v, nodes: [...v.nodes] });
          else
            for (const n of v.nodes)
              if (
                !known.nodes.some(
                  (k) => k.target.join(" ") === n.target.join(" "),
                )
              )
                known.nodes.push(n);
        }
        audited.push({
          screen: screen.id,
          viewport: label,
          violations: violations.length,
          scrollStops: sweep.stops,
        });
        for (const v of violations) {
          const f = findings.get(v.id) ?? {
            rule: v.id,
            impact: v.impact,
            help: v.help,
            helpUrl: v.helpUrl,
            screens: [],
            nodes: 0,
            examples: [],
          };
          f.screens.push(`${screen.id}@${label}`);
          f.nodes += v.nodes.length;
          // A few examples from every screen, so one long screen cannot hide the rest.
          const where = `${screen.id}@${label}`;
          for (const n of v.nodes)
            if (
              f.examples.filter((e) => e.screen === where).length < 4 &&
              !f.examples.some(
                (e) => e.screen === where && e.target === n.target.join(" "),
              )
            )
              f.examples.push({
                screen: where,
                target: n.target.join(" "),
                html: n.html.slice(0, 240),
                summary: n.failureSummary.split("\n").slice(0, 3).join(" "),
              });
          findings.set(v.id, f);
        }
      } catch (e) {
        skipped.push({
          screen: screen.id,
          viewport: label,
          reason: (e as Error).message.split("\n")[0],
        });
      } finally {
        await page.close();
      }
    }
} finally {
  await browser.close();
  server.kill();
}
const order = ["critical", "serious", "moderate", "minor"];
const report = {
  generated: new Date().toISOString(),
  notes:
    "axe-core WCAG 2.2 A/AA rules on the production build in headless Chromium, reduced motion, at 1366x768 and 390x844; the new-keeper screens start from an empty ledger and the rest from the newest published save fixture. axe judges contrast only for text in view, so every scrolling container is also walked a screenful at a time (scrollStops) with the contrast rule at each stop. Text over images or gradients that axe cannot measure is left out (axe reports it as incomplete, not as a violation). Automated rules only: not a keyboard-only, screen-reader or low-vision review.",
  axe: JSON.parse(
    readFileSync(
      createRequire(import.meta.url).resolve("axe-core/package.json"),
      "utf8",
    ),
  ).version,
  save: newestSave,
  audited,
  skipped,
  findings: [...findings.values()].sort(
    (a, b) =>
      order.indexOf(a.impact) - order.indexOf(b.impact) || b.nodes - a.nodes,
  ),
};
await mkdir("docs/reports", { recursive: true });
await writeFile(OUT, JSON.stringify(report, null, 2) + "\n");
for (const f of report.findings)
  console.log(
    `${f.impact.padEnd(8)} ${f.rule.padEnd(28)} ${String(f.nodes).padStart(4)} nodes  ${f.screens.length} screens  ${f.help}`,
  );
for (const s of skipped)
  console.log(`skipped ${s.screen}@${s.viewport}: ${s.reason}`);
console.log(`${audited.length} screens audited, ${skipped.length} skipped`);
if (
  process.argv.includes("--check") &&
  report.findings.some((f) => f.impact === "critical" || f.impact === "serious")
)
  process.exit(1);
