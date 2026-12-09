import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFile, unlink } from "node:fs/promises";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import optimized from "./assets/art/optimized-manifest.json";

const git = (...args: string[]) => {
  try {
    return execFileSync("git", args, { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
};
// The commit a build was made from, shown in the Chronicle so a player can
// name it in a report. The commit date keeps a rebuild of one commit identical.
const build = {
  sha: git("rev-parse", "--short=7", "HEAD") || "unknown",
  date: git("log", "-1", "--format=%cs") || "",
};
// Bundled dependencies lose their license comments when minified, so the
// notices travel with the site as plain text under legal/.
const legal: [source: string, served: string][] = [
  ["LICENSE", "LICENSE.txt"],
  ["ASSET_LICENSE.md", "ASSET_LICENSE.txt"],
  ["THIRD_PARTY_NOTICES.md", "THIRD_PARTY_NOTICES.txt"],
  ["THIRD_PARTY_LICENSES.txt", "THIRD_PARTY_LICENSES.txt"],
];

export default defineConfig({
  define: { __HEARTH_BUILD__: JSON.stringify(build) },
  plugins: [
    react(),
    {
      name: "legal-notices",
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const served = req.url?.match(/\/legal\/([A-Z_]+\.txt)$/)?.[1];
          const entry = legal.find(([, name]) => name === served);
          if (!entry) return next();
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
          res.end(await readFile(entry[0], "utf8"));
        });
      },
      async generateBundle() {
        for (const [source, served] of legal)
          this.emitFile({
            type: "asset",
            fileName: `legal/${served}`,
            source: await readFile(source, "utf8"),
          });
      },
    },
    {
      name: "reviewed-lossless-assets",
      enforce: "pre",
      transform(code, id) {
        if (id.endsWith(".css"))
          return code.replace(
            /\/art\/(?!optimized\/)([^"')\s]+)\.png/g,
            "/art/optimized/$1.webp",
          );
      },
      async buildStart() {
        for (const f of optimized.files) {
          const hash = createHash("sha256")
            .update(await readFile(f.output))
            .digest("hex");
          if (hash !== f.outputHash)
            throw Error(
              `Optimized asset changed: ${f.output}. Run art:optimize and inspect the result.`,
            );
        }
      },
      async closeBundle() {
        // Original approved PNGs are audit sources, never duplicate download payloads.
        for (const f of optimized.files)
          await unlink(f.source.replace(/^public\//, "dist/")).catch(
            (error: NodeJS.ErrnoException) => {
              if (error.code !== "ENOENT") throw error;
            },
          );
      },
    },
  ],
  base: process.env.VITE_BASE_PATH || "/",
  // Formatters can briefly truncate a file before rewriting it. Wait for the
  // write to settle so HMR never caches an empty module during development.
  server: {
    watch: { awaitWriteFinish: { stabilityThreshold: 150, pollInterval: 25 } },
  },
  build: {
    rollupOptions: {
      input: {
        game: "index.html",
        development: "updates/index.html",
        roadmap: "updates/roadmap/index.html",
        changes: "updates/changes/index.html",
      },
      output: {
        manualChunks: (id) =>
          id.includes("node_modules/three/") ? "three" : undefined,
      },
    },
  },
});
