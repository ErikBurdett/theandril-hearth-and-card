import { createGame, decodeSave, SAVE_KEY, type Game } from "./game";
export const BACKUP_KEY = `${SAVE_KEY}-recovery`;
/** A ledger this build could not read is moved here instead of being overwritten. */
export const UNREADABLE_KEY = `${SAVE_KEY}-unreadable`;
export class SaveConflict extends Error {}
/** The session's own state failed the save check; the stored ledger is left as it was. */
export class UnsavableLedger extends Error {}
type Reader = Pick<Storage, "getItem">;
type Writer = Pick<Storage, "getItem" | "setItem">;
/** The last ledger text known to decode, so a steady autosave decodes once per write. */
let verified: string | null = null;
function decodes(raw: string) {
  if (raw === verified) return true;
  try {
    decodeSave(raw);
    verified = raw;
    return true;
  } catch {
    return false;
  }
}
/**
 * `unreadable` holds a primary ledger this build could not decode, so the
 * player can export it before anything is written over it.
 */
export function readLocalSave(storage: Reader) {
  let raw: string | null = null;
  try {
    raw = storage.getItem(SAVE_KEY);
    if (raw) {
      try {
        const game = decodeSave(raw);
        verified = raw;
        return { game, raw, error: "", blocked: false, unreadable: null };
      } catch {
        const backup = storage.getItem(BACKUP_KEY);
        if (backup)
          return {
            game: decodeSave(backup),
            raw,
            error:
              "Recovered your previous local checkpoint. The newer ledger is kept aside: export it from the Ledger.",
            blocked: false,
            unreadable: raw,
          };
        throw Error("Unreadable ledger");
      }
    }
    return {
      game: createGame(),
      raw,
      error: "",
      blocked: false,
      unreadable: null,
    };
  } catch {
    return {
      game: createGame(),
      raw,
      error:
        "Your local ledger could not be read. Saving is paused to preserve it. Open the Ledger to export or import a backup.",
      blocked: true,
      unreadable: raw,
    };
  }
}
/** Compare before writing so stale tabs cannot silently replace another session. */
export function writeLocalSave(
  storage: Writer,
  game: Game,
  expected: string | null,
  replace = false,
) {
  const current = storage.getItem(SAVE_KEY);
  const raw = JSON.stringify(game);
  // Another tab that already wrote these exact bytes is agreement, not a conflict.
  if (current === raw) return raw;
  if (!replace && current !== expected)
    throw new SaveConflict(
      "Another tab changed this ledger. Reload to continue from its progress, or export this session first.",
    );
  // Never trade a loadable ledger for one the next load would reject.
  if (!decodes(raw))
    throw new UnsavableLedger(
      "This session failed the save check, so your last saved ledger was kept. Export this session from the Ledger and report the problem.",
    );
  if (current) {
    if (decodes(current)) {
      try {
        storage.setItem(BACKUP_KEY, current);
      } catch {
        // A full store keeps the older checkpoint; the primary write still runs.
      }
    } else storage.setItem(UNREADABLE_KEY, current);
  }
  storage.setItem(SAVE_KEY, raw);
  return raw;
}
