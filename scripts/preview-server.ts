import { spawn } from "node:child_process";

/**
 * Starts `vite preview` for the production build in its own process group, and
 * stops the whole group (npx, npm and vite) when the script exits, fails or is
 * interrupted. Killing only the npx process can leave vite listening.
 */
export function startPreview(port: number, base: string) {
  const server = spawn(
    "npx",
    [
      "vite",
      "preview",
      "--host",
      "127.0.0.1",
      "--port",
      String(port),
      "--base",
      base,
    ],
    { stdio: "ignore", detached: true },
  );
  let stopped = false;
  const stop = () => {
    if (stopped || server.pid === undefined) return;
    stopped = true;
    try {
      process.kill(-server.pid, "SIGTERM");
    } catch {
      // The group has already exited.
    }
  };
  process.once("exit", stop);
  for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"] as const)
    process.once(signal, () => {
      stop();
      process.exit(1);
    });
  return { stop };
}
