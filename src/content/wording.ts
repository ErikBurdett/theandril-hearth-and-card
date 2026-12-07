import type { Keyword } from "./catalog";
/** Player-facing vocabulary. Stable engine keys remain compatible with saved games. */
export const skillNames: Record<string, string> = {
  flying: "Skyborne",
  haste: "Quickstep",
  vigilance: "Steadfast",
  lifelink: "Hearthbond",
  deathtouch: "Doommarked",
  trample: "Overrun",
  reach: "Highguard",
  rootfast: "Rootfast",
  daunt: "Daunt",
};
export function tableWords(text: string): string {
  const words: Record<string, string> = {
    ...skillNames,
    tapped: "exhausted",
    untapped: "ready",
    tap: "exhaust",
    loyalty: "devotion",
    "summoning sickness": "arrival fatigue",
  };
  return text
    .replace(/^reach\b|(?<=\bor )reach\b|(?<=\/)reach\b/gi, "Highguard")
    .replace(
      /summoning sickness|\b(?:rootfast|daunt|flying|haste|vigilance|lifelink|deathtouch|trample|untapped|tapped|tap|loyalty)\b/gi,
      (word) => words[word.toLowerCase()] ?? word,
    );
}
export const skillReminders: Record<Keyword, string> = {
  flying: "Only Skyborne or Highguard companions can block this attacker.",
  haste: "May attack on the turn it arrives.",
  vigilance: "Stays ready when it attacks.",
  lifelink: "Its combat damage restores health to its own hearth.",
  deathtouch: "One point of its combat damage is enough to defeat a companion.",
  trample:
    "After assigning enough damage to defeat its blockers, it deals the rest to the hearth or Hero it attacked.",
  reach: "May block Skyborne attackers.",
  rootfast: "A spell or Hero ability cannot return this companion to hand.",
  daunt: "Companions with power 1 or less cannot block it.",
};
export const skillGuide =
  Object.entries(skillReminders)
    .map(([key, reminder]) => `${skillNames[key]}: ${reminder}`)
    .join(" ") +
  " Welcome: gain life when another friendly companion arrives. Recordwork: draw for the first friendly artifact arriving each turn. Binding: skips the next ready step; Renew removes it.";
