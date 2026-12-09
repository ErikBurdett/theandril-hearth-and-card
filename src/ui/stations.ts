/** The six stations the dock opens: the name the panels and code use, the
 * dock's visible label, and the number key that opens it. */
export const dockStations = [
  { name: "Stockroom", label: "Counter", key: "1" },
  { name: "Card collection", label: "Grimoire", key: "2" },
  { name: "Booster packs", label: "Boosters", key: "3" },
  { name: "Duel table", label: "Card table", key: "4" },
  { name: "Hospitality", label: "Tavern", key: "5" },
  { name: "Chronicle", label: "Ledger", key: "" },
] as const;

/** A dock button's accessible name begins with the label it shows, so a
 * voice-control user can say what they see (WCAG 2.5.3), then says where it
 * leads. */
export function stationButtonName(name: string) {
  const station = dockStations.find((s) => s.name === name);
  if (!station) throw Error(`No dock station named ${name}`);
  return `${station.label}, ${station.name.toLowerCase()}`;
}
