import { describe, it, expect } from "vitest";
import {
  readLocalSave,
  writeLocalSave,
  BACKUP_KEY,
  UNREADABLE_KEY,
  SaveConflict,
  UnsavableLedger,
} from "./local-save";
import { createGame, SAVE_KEY } from "./game";
function memory() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
  };
}
describe("local ledger", () => {
  it("recovers the previous valid checkpoint and keeps the unreadable ledger aside instead of overwriting it", () => {
    const storage = memory(),
      game = createGame();
    const first = writeLocalSave(storage, game, null);
    game.gold -= 32;
    writeLocalSave(storage, game, first);
    expect(readLocalSave(storage).game.gold).toBe(game.gold);
    expect(storage.getItem(BACKUP_KEY)).toBe(first);
    storage.setItem(SAVE_KEY, "broken json");
    const recovered = readLocalSave(storage);
    expect(recovered.game.gold).toBe(game.gold + 32);
    expect(recovered.blocked).toBe(false);
    expect(recovered.unreadable).toBe("broken json");
    expect(storage.getItem(SAVE_KEY)).toBe("broken json");
    // The first autosave after recovery moves the unreadable ledger aside.
    const restored = writeLocalSave(storage, recovered.game, recovered.raw);
    expect(storage.getItem(BACKUP_KEY)).toBe(first);
    expect(storage.getItem(UNREADABLE_KEY)).toBe("broken json");
    expect(readLocalSave(storage).raw).toBe(restored);
  });
  it("rejects stale tabs without modifying either copy", () => {
    const storage = memory(),
      game = createGame();
    const first = writeLocalSave(storage, game, null);
    game.gold -= 20;
    const second = writeLocalSave(storage, game, first);
    expect(() => writeLocalSave(storage, createGame(), first)).toThrow(
      SaveConflict,
    );
    expect(storage.getItem(SAVE_KEY)).toBe(second);
    expect(storage.getItem(BACKUP_KEY)).toBe(first);
    // A tab that would write exactly what another tab already wrote agrees with it.
    expect(writeLocalSave(storage, game, first)).toBe(second);
    // A state the next load would reject is never written over a good ledger.
    expect(() =>
      writeLocalSave(storage, { ...game, gold: Number.NaN }, second),
    ).toThrow(UnsavableLedger);
    expect(storage.getItem(SAVE_KEY)).toBe(second);
    expect(storage.getItem(BACKUP_KEY)).toBe(first);
  });
  it("reports unavailable storage and preserves unreadable ledgers", () => {
    expect(
      readLocalSave({
        getItem() {
          throw Error("blocked");
        },
      }).blocked,
    ).toBe(true);
    const storage = memory();
    storage.setItem(SAVE_KEY, "invalid");
    const unread = readLocalSave(storage);
    expect(unread.blocked).toBe(true);
    expect(unread.unreadable).toBe("invalid");
    expect(storage.getItem(SAVE_KEY)).toBe("invalid");
    expect(() =>
      writeLocalSave(
        {
          ...storage,
          setItem() {
            throw Error("quota");
          },
        },
        createGame(),
        "invalid",
      ),
    ).toThrow("quota");
    expect(storage.getItem(SAVE_KEY)).toBe("invalid");
    // A full store that refuses the recovery copy still takes the primary save.
    const full = memory(),
      game = createGame();
    const first = writeLocalSave(full, game, null);
    game.gold -= 5;
    const second = writeLocalSave(
      {
        ...full,
        setItem(key: string, value: string) {
          if (key === BACKUP_KEY) throw Error("quota");
          full.setItem(key, value);
        },
      },
      game,
      first,
    );
    expect(full.getItem(SAVE_KEY)).toBe(second);
  });
});
