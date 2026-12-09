import { it, expect } from "vitest";
import {
  cards,
  cardById,
  setById,
  isResource,
  copyLimit,
  PACK_SIZE,
  type Card,
} from "../content/catalog";
import { cardLore } from "../content/lore";
import { collectorNotes } from "../content/collector-notes";
import { unwrittenRecipes, unwrittenSet } from "../content/unwritten-world";
import { createGame, applyCommand, decodeSave } from "./game";
import {
  battleCommand,
  canBlock,
  createBattle,
  presetDeck,
  presets,
  zeroMana,
  type Battle,
  type Permanent,
} from "./battle";
import { autoplayCommand } from "./autoplay";

const pool = cards.filter((c) => c.setId === "unwritten-world");
const count = (list: Card[], key: (c: Card) => string) =>
  list.reduce<Record<string, number>>(
    (a, c) => ((a[key(c)] = (a[key(c)] ?? 0) + 1), a),
    {},
  );

it("adds The Unwritten World as a fourteenth 80-card volume from Book chapter I", () => {
  expect(setById["unwritten-world"]).toBe(unwrittenSet);
  expect(unwrittenSet.release).toBe(14);
  expect(pool.map((c) => c.number)).toEqual(
    Array.from({ length: 80 }, (_, i) => i + 1),
  );
  expect(count(pool, (c) => c.type)).toEqual({
    Creature: 30,
    Instant: 12,
    Sorcery: 10,
    Artifact: 7,
    Enchantment: 6,
    Hero: 5,
    "Basic Resource": 6,
    "Special Resource": 4,
  });
  expect(count(pool, (c) => c.rarity)).toEqual({
    common: 33,
    uncommon: 26,
    rare: 16,
    mythic: 5,
  });
  // Ember/Grave had one historical volume and one prepared recipe before this.
  expect(
    Object.keys(
      count(
        pool.filter((c) => !isResource(c)),
        (c) => c.color,
      ),
    ),
  ).toEqual(["ember", "grave"]);
  for (const [from, to, tradition] of [
    [1, 22, "Flame"],
    [23, 44, "Spirit"],
    [45, 66, "Stone"],
  ] as const)
    expect(
      pool
        .filter((c) => c.number >= from && c.number <= to)
        .every((c) => c.tradition === tradition),
    ).toBe(true);
  // The Book does not name the Void in charity; no card carries it.
  expect(pool.some((c) => c.tradition === "Void")).toBe(false);
  for (const c of pool) {
    expect(c.rules, c.id).not.toMatch(/undefined|NaN/);
    expect(c.flavor.length, c.id).toBeGreaterThan(60);
    expect(cardLore(c).flavor, c.id).toBe(c.flavor);
    expect(cardLore(c).chapter).toBe("I. The Unwritten World");
    if (c.type === "Hero") expect(c.abilities).toHaveLength(3);
    if (!isResource(c)) expect(c.colored).toBeLessThanOrEqual(c.cost);
  }
  expect(
    Object.keys(collectorNotes).filter((id) =>
      id.startsWith("unwritten-world."),
    ),
  ).toHaveLength(4);
  expect(new Set(cards.map((c) => c.name.toLowerCase())).size).toBe(
    cards.length,
  );
});

const permanent = (cardId: string, uid: number): Permanent => ({
  cardId,
  uid,
  tapped: false,
  entered: 1,
  damage: 0,
  counters: 0,
  boost: 0,
  loyalty: 4,
  used: 0,
});
function table(): Battle {
  const b = createBattle(presetDeck(), presetDeck(), "Unwritten test");
  b.turn = 5;
  b.timed = false;
  b.nextId = 500;
  b.player.hand = [];
  b.enemy.hand = [];
  b.player.mana = zeroMana();
  b.enemy.mana = zeroMana();
  return b;
}

it("executes the old-and-owed line: Daunt, Doommarked blocks, Overrun and Mourning", () => {
  const b = table();
  b.player.board = [permanent("unwritten-world.54", 201)]; // Giant, Daunt and Overrun
  b.enemy.board = [
    permanent("unwritten-world.50", 301), // Mist-wader, Doommarked
    permanent("unwritten-world.23", 302), // Barrow-path Sweeper, Mourning
  ];
  const [giant] = b.player.board,
    [wader, sweeper] = b.enemy.board;
  // Daunt: the 1-power sweeper cannot block the giant; the wader can.
  expect(canBlock(b, giant, sweeper)).toBe(false);
  expect(canBlock(b, giant, wader)).toBe(true);
  b.phase = "block";
  b.combat = [
    { uid: 201, hero: null, blocker: 301, blockers: [301], blocked: true },
  ];
  battleCommand(b, { type: "damage" });
  // The Doommarked wader fells the giant; Overrun carries 5 − 3 past it.
  expect(b.player.board).toEqual([]);
  expect(b.enemy.board.map((p) => p.uid)).toEqual([302]);
  expect(b.enemy.hp).toBe(18);
  // The sweeper mourns the wader, and the drain waits for a response.
  expect(b.stack.map((s) => [s.owner, s.trigger])).toEqual([
    ["enemy", "mourning"],
  ]);
  expect(b.player.hp).toBe(20);
  battleCommand(b, { type: "pass" });
  expect(b.player.hp).toBe(19);
});

it("offers two ordinary-card recipes that prepare from owned copies, open deterministic boosters and finish AI duels", () => {
  expect(unwrittenRecipes.map((r) => r.id)).toEqual([
    "owed-to-the-dead",
    "where-giants-walk",
  ]);
  for (const recipe of unwrittenRecipes) {
    expect(presets.some((p) => p.id === recipe.id)).toBe(true);
    const deck = presetDeck(recipe.id);
    expect(deck).toHaveLength(100);
    expect(deck.filter((id) => isResource(cardById[id]))).toHaveLength(40);
    expect(deck.every((id) => recipe.colors.includes(cardById[id].color))).toBe(
      true,
    );
    expect(deck.every((id) => cardById[id].rarity !== "mythic")).toBe(true);
    expect(new Set(deck.map((id) => cardById[id].setId))).toEqual(
      new Set(recipe.sets),
    );
    const game = createGame(),
      before = structuredClone(game);
    expect(() =>
      applyCommand(game, { type: "preset", preset: recipe.id }),
    ).toThrow();
    expect(game).toEqual(before);
    for (const id of new Set(deck)) {
      const copies = deck.filter((c) => c === id).length;
      expect(copies).toBeLessThanOrEqual(copyLimit(cardById[id]));
      game.collection[id] = copies;
    }
    const prepared = applyCommand(game, { type: "preset", preset: recipe.id });
    expect(prepared.deck).toEqual(deck);
    expect(decodeSave(JSON.stringify(prepared)).deck).toEqual(deck);
    for (const seat of ["player", "enemy"] as const) {
      const [mine, theirs] =
        seat === "player"
          ? [recipe.id, "fellowship"]
          : ["fellowship", recipe.id];
      const run = () => {
        const b = createBattle(presetDeck(mine), presetDeck(theirs), "Rival");
        for (let step = 0; step < 5000 && b.result === "playing"; step++)
          battleCommand(b, autoplayCommand(b));
        return b;
      };
      const first = run();
      expect(first.result, `${recipe.id} as ${seat}`).not.toBe("playing");
      expect(run().log).toEqual(first.log);
    }
  }
  let game = createGame(1);
  game.products["unwritten-world"].stock = 400;
  const replay = applyCommand(structuredClone(game), {
    type: "open-pack",
    setId: "unwritten-world",
  });
  const seen = new Set<string>();
  for (let i = 0; i < 400; i++) {
    game = applyCommand(game, { type: "open-pack", setId: "unwritten-world" });
    if (i === 0) expect(game.lastPack).toEqual(replay.lastPack);
    expect(game.lastPack).toHaveLength(PACK_SIZE);
    expect(game.lastPack.every((id) => id.startsWith("unwritten-world."))).toBe(
      true,
    );
    for (const id of game.lastPack) seen.add(id);
  }
  expect(seen.size).toBe(80);
  expect(game.products["unwritten-world"].stock).toBe(0);
});
