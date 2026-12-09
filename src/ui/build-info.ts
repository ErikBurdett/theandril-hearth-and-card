declare const __HEARTH_BUILD__: { sha: string; date: string } | undefined;

/** The commit this build was made from; Vite defines it, tests may not. */
export const buildInfo =
  typeof __HEARTH_BUILD__ === "undefined"
    ? { sha: "development", date: "" }
    : __HEARTH_BUILD__;

export const repositoryUrl =
  "https://github.com/ErikBurdett/theandril-hearth-and-card";
