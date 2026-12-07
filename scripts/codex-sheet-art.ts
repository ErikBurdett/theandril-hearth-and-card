/** Commissions one animation sprite sheet from the Codex CLI's built-in image
 * generator and retains the original with its actual generation record. It
 * never approves anything: cut the sheet with `animation-art.ts prepare`,
 * inspect every frame and approve exact hashes afterward.
 *
 *   node --import tsx scripts/codex-sheet-art.ts generate GROUP
 *
 * GROUP names `assets/art/source/animation/GROUP-prompt.txt`; the original is
 * kept as `GROUP-original.png` beside a `GROUP.generation.json` record. An
 * earlier original is never overwritten: move it aside as rejected evidence
 * first. Uses the signed-in Codex CLI (ChatGPT subscription quota), not an API
 * key. The generator's actual `revisedPrompt` must equal the prompt byte for byte. */
import { spawn } from "node:child_process";
import { copyFile, readFile, readdir, writeFile } from "node:fs/promises";
import { homedir, tmpdir } from "node:os";
import { decodePng, sha256 } from "../packages/art-pipeline/src/index";

const [command, group] = process.argv.slice(2);
const codexHome = process.env.CODEX_HOME ?? `${homedir()}/.codex`;
const dir = "assets/art/source/animation";

function runCodex(prompt: string): Promise<string> {
  const instruction = `Use your built-in image generation tool exactly once to create a single landscape image (3:2, 1536x1024) from the prompt below, passing the prompt text verbatim. Do not edit files, run shell commands or generate any other image. Reply only with the word done.\n\nPROMPT:\n${prompt}`;
  return new Promise((resolve, reject) => {
    const child = spawn(
      "codex",
      [
        "exec",
        "--skip-git-repo-check",
        "-s",
        "read-only",
        "-c",
        'model_reasoning_effort="low"',
        "--json",
        "-",
      ],
      { cwd: tmpdir(), stdio: ["pipe", "pipe", "ignore"] },
    );
    let out = "";
    child.stdout.on("data", (chunk) => (out += chunk));
    child.on("error", reject);
    child.on("close", (code) => {
      const thread = out
        .split("\n")
        .map((line) => {
          try {
            return JSON.parse(line);
          } catch {
            return null;
          }
        })
        .find((event) => event?.type === "thread.started")?.thread_id;
      if (code === 0 && thread) resolve(thread);
      else reject(Error(`codex exec exited ${code} without a thread`));
    });
    child.stdin.end(instruction);
  });
}

/** Reads the actual image-generation events from the Codex session log. */
async function generationsIn(thread: string) {
  const root = `${codexHome}/sessions`;
  const file = (await readdir(root, { recursive: true })).find((p) =>
    p.endsWith(`${thread}.jsonl`),
  );
  if (!file) throw Error(`No Codex session log for ${thread}`);
  return (await readFile(`${root}/${file}`, "utf8"))
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line))
    .filter(
      (e) =>
        e.type === "event_msg" &&
        e.payload?.type === "item_completed" &&
        e.payload.item?.kind === "image_gen.generation",
    )
    .map((e) => ({
      status: e.payload.item.status as string,
      savedPath: e.payload.item.savedPath as string,
      revisedPrompt: e.payload.item.revisedPrompt as string,
      transparentBackground: e.payload.item.transparentBackground as boolean,
    }));
}

if (command === "generate") {
  if (!group || !/^[a-z-]+$/.test(group)) throw Error("Name a sheet group.");
  const prompt = (await readFile(`${dir}/${group}-prompt.txt`, "utf8")).trim();
  const source = `${dir}/${group}-original.png`;
  if (
    await readFile(source).then(
      () => true,
      () => false,
    )
  )
    throw Error(`${source} exists; move it aside as rejected evidence first.`);
  const thread = await runCodex(prompt);
  const done = (await generationsIn(thread)).filter(
    (g) => g.status === "completed",
  );
  if (done.length !== 1)
    throw Error(`${group}: expected one generation, found ${done.length}`);
  const [g] = done;
  if (g.revisedPrompt.trim() !== prompt)
    throw Error(`${group}: the generator did not receive the exact prompt`);
  const bytes = await readFile(g.savedPath),
    image = decodePng(bytes);
  await copyFile(g.savedPath, source);
  const record = {
    group,
    provider: "codex-imagegen",
    model: "not-exposed-by-tool",
    prompt,
    revisedPromptMatchesPrompt: true,
    transparentBackground: g.transparentBackground,
    originalOutput: g.savedPath.split("/").pop(),
    codexThread: thread,
    size: `${image.width}x${image.height}`,
    sourceHash: sha256(bytes),
    source,
    review:
      "Candidate only; requires frame inspection and exact-hash approval.",
  };
  await writeFile(
    `${dir}/${group}.generation.json`,
    JSON.stringify(record, null, 2) + "\n",
  );
  console.log(JSON.stringify(record));
}
