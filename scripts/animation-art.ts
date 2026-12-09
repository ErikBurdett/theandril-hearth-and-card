import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { dirname } from "node:path";
import {
  decodePng,
  encodePng,
  normalizePalette,
  paletteSchema,
  parseAssetManifest,
  validateAsset,
  approveAsset,
  sha256,
  buildAtlas,
  runtimeCatalogSchema,
  type AssetManifest,
  type RgbaImage,
} from "../packages/art-pipeline/src/index";
const root = "assets/art/animation",
  out = "public/art/animation";
const save = async (p: string, v: unknown) => {
  await mkdir(dirname(p), { recursive: true });
  await writeFile(
    p,
    v instanceof Uint8Array ? v : JSON.stringify(v, null, 2) + "\n",
  );
};
const palette = paletteSchema.parse(
  JSON.parse(await readFile("assets/palettes/theandril-master.json", "utf8")),
);
/** `magenta` sheets come straight from codex-sheet-art.ts on a flat chroma-key
 * background, keyed here; their generation record is cited as a source. */
const groups: Record<
  string,
  {
    ids: string[];
    rows: number[];
    cols: number;
    magenta?: boolean;
    relative?: boolean;
  }
> = {
  keepers: {
    ids: ["player.erilian", "customer.smith", "customer.merchant"],
    rows: [0, 390, 652, 1024],
    cols: 6,
  },
  travelers: {
    ids: ["customer.herbalist", "customer.knight", "customer.scholar"],
    rows: [0, 326, 661, 1024],
    cols: 6,
  },
  roads: {
    ids: ["customer.sailor", "customer.courier", "customer.warden"],
    rows: [0, 334, 664, 1024],
    cols: 6,
  },
  crafts: {
    ids: ["customer.antiquarian", "customer.bard", "customer.beekeeper"],
    rows: [0, 328, 665, 1024],
    cols: 6,
  },
  records: {
    ids: ["customer.ferryman", "customer.mason", "customer.archivist"],
    rows: [0, 326, 647, 1024],
    cols: 6,
  },
  environment: {
    ids: [
      "ambience.fire",
      "ambience.lantern",
      "ambience.cauldron",
      "ambience.barrel",
    ],
    rows: [0, 238, 510, 766, 1024],
    cols: 4,
  },
  interface: {
    ids: ["ornament.book", "ornament.pack", "ornament.card", "ornament.corner"],
    rows: [0, 256, 520, 762, 1024],
    cols: 4,
  },
  measures: {
    ids: ["customer.measurer", "customer.shorevoice", "customer.observer"],
    rows: [0, 332, 679, 1024],
    cols: 6,
    magenta: true,
  },
  shelters: {
    ids: [
      "customer.quartermaster",
      "customer.attendant",
      "customer.seedkeeper",
    ],
    rows: [0, 340, 676, 1024],
    cols: 6,
    magenta: true,
  },
  passages: {
    ids: [
      "customer.tallykeeper",
      "customer.ringspeaker",
      "customer.signalrider",
    ],
    rows: [0, 292, 659, 1024],
    cols: 6,
    magenta: true,
    relative: true,
  },
  neighbors: {
    ids: ["customer.granary", "customer.lamplighter", "customer.potter"],
    rows: [0, 314, 648, 1024],
    cols: 6,
    magenta: true,
  },
  keepsakes: {
    ids: ["customer.mourner", "customer.glasswright"],
    rows: [0, 476, 1024],
    cols: 6,
    magenta: true,
  },
  hedgerows: {
    ids: ["customer.hedger", "customer.winterguest"],
    rows: [0, 495, 1024],
    cols: 6,
    magenta: true,
  },
  registers: {
    ids: [
      "customer.gateforeman",
      "customer.provisionclerk",
      "customer.copyist",
    ],
    rows: [0, 334, 677, 1024],
    cols: 6,
    magenta: true,
  },
  highroads: {
    ids: [
      "customer.liftloader",
      "customer.tackmender",
      "customer.sheltersteward",
    ],
    rows: [0, 324, 674, 1024],
    cols: 6,
    magenta: true,
  },
  chalkways: {
    ids: [
      "customer.caravancarter",
      "customer.seasonherald",
      "customer.shelfkeeper",
    ],
    rows: [0, 336, 677, 1024],
    cols: 6,
    magenta: true,
  },
  charters: {
    ids: ["customer.soundinghand", "customer.bracewright"],
    rows: [0, 498, 1024],
    cols: 6,
    magenta: true,
  },
  tellings: {
    ids: ["customer.turfcutter", "customer.kilnfirer"],
    rows: [0, 498, 1024],
    cols: 6,
    magenta: true,
  },
};
const blank = (width: number, height: number): RgbaImage => ({
  width,
  height,
  data: new Uint8Array(width * height * 4),
});
const frameData = async (m: AssetManifest) =>
  Promise.all(
    m.frames.map(async (f) => ({
      id: f.id,
      image: decodePng(await readFile(f.sourcePath)),
    })),
  );
const FRINGE_PASSES = 2,
  SPECK_PIXELS = 16;
const cmd = process.argv[2];
/** `prepare` alone recuts every group; `prepare GROUP…` recuts only those. */
const only = cmd === "prepare" ? new Set(process.argv.slice(3)) : new Set();
if (cmd === "prepare")
  for (const [group, config] of Object.entries(groups)) {
    if (only.size && !only.has(group)) continue;
    const keyed = group === "keepers" || !!config.magenta;
    const source = `assets/art/source/animation/${group === "keepers" ? "keepers-keyed" : group + "-original"}.png`,
      bytes = await readFile(source),
      sheet = decodePng(bytes),
      prompt = await readFile(
        `assets/art/source/animation/${group}-prompt.txt`,
        "utf8",
      );
    if (keyed)
      for (let i = 0; i < sheet.data.length; i += 4) {
        const [r, g, b] = sheet.data.subarray(i, i + 3);
        if (r > 130 && b > 130 && g < Math.min(r, b) * 0.55)
          sheet.data[i + 3] = 0;
      }
    // Generated magenta sheets blend the key into a figure's outline: peel
    // magenta-tinted pixels that touch the cleared ground, two pixels deep.
    if (config.magenta)
      for (let pass = 0; pass < FRINGE_PASSES; pass++) {
        const peel: number[] = [];
        for (let y = 0; y < sheet.height; y++)
          for (let x = 0; x < sheet.width; x++) {
            const i = (y * sheet.width + x) * 4,
              [r, g, b] = sheet.data.subarray(i, i + 3);
            if (!sheet.data[i + 3] || r <= g + 25 || b <= g + 25) continue;
            const clear = (dx: number, dy: number) => {
              const nx = x + dx,
                ny = y + dy;
              return (
                nx < 0 ||
                ny < 0 ||
                nx >= sheet.width ||
                ny >= sheet.height ||
                !sheet.data[(ny * sheet.width + nx) * 4 + 3]
              );
            };
            if (clear(-1, 0) || clear(1, 0) || clear(0, -1) || clear(0, 1))
              peel.push(i + 3);
          }
        for (const i of peel) sheet.data[i] = 0;
      }
    // Isolated specks of a few pixels would widen a frame's bounds and shift
    // the figure; clear 8-connected pieces smaller than SPECK_PIXELS.
    if (config.magenta) {
      const W = sheet.width,
        seen = new Uint8Array(W * sheet.height);
      for (let p = 0; p < seen.length; p++) {
        if (seen[p] || !sheet.data[p * 4 + 3]) continue;
        const piece = [p];
        seen[p] = 1;
        for (let n = 0; n < piece.length; n++) {
          const x = piece[n] % W,
            y = Math.floor(piece[n] / W);
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++) {
              const nx = x + dx,
                ny = y + dy,
                q = ny * W + nx;
              if (nx < 0 || ny < 0 || nx >= W || ny >= sheet.height) continue;
              if (!seen[q] && sheet.data[q * 4 + 3]) {
                seen[q] = 1;
                piece.push(q);
              }
            }
        }
        if (piece.length < SPECK_PIXELS)
          for (const q of piece) sheet.data[q * 4 + 3] = 0;
      }
    }
    const cw = sheet.width / config.cols,
      character = config.cols === 6,
      width = 128,
      height = character ? 160 : 128;
    // Generated sheets do not keep poses inside equal columns: a stride can
    // cross the nominal edge. Cut each row at the nearest fully clear column.
    const rowEdges = (row: number) => {
      const nominal = Array.from({ length: config.cols + 1 }, (_, k) => k * cw);
      if (!config.magenta) return nominal;
      const y0 = config.rows[row],
        y1 = config.rows[row + 1],
        clear = (x: number) => {
          for (let y = y0; y < y1; y++)
            if (sheet.data[(y * sheet.width + x) * 4 + 3] >= 220) return false;
          return true;
        };
      return nominal.map((edge, k) => {
        if (k === 0 || k === config.cols || clear(edge)) return edge;
        for (let d = 1; d < cw / 3; d++)
          for (const x of [edge - d, edge + d]) if (clear(x)) return x;
        throw Error(`No clear column near ${edge} in ${config.ids[row]}`);
      });
    };
    const rowBounds = (row: number) => {
      const y0 = config.rows[row],
        ch = config.rows[row + 1] - y0,
        id = config.ids[row],
        edges = rowEdges(row);
      return Array.from({ length: config.cols }, (_, col) => {
        const start = edges[col],
          span = edges[col + 1] - start;
        let left = span,
          right = 0,
          top = ch,
          bottom = 0;
        for (let y = 0; y < ch; y++)
          for (let x = 0; x < span; x++)
            if (
              sheet.data[((y + y0) * sheet.width + start + x) * 4 + 3] >= 220
            ) {
              left = Math.min(left, x);
              right = Math.max(right, x);
              top = Math.min(top, y);
              bottom = Math.max(bottom, y);
            }
        if (left >= right || top >= bottom)
          throw Error(`Missing silhouette: ${id}/${col}`);
        return { left, right, top, bottom };
      });
    };
    const rowScale = (row: number) => {
      const bounds = rowBounds(row);
      return Math.min(
        (width - 16) / Math.max(...bounds.map((b) => b.right - b.left + 1)),
        (height - 16) / Math.max(...bounds.map((b) => b.bottom - b.top + 1)),
      );
    };
    // A `relative` sheet shares one scale, so a compact person stays compact.
    const shared = config.relative
      ? Math.min(...config.ids.map((_, row) => rowScale(row)))
      : 0;
    for (const [row, id] of config.ids.entries()) {
      const y0 = config.rows[row],
        ch = config.rows[row + 1] - y0;
      const bounds = rowBounds(row),
        edges = rowEdges(row);
      const scale = config.relative ? shared : rowScale(row);
      const frames: AssetManifest["frames"] = [],
        images: RgbaImage[] = [];
      for (let col = 0; col < config.cols; col++) {
        const b = bounds[col],
          w = Math.round((b.right - b.left + 1) * scale),
          h = Math.round((b.bottom - b.top + 1) * scale),
          ox = Math.floor((width - w) / 2),
          oy = height - 8 - h,
          image = blank(width, height);
        for (let y = 0; y < h; y++)
          for (let x = 0; x < w; x++) {
            const sx =
                edges[col] +
                b.left +
                Math.min(b.right - b.left, Math.floor(x / scale)),
              sy =
                y0 + b.top + Math.min(b.bottom - b.top, Math.floor(y / scale)),
              at = (sy * sheet.width + sx) * 4,
              to = ((oy + y) * width + ox + x) * 4;
            if (sheet.data[at + 3] >= 220) {
              image.data.set(sheet.data.subarray(at, at + 3), to);
              image.data[to + 3] = 255;
            }
          }
        const normalized = normalizePalette(image, palette).image,
          path = `${root}/frames/${id}-${col}.png`;
        await save(path, encodePng(normalized));
        images.push(normalized);
        const state = character ? (col < 2 ? "idle" : "walk") : "active",
          index = character && col >= 2 ? col - 2 : col;
        frames.push({
          id: `${id}/${state}/se/${index}`,
          state,
          index,
          direction: "se",
          durationMs: character ? (col < 2 ? 650 : 140) : 180,
          pivot: [64, height - 8],
          sourcePath: path,
        });
      }
      const manifest: AssetManifest = {
        schemaVersion: 1,
        id,
        type: character ? "unit" : "effect",
        status: "CANDIDATE",
        version: 1,
        nativeResolution: { width, height },
        paletteId: palette.id,
        contentIds: [id],
        prompt,
        frames,
        animation: {
          states: character
            ? {
                idle: { frames: 2, fps: 1000 / 650, loop: true },
                walk: { frames: 4, fps: 1000 / 140, loop: true },
              }
            : { active: { frames: 4, fps: 1000 / 180, loop: true } },
        },
        provenance: {
          provider: "codex-imagegen",
          model: "not-exposed-by-tool",
          promptHash: sha256(prompt),
          sourceRefs: [
            source,
            `assets/art/source/animation/${group}-prompt.txt`,
            ...(group === "keepers"
              ? [
                  "assets/art/source/animation/keepers-original.png",
                  "assets/art/source/animation/keepers-keyed-prompt.txt",
                ]
              : config.magenta
                ? [`assets/art/source/animation/${group}.generation.json`]
                : []),
          ],
          licenseNotes: [
            "Original generated Hearth & Card animation, not a canonical historical portrait. No native editor export claimed.",
          ],
        },
        createdAt: new Date().toISOString(),
        referenceHashes: [sha256(bytes)],
        processing: [
          {
            tool: "hearth-animation-extraction",
            version: "1",
            profile: "shared-scale-foot-registration-alpha220-nearest",
            settingsHash: sha256(
              JSON.stringify({
                bounds,
                scale,
                y0,
                ch,
                cw,
                alpha: 220,
                magenta: keyed,
                ...(config.magenta
                  ? { fringe: FRINGE_PASSES, specks: SPECK_PIXELS, edges }
                  : {}),
                ...(config.relative ? { relative: true } : {}),
              }),
            ),
            inputHash: sha256(bytes),
            outputHash: sha256(
              images.map((i) => sha256(encodePng(i))).join(""),
            ),
          },
        ],
        validation: null,
        review: null,
        constraints: {
          transparentPadding: 4,
          maxColors: 64,
          binaryAlpha: true,
          logicalPixelSize: 1,
          maxPivotDrift: 0,
          maxBoundingBoxDrift: character ? 48 : 112,
          requireMotion: true,
          terrain: "none",
        },
      };
      await save(`${root}/candidates/${id}.json`, manifest);
      const contact = blank(width * config.cols * 2, height * 2);
      for (let col = 0; col < images.length; col++)
        for (let y = 0; y < height * 2; y++)
          for (let x = 0; x < width * 2; x++) {
            const from = (Math.floor(y / 2) * width + Math.floor(x / 2)) * 4,
              to = (y * contact.width + col * width * 2 + x) * 4;
            contact.data.set(images[col].data.subarray(from, from + 4), to);
          }
      await save(`${root}/reviews/${id}.png`, encodePng(contact));
      const report = validateAsset(
        manifest,
        frames.map((f, i) => ({ id: f.id, image: images[i] })),
        palette,
      );
      await save(`${root}/reports/${id}.json`, report);
      console.log(id, report.passed, report.inputHash, report.errors);
    }
  }
if (cmd === "approve") {
  // The reviewer names whoever actually inspected the frames; earlier
  // approvals were Codex reviews, recorded as such.
  const [id, hash, notes, reviewer] = process.argv.slice(3);
  if (!id || !hash || !notes || !reviewer)
    throw Error(
      "Explicit ID, reviewed hash, visual findings and reviewer required.",
    );
  const m = parseAssetManifest(
      JSON.parse(await readFile(`${root}/candidates/${id}.json`, "utf8")),
    ),
    report = validateAsset(m, await frameData(m), palette);
  const approved = approveAsset(
    m,
    report,
    {
      reviewer,
      reviewedAt: new Date().toISOString(),
      inputHash: hash,
      notes,
      evidencePaths: [`${root}/reviews/${id}.png`],
    },
    `${root}/reports/${id}.json`,
  );
  await save(`${root}/approved/${id}.json`, approved);
  console.log("Approved", id);
}
if (cmd === "atlas") {
  const names = (await readdir(`${root}/approved`))
    .filter((n) => n.endsWith(".json"))
    .sort();
  const inputs = await Promise.all(
    names.map(async (n) => {
      const manifest = parseAssetManifest(
        JSON.parse(await readFile(`${root}/approved/${n}`, "utf8")),
      );
      return { manifest, frames: await frameData(manifest) };
    }),
  );
  // One 2048 page holds about 180 untrimmed frames, so later guests from the
  // magenta sheets pack onto a second page; the first page stays unchanged.
  const later = new Set(
    Object.values(groups).flatMap((g) => (g.magenta ? g.ids : [])),
  );
  const pages = [
    {
      id: "hearth-animation",
      name: "sprites",
      items: inputs.filter((i) => !later.has(i.manifest.id)),
    },
    {
      id: "hearth-animation-guests",
      name: "guests",
      items: inputs.filter((i) => later.has(i.manifest.id)),
    },
  ].filter((page) => page.items.length);
  const builds = [];
  for (const page of pages) {
    const options = {
      id: page.id,
      pageSize: 2048 as const,
      imageUrl: `/art/animation/${page.name}.png`,
      jsonUrl: `/art/animation/${page.name}.json`,
      palette,
    };
    const atlas = buildAtlas(page.items, options),
      reverse = buildAtlas([...page.items].reverse(), options);
    if (sha256(atlas.png) !== sha256(reverse.png))
      throw Error(`Atlas ${page.id} is not deterministic`);
    await save(`${out}/${page.name}.png`, atlas.png);
    await save(`${out}/${page.name}.json`, atlas.json);
    builds.push(atlas.catalog);
  }
  await save(
    `${out}/catalog.json`,
    runtimeCatalogSchema.parse({
      schemaVersion: 1,
      palette: builds[0].palette,
      atlases: builds.flatMap((c) => c.atlases),
      assets: builds.flatMap((c) => c.assets),
    }),
  );
  for (const { manifest: m, frames } of inputs) {
    const w = m.nativeResolution.width,
      h = m.nativeResolution.height,
      strip = blank(w * frames.length, h);
    for (let n = 0; n < frames.length; n++)
      for (let y = 0; y < h; y++)
        strip.data.set(
          frames[n].image.data.subarray(y * w * 4, (y + 1) * w * 4),
          (y * strip.width + n * w) * 4,
        );
    await save(`${out}/${m.id}.png`, encodePng(strip));
    await save(`${out}/${m.id}-idle.png`, encodePng(frames[0].image));
  }
  console.log(
    `${inputs.length} approved animations; ${inputs.reduce((n, a) => n + a.frames.length, 0)} authored frames; ${pages.length} 2048 atlas pages.`,
  );
}
