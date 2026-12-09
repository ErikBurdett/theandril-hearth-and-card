export const repository =
  "https://github.com/ErikBurdett/theandril-hearth-and-card";
export const reviewedOn = "2026-12-09";
export const baseline = "841cd943c49ea136479fa8bc9f45411322c54c62";
export const statuses = ["completed", "in-progress", "pending"] as const;
export type Status = (typeof statuses)[number];
export const statusLabel: Record<Status, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  pending: "Pending",
};
export const phases = [
  {
    id: "next",
    title: "01 · Next development priorities",
    description:
      "Build on the working duel and tavern. The order below is the proposed sequence; there are no promised dates.",
  },
  {
    id: "foundation",
    title: "02 · Playable foundation",
    description:
      "Checked items describe specific behavior available in the demo. They do not certify the whole game for 1.0.",
  },
  {
    id: "release",
    title: "03 · Before calling it 1.0",
    description:
      "Acceptance work for a polished single-player release. These checks remain open even when an individual feature works.",
  },
  {
    id: "later",
    title: "04 · Later ideas and scope decisions",
    description:
      "Proposed extensions, outside the current demo commitment. Pending here does not make an idea a required 1.0 feature.",
  },
] as const;
export type Phase = (typeof phases)[number]["id"];
export type RoadmapItem = {
  id: string;
  phase: Phase;
  title: string;
  status: Status;
  current: string;
  acceptance: string;
  evidence: string[];
  sourceRef?: string;
};
export const roadmap: RoadmapItem[] = [
  {
    id: "the-quiet",
    phase: "foundation",
    title: "Add The Quiet, a thirteenth 80-card volume",
    status: "completed",
    sourceRef: "main",
    current:
      "Release 13 adds 80 Ember/Grove cards for RR 2311–2313 (Book chapter VII), each with an individually reviewed painting, plus two ordinary-card recipes and empty-shelf save migration: 13 sets, 1,040 cards and 28 prepared recipes. Every card's text passes a cached TypeSafe gate for lore boundaries, paintability and name confusion.",
    acceptance:
      "Delivered: 80 individually reviewed paintings, cached text judgments, two collectable recipes and empty-shelf migration pass the rules, browser and production-path checks; the provenance archive is published as art-the-quiet-v1; the merged revision is deployed and the live site serves the set with byte-identical artwork. Human balance remains a separate release gate.",
    evidence: [
      "docs/THE_QUIET.md",
      "src/content/the-quiet.ts",
      "src/sim/the-quiet.test.ts",
      "scripts/card-judgments.ts",
      "assets/art/judgments/the-quiet.json",
      "docs/reports/the-quiet-balance.json",
    ],
  },
  {
    id: "the-unwritten-world",
    phase: "foundation",
    title: "Add The Unwritten World, a fourteenth 80-card volume",
    status: "completed",
    sourceRef: "main",
    current:
      "Release 14 adds 80 Ember/Grave cards set before RR 1 (Book chapter I, the one chapter no set had used), each with an individually reviewed painting, plus two ordinary-card recipes, two new guests to pilot them and empty-shelf save migration: 14 sets, 1,120 cards, 30 prepared recipes and forty-three guests. The three tellings of the beginning stay tellings; cards show people telling them, never the world being made. Every card's text passes the cached TypeSafe gate.",
    acceptance:
      "Delivered: 80 individually reviewed paintings, cached text judgments with no blocking flag, two collectable recipes measured from both seats, two guests with reviewed walking sprites, and empty-shelf migration of every published save pass the rules, browser and production-path checks. Deployed from the stacked branch feat/the-unwritten-world; merging into main and publishing the provenance archive art-unwritten-world-v1 remain the owner's actions. Human balance remains a separate release gate.",
    evidence: [
      "docs/THE_UNWRITTEN_WORLD.md",
      "src/content/unwritten-world.ts",
      "src/sim/unwritten-world.test.ts",
      "assets/art/judgments/unwritten-world.json",
      "docs/reports/unwritten-world-balance.json",
      "tests/browser/the-quiet.spec.ts",
    ],
  },
  {
    id: "living-cultures-full-sets",
    phase: "foundation",
    title: "Expand the Living Cultures to four complete 80-card sets",
    status: "completed",
    sourceRef: "53f750128d742a6edcf462fbf7441b81a9925e95",
    current:
      "224 additional cards and four ordinary-card recipes complete the four 80-card Living Cultures sets. All 960 paintings are individually reviewed and optimized. Every set has 33 common, 26 uncommon, 16 rare and five mythic cards.",
    acceptance:
      "Delivered: the original 736 definitions, twenty-two recipes and saved receipts are preserved; 960 distinct paintings pass exact review; all 45 gameplay scenarios and four production-path checks pass. Broader human balance remains a separate release gate.",
    evidence: [
      "src/content/living-expansion.ts",
      "src/sim/full-living-sets.test.ts",
      "scripts/living-cultures-balance.ts",
      "docs/development/LIVING_CULTURES_80_VERIFICATION.md",
      "assets/art/reviews/living-cultures-80-review.json",
    ],
  },
  {
    id: "living-cultures",
    phase: "foundation",
    title: "Bring all twenty-four cultures to the card table",
    status: "completed",
    sourceRef: "b039bd3018bddcf4efd9ad4f6d0723ef38992515",
    current:
      "Twelve additional cultures have six authored cards each in four 24-card folios, with individual paintings, four collection recipes and empty-shelf save migration. The original 640 card definitions and eighteen recipes are preserved.",
    acceptance:
      "Delivered: all twelve added cultures, 96 exact-reviewed paintings, collection recipes, pack orders and old-save continuation pass rules, desktop/mobile and production-path checks. Long-term human balance remains a separate release gate.",
    evidence: [
      "docs/LIVING_CULTURES.md",
      "src/content/living-cultures.ts",
      "src/sim/living-cultures.test.ts",
      "tests/browser/living-cultures.spec.ts",
      "docs/development/LIVING_CULTURES_VERIFICATION.md",
    ],
  },
  {
    id: "battle-rules",
    sourceRef: "main",
    phase: "next",
    title: "Finish the deeper duel rules",
    status: "completed",
    current:
      "Saved assisted/Full control priority, consecutive passes, payment previews, cleanup choices and drawn results are implemented. Each attacker now chooses its own destination, any number of blockers may share an attacker, the attacking player orders damage among them, Overrun spills past every blocker's lethal share, and rivals gang-block and order damage from the public table. Older saves with single blockers load as one-entry lists. Automatic triggers (Gather, Fellowship lifegain, Spellcraft, Welcome, Recordwork, Mourning) now wait on the stack with a response window: the triggers one event wakes share one item, the active player's wait first so the other side's resolve first, they cannot be countered, and a trigger fades for every source that left the table before it resolved. Rivals shield a lethal Mourning drain and otherwise let triggers resolve; the keeper's autoplay passes them. Reviewed 2026-11-01: a Mourning drain spends a shield first like every other hearth damage, Welcome heals once per watcher, a Recordwork watcher is spent when its draw happens, lifelink gains queue the active side's Fellowship trigger first, and the combat preview resolves queued triggers as if nobody responded. Four companions can aim their printed arrival damage. Three foundation First Keepers have distinct middle abilities, and the casting ribbon and stack show the effect and its actual target.",
    acceptance:
      "Delivered: per-attacker destinations, ordered multiple blockers, queued trigger timing with a response window, save/reload continuity and the same rules on both seats, verified in simulation and Chromium.",
    evidence: [
      "src/sim/battle.ts",
      "src/ui/battle-card-text.ts",
      "src/sim/battle.test.ts",
      "docs/screenshots/keeper-ability-stack-390.png",
      "src/sim/combat-rules.test.ts",
      "tests/browser/combat-rules.spec.ts",
      "docs/CARD_RULES.md",
    ],
  },
  {
    id: "rival-decisions",
    sourceRef: "main",
    phase: "next",
    title: "Give rivals distinct tactical decisions",
    status: "completed",
    current:
      "Every guest pilots their recipe with one of six public personalities: aggressive, defensive, reactive, recursive, evasive or Hero-minded. Personalities change casting priority, removal timing, held response mana, protection tricks, counter thresholds, attack risk, blocking, gang blocks, Hero abilities and attack destinations; all of them swing when the public table shows lethal. A duel without a recognizable guest is piloted in the style its deck suggests, as the keeper's autoplay is. Rivals take the keeper's one free opening redraw, cast again in a second main phase after combat and put away their costliest cards at cleanup (2026-10-31). The duel welcome names the tactics, and the loser of the last meeting opens the next one. Reviewed 2026-11-01: no pilot sends more attackers at a Hero than its loyalty needs, since damage past loyalty is lost.",
    acceptance:
      "Delivered: six personalities on the forty-three-guest roster, which covers every prepared recipe and gives eleven recipes a second pilot with another personality (each measured from the rival's seat), scenario tests for removal timing, held counter mana, protection, lethal attacks, useful and gang blocks, evasion and Hero use, a hidden-information test that swaps the keeper's hand and library without changing any rival decision, and tests for the rival's second main phase, costliest-card discard and opening redraw. Limits: personalities use heuristics, not search, and do not bluff or evaluate every instant-speed trick.",
    evidence: [
      "src/sim/battle.ts",
      "src/content/tavern.ts",
      "src/sim/rival-profiles.test.ts",
      "tests/browser/combat-rules.spec.ts",
    ],
  },
  {
    id: "duel-tutorials",
    sourceRef: "main",
    phase: "next",
    title: "Teach casting, responses and blocking",
    status: "in-progress",
    current:
      "Four replayable borrowed-card lessons teach resource payment, counterspells, blocking and targeted protection through the same battle engine, and a free practice duel lets the keeper borrow any of the 30 recipes against any guest with no reward, record or recipe unlock. The protection lesson compares two targets, survives incoming damage and clears a temporary bonus at turn end. Checkpoints and checkmarks survive reload and JSON backup without changing rival rewards or ownership. Completing a lesson now offers the first unlearned lesson, or the borrowed recipe selector once all four are learned.",
    acceptance:
      "Delivered: deterministic lesson checkpoints, legal mana/stack/combat actions, target-dependent mistakes, temporary protection/cleanup, replay/exit, reward isolation, free borrowed-recipe practice duels and desktop/phone controls. Existing three-lesson saves retain their checkpoints and checkmarks. Still open: observed first-time players finishing without coaching.",
    evidence: [
      "src/sim/practice-duel.test.ts",
      "src/sim/practice.ts",
      "src/sim/practice.test.ts",
      "src/ui/PracticeTable.tsx",
      "tests/browser/practice.spec.ts",
      "tests/browser/protection-practice.spec.ts",
      "docs/screenshots/practice-protection-complete-390.png",
      "src/ui/KeeperJourney.tsx",
      "docs/BATTLE_POLISH_PROPOSAL.md",
    ],
  },
  {
    id: "rival-stories",
    sourceRef: "main",
    phase: "next",
    title: "Make rematches tell a story",
    status: "completed",
    current:
      "Each guest keeps a saved win/loss/draw/concession record and latest meeting receipt, including up to five public combat, spell/ability or empty-library moments. The guestbook speaks in the guest's own voice with an original line chosen by the record (first meeting, after their win, after their loss, after a draw), names their tactical personality and explains how a keeper can play against it. Rematches retain the guest, and the loser of the last meeting opens the next duel.",
    acceptance:
      "Delivered: stable guest IDs, one-time settlement, reload/JSON backup continuity, ownership-gated recipe preparation, bounded public-outcome recaps, one hundred twenty original rivalry lines, per-personality counterplay guidance and desktop/phone controls. Limits: lines are fixed per outcome rather than generated from the duel, recaps describe observed exchanges rather than a full replay, and passive upkeep and activation costs are not separately summarized.",
    evidence: [
      "src/ui/RivalRecord.tsx",
      "tests/browser/combat-rules.spec.ts",
      "src/content/tavern.ts",
      "src/sim/guest-recipes.test.ts",
      "src/sim/rivals.ts",
      "src/sim/rivals.test.ts",
      "src/sim/battle-moments.ts",
      "src/sim/battle-moments.test.ts",
      "src/ui/BattleMoments.tsx",
      "tests/browser/rivals.spec.ts",
      "tests/browser/battle-moments.spec.ts",
      "docs/BATTLE_POLISH_PROPOSAL.md",
    ],
  },
  {
    id: "atmosphere",
    sourceRef: "main",
    phase: "next",
    title: "Finish battle feedback and tavern atmosphere",
    status: "in-progress",
    current:
      "Card motion, public-event highlights and reduced motion exist. The opt-in tavern soundscape is synthesized in the browser: distinct cues for payment, arrivals, casts, responses, counters, resolutions, combat, hearth damage, healing, fallen companions, turns and the outcome, a hearth layer of low fire and crackles, and a room layer of slow murmur with an occasional cup set down, each with its own volume, available from the tavern menu and Table options and kept as a device preference. Authored action motion is derived from the public events after each command (src/ui/action-cues.ts): the paid resource settles, a trigger's sources lift with a ring as it wakes, attackers strike toward the opponent and blockers parry, a hearth or Hero that took damage shakes and a healed hearth brightens, a cast or response rises onto the stack, and the outcome recap enters; every sequence is short, settles to rest and is skipped under reduced motion. A listening and viewing review on real speakers and phones remains the owner's.",
    acceptance:
      "Make payment, response, impact and outcome sequences legible; add reviewed ambience and sound controls. Fast/reduced motion and muted audio must preserve identical game outcomes. Delivered: the soundscape and controls, cue derivation from public events and table changes only, a device preference outside the save, and a Chromium scenario that plays a turn with sounds on. Delivered 2026-10-30: authored action motion for payment, trigger, strike, parry, impact, heal, cast, response and outcome, named by the cue module and animated only in the stylesheet. Still open: a listening and viewing review on real speakers and phones.",
    evidence: [
      "src/ui/soundscape.ts",
      "src/ui/SoundControls.tsx",
      "src/ui/soundscape.test.ts",
      "tests/browser/sound.spec.ts",
      "src/ui/BattlePresentation.tsx",
      "src/ui/motion-table.css",
      "src/ui/action-cues.ts",
      "src/ui/action-cues.test.ts",
      "src/ui/action-motion.css",
      "docs/BATTLE_POLISH_PROPOSAL.md",
    ],
  },
  {
    id: "shop-loop",
    phase: "foundation",
    title: "Run the card shop",
    status: "completed",
    current:
      "Order wholesale stock, set pack prices, fill shelves and serve browsing visitors at checkout. Transactions earn crowns and renown; orders arrive after three open-shop bells.",
    acceptance:
      "Delivered: paid orders, capacity checks, delivery, checkout and saved inventory follow authoritative simulation commands.",
    evidence: [
      "src/sim/game.ts",
      "src/sim/game.test.ts",
      "tests/browser/game.spec.ts",
    ],
  },
  {
    id: "collecting",
    sourceRef: "53f750128d742a6edcf462fbf7441b81a9925e95",
    phase: "foundation",
    title: "Open packs, collect and bind special editions",
    status: "completed",
    current:
      "Twelve 80-card sets contain 960 cards: eight historical expansions and four Living Cultures sets. Fourteen-card packs include a rare-or-mythic slot and a foil; bulk opening, haul receipts, spare sales and five-copy Illuminated crafting are playable.",
    acceptance:
      "Delivered: seeded single/bulk equivalence, holdings conservation and saved receipts. Illuminated is a frame treatment, not a second illustration.",
    evidence: [
      "src/content/catalog.ts",
      "src/ui/BulkOpening.tsx",
      "src/sim/game.test.ts",
    ],
  },
  {
    id: "card-art",
    sourceRef: "53f750128d742a6edcf462fbf7441b81a9925e95",
    phase: "foundation",
    title: "Illustrate the complete card catalogue",
    status: "completed",
    current:
      "All 960 cards have individual reviewed 256×384 full-art exports, displayed as whole paintings in the binder, packs and duel.",
    acceptance:
      "Delivered: distinct source/pixel hashes and exact approvals in the retained coverage report. Individual artwork does not mean every card has a unique mechanic or certified balance.",
    evidence: [
      "docs/reports/card-art-coverage.json",
      "tests/card-art.test.ts",
      "src/ui/CardView.tsx",
    ],
  },
  {
    id: "deck-shelf",
    sourceRef: "53f750128d742a6edcf462fbf7441b81a9925e95",
    phase: "foundation",
    title: "Build decks and earn guest recipes",
    status: "completed",
    current:
      "Construct 100-card decks, keep twelve named deck books and discover thirty prepared recipes. Six of forty-three visitors teach a recipe on first victory; ownership still gates preparation.",
    acceptance:
      "Delivered: deck validation, ownership checks, saved books and once-only challenge unlocks. Forty-three visitors each have their own reviewed walking sprite (2026-12-09).",
    evidence: [
      "src/ui/DeckShelf.tsx",
      "src/sim/guest-recipes.test.ts",
      "src/content/tavern.ts",
    ],
  },
  {
    id: "duel-foundation",
    phase: "foundation",
    title: "Play a complete single-player duel",
    status: "completed",
    current:
      "Colored resources, a spell stack, creatures, Heroes, attacks, blocks, a pausable decision clock and friendly AI form a playable 20-health duel. Confirmed targets and payment previews support deliberate casting.",
    acceptance:
      "Delivered: supported rules and battle decisions round-trip through saves. Remaining combat and trigger simplifications are tracked separately above.",
    evidence: [
      "docs/CARD_RULES.md",
      "src/sim/battle.test.ts",
      "tests/browser/battle-experience.spec.ts",
    ],
  },
  {
    id: "autoplay",
    phase: "foundation",
    title: "Watch a duel and take over",
    status: "completed",
    current:
      "Erilian can autoplay at the tavern table while a movable watch window shows the battle. Take control or resume autoplay during the same duel.",
    acceptance:
      "Delivered: legal decisions, save/stack continuity and once-only duel rewards. Since 2026-10-31 the pilot uses the rivals' scored planners in the style its recipe suggests (the free redraw on a poor opening hand, held responses, scored casts, valued Hero abilities, Hero-aimed attacks); it is a public-table heuristic, not search, and not an expert balance judge.",
    evidence: [
      "src/sim/autoplay.ts",
      "src/sim/autoplay.test.ts",
      "src/ui/AutoBattle.tsx",
    ],
  },
  {
    id: "hospitality",
    phase: "foundation",
    title: "Expand the tavern, cook and brew",
    status: "completed",
    current:
      "Unlock illustrated dining/bar wings and equipment, buy twelve ingredients, prepare fifteen recipes and learn six skills. Brewing advances overnight in the visible browser; guests buy completed servings.",
    acceptance:
      "Delivered: upgrades, reserved capacity, production and serving transactions persist. The 38-bell day and 10-bell night support automatic hours; no offline progress is implemented.",
    evidence: [
      "src/content/hospitality.ts",
      "src/sim/hospitality.test.ts",
      "tests/browser/hospitality.spec.ts",
    ],
  },
  {
    id: "keeper-progression",
    phase: "foundation",
    title: "Follow the keeper's chapters and missions",
    status: "completed",
    current:
      "Four introductory chapters pay once-only rewards. Keeper XP, repeatable mission branches and artisan batch goals provide ongoing objectives.",
    acceptance:
      "Delivered: progress follows completed simulation events; rewards and claimed chapters survive reload without duplicate payouts.",
    evidence: [
      "src/content/milestones.ts",
      "src/sim/progression.test.ts",
      "tests/browser/progression.spec.ts",
    ],
  },
  {
    id: "local-saves",
    phase: "foundation",
    title: "Protect the local ledger",
    status: "completed",
    current:
      "Immediate transaction saves, periodic movement checkpoints, a previous-save recovery copy, stale-tab detection and JSON import/export protect browser progress. Since 2026-12-06 a ledger this build cannot read is kept aside under its own key and offered for export, and a session that fails the save check never replaces a loadable ledger.",
    acceptance:
      "Delivered: recovery, blocked storage/export and competing-tab scenarios. Browser saves are local to this site and device, with no cloud synchronization or adversarial inventory protection.",
    evidence: [
      "src/sim/local-save.test.ts",
      "tests/browser/release-demo.spec.ts",
      "src/ui/App.tsx",
    ],
  },
  {
    id: "navigation",
    sourceRef: "main",
    phase: "foundation",
    title: "Use the tavern on desktop and phone",
    status: "completed",
    current:
      "Pan/zoom the illustrated room, walk connected stairs, open stations from the dock or phone menu, read notices and use touch casting with button alternatives.",
    acceptance:
      "Delivered within Chromium's desktop and emulated touch coverage. Phone panels reserve a sticky control strip, scroll destinations clear it, and card inspection keeps its 44px close target above the reading area. Geometry checks cover 360px, 390px and laptop station headings; physical-device and broader browser acceptance remain open below.",
    evidence: [
      "tests/browser/lore-camera.spec.ts",
      "tests/browser/release-demo.spec.ts",
      "tests/browser/battle-experience.spec.ts",
      "tests/browser/the-quiet.spec.ts",
      "src/ui/mobile-release.css",
    ],
  },
  {
    id: "lore-library",
    sourceRef: "b039bd3018bddcf4efd9ad4f6d0723ef38992515",
    phase: "foundation",
    title: "Read the sets and Theandril traditions",
    status: "completed",
    current:
      "The grimoire includes eight era histories, four contemporary set accounts, twenty-four faction folios and card readings tied to the adopted Theandril lore snapshot. New tavern people and card adaptations are identified as additions.",
    acceptance:
      "Delivered: in-game reading and linked content validation. All twenty-four registered cultures are adopted from Theandril f07024fe; proposed named biographies remain unconfirmed.",
    evidence: [
      "src/ui/SetLibrary.tsx",
      "src/content/lore.test.ts",
      "docs/WORLD_AND_SETS.md",
    ],
  },
  {
    id: "development-helper",
    phase: "foundation",
    title: "Follow development from one public ledger",
    status: "completed",
    current:
      "This project-specific helper brings together the current playable state, checked roadmap, missing features, source-linked change history and contributor handoff.",
    acceptance:
      "Delivered in this increment: static Pages entries, searchable statuses, shareable item links and a generated GitHub checklist from the same roadmap data. Reading the helper never loads or changes a game save.",
    evidence: [
      "src/development/roadmap.ts",
      "src/development/roadmap.test.ts",
      "tests/browser/development.spec.ts",
    ],
    sourceRef: "main",
  },
  {
    id: "balance",
    sourceRef: "main",
    phase: "release",
    title: "Tune decks and the long-term shop economy",
    status: "in-progress",
    current:
      "Seeded pack checks, opening-hand samples and a 1,680-duel matrix exist: every recipe meets the next three recipes from both seats against the guest personality that pilots it, with the in-game autoplay in the keeper's seat and one scored block planner on both seats; BALANCE_OPPONENTS fixes a rival panel for before-and-after tuning. Balance pass 1 rebuilt the fast Ember recipes and trimmed recursion; balance pass 2 keeps The Returning Grove to Mourning companions, separates The Thornbound Path (previously the same sixty cards) into a Skyborne, Reach and Venom list with two recalls and a shield, and gives The Kiln Wakes a fifth burn spell, a removal and a draw. Full matrix afterwards: keeper's autoplay 45% overall; The Returning Grove 45% for the keeper and 70% as a rival (was 73% and 77%), The Thornbound Path 53% and 57% (was 73% and 67%), The Kiln Wakes 38% and 50% (was 28% and 47%); the recursive personality falls from 72% to 63%. Re-measured after the queued trigger window (2026-10-30): keeper 45% overall, no draws (a mutual Mourning drain now resolves one side at a time), no recipe or personality beyond ten-seed noise. Since 2026-10-31 the keeper's autoplay pilots with the rivals' scored planners in its recipe's own style: keeper 51% overall (53% opening, 49% second), defensive rivals 74% → 67%, reactive 62% → 52%, evasive 67% → 59%, recursive 63% → 55%; Rekindled Fellowship still wins 80% as a rival, but its three keeper opponents in the next-three matrix are An Answer in Practice, Keep the Near Fields and Beacon to Beacon, so the remaining spread is mostly the two authored Ember recipes (25–27% for the keeper). Corrected later on 2026-10-31: the shuffle depends on the seed alone, so every pairing had dealt the same ten permutations, and the next-three matrix read each rival against three keepers; with seeds per ordered pairing and a 3,024-duel round robin (docs/reports/balance-round-robin.json, 108 games per recipe on each side) the keeper's autoplay wins 56% (58% opening, 54% second), rival personalities span 42% (evasive) to 57% (aggressive), the strongest rival recipe is Candles Against the Rain at 66% and Rekindled Fellowship is 44%, the weakest keeper recipes are Room at Every Threshold 33%, Cinder March Vanguard 40% and The Kiln Wakes 41%, and Beacon to Beacon (57%) and An Answer in Practice (53%) are ordinary. The defensive-rival and authored-Ember findings are withdrawn as sampling artifacts. Later on 2026-10-31 the rival's seat gained the keeper's habits (a second main phase, costliest-card discard, the free opening redraw) and guestless rivals pilot in their deck's style: the keeper's autoplay falls to 52% (54% opening, 50% second), 48% against guest-piloted rivals and 60% against the ten guestless recipes (was 67%; by pilot style over every rival, Hero-minded 45% to aggressive 55%, steady 66%); the widest recipes keep their places (Candles Against the Rain 69% as a rival, Room at Every Threshold 29% and Lanternwatch Company 30% as rivals, Cinder March Vanguard and The Kiln Wakes 34% as the keeper's). Balance pass 3 (2026-10-31) gives Lanternwatch Company Skyborne and Hearthbond bodies: 30% → 53% as a rival, 47% → 69% as the keeper's; round robin afterwards keeper 52%. Re-measured 2026-11-01 after the review of the rival's seat (profile read with the stack, redraw on the rival's first turn): keeper 52%, Lanternwatch Company 50% as a rival, The Kiln Wakes and Cinder March Vanguard 32% as the keeper's. Balance pass 4 (2026-12-06) trades both lists' mana rocks for removal and draw and prefers Skyborne bodies: round robin Cinder March Vanguard 31.5% → 38.9% as the keeper's and 38.9% → 53.7% as a rival, The Kiln Wakes 30.6% → 39.8% and 52.8% → 51.9%, keeper overall 52.0%. Balance pass 5 (2026-12-06) gives Room at Every Threshold companions that draw and Overrun finishers: 34.3% → 47.2% as the keeper's and 30.6% → 39.8% as a rival, keeper overall 52.1%. Balance pass 6 (2026-12-07) gives Keep the Common Works two anthems, a removal spell and two Skyborne companions: 29.6% → 47.2% from both seats, keeper overall 52.2%. Re-measured 2026-12-09 with release 14's two recipes (30 recipes, 3,480 duels): keeper 49.6% overall, no draws or unfinished duels. The seed formula multiplies by the recipe count, so every pairing drew new seeds; over the 3,024 unchanged pairings (same decks and pilots) the keeper reads 49.9% against 52.2% before, and single recipes moved by up to 21 points, which is the round robin's sampling noise at two seeds per ordered pairing, not a rule change. Owed to the Dead reads 55.2% as the keeper's and 56.9% as a rival, Where the Giants Walk 43.1% and 50.9%; both lose all four games to Paper & Flame and Reedwater Revel, whose evasive pilots press with Skyborne companions and keep out of bad trades, the counterplay the set expects. Re-measured later on 2026-12-09 at ten seeds per ordered pairing (17,400 duels, 580 games per recipe on each side, about ±4 points; docs/reports/balance-round-robin.json now holds this run): keeper 50.8% overall, the opening seat wins 52.1%, no draws or unfinished duels, and every recipe sits between 30.9% and 69.8% from both seats. The two-seed outliers were noise: The Last Lantern 71.6% → 65.0% as the keeper's, A Door Freely Opened 26.7% → 30.9% as a rival; ten seeds moved single recipes by 4.1 points on average and 12.8 at most. Nearest the edges: Lanternwatch Company 69.8% as the keeper's, The Last Lantern 69.0% and A Door Freely Opened 30.9% as rivals. The scripted shop diagnostic gains a collecting keeper: through 120 in-game days it spends 99.7% of revenue, ends with 1,064 of 1,120 playsets and no complete set, and its ledger peaks at 47 KiB.",
    acceptance:
      "Test both seating orders and a wider matchup matrix, tune six to eight archetypes and counterplay, and conduct long-session human shop playtests covering income, costs, storage and progression pacing. Delivered: both seating orders, the matrix, a fixed-panel tuning method, two measured passes over nine generated recipes, and a thirty-day scripted shop diagnostic (scripts/economy.ts: a steady keeper nets about 161 crowns a day at the default price, storage is the binding limit, no debt path; a 120-day run on 2026-11-01 stays linear, about 21,000 crowns and level 23 for the steady keeper, with no cap or degradation). Delivered 2026-10-31: the round robin with seeds per ordered pairing and per-recipe summaries from both sides of the matrix, which withdrew the defensive-rival and authored-Ember findings as artifacts. Delivered later on 2026-10-31: the rival's seat matched to the keeper's, a rival-seat tracer (BALANCE_SEAT=rival) that reproduces a round-robin column in a minute, and balance pass 3 (Lanternwatch Company 30% → 53% as a rival). Delivered 2026-12-06: balance pass 4 on the fast Ember lists and balance pass 5 on Room at Every Threshold; 2026-12-07: balance pass 6 on Keep the Common Works. Delivered 2026-12-09: the revised scope's measurable lines, every recipe 30–70% from both seats at ten seeds per pairing and a collector who still spends at least 80% of revenue through 120 days, both met without a further pass. Still open: human play confirming the direction, and one hour-long human shop session.",
    evidence: [
      "docs/reports/balance-round-robin.json",
      "docs/reports/balance.json",
      "scripts/balance.ts",
      "scripts/balance-trace.ts",
      "scripts/economy.ts",
      "docs/reports/economy.json",
      "docs/RELEASE_READINESS.md",
    ],
  },
  {
    id: "device-coverage",
    sourceRef: "main",
    phase: "release",
    title: "Verify real phones and supported browsers",
    status: "in-progress",
    current:
      "Chromium and browser-emulated touch checks cover narrow layouts: the ordinary suite lists 57 scenarios with one representative viewport per equivalent case, and the review run (npm run test:screenshots) covers every width and folio, 67 scenarios, and refreshes the reviewed images (docs/development/TESTING.md). npm run test:firefox runs the scenarios in Playwright's Firefox build one file at a time: 53 pass and 11 skip for stated reasons (2026-10-30) (headless Firefox has no WebGL, so Three.js scenes skip and the illustrated fallback shows; HTML5 drag and CDP touch are Chromium-only automation). On 2026-12-04, the practice flow was also checked at 844×390 in Chromium, from the completed lesson to recipe selection and a saved practice duel. On 2026-12-09 Firefox re-ran at 46 pass and 11 skip, and npm run test:webkit runs the scenarios in Playwright's WebKit build inside Playwright's Ubuntu container, because the Arch host lacks WebKit's libraries: 52 pass and 5 skip (four HTML5 drags and one CDP touch, Chromium-only automation), in 2.6 min at two workers. WebGL runs there, so the tavern scene is covered. Physical touch hardware, real Safari and real-GPU Firefox remain unverified.",
    acceptance:
      "Choose supported browsers/devices and inspect real touch casting, long press, focus, scrolling, dense boards, short landscape layouts, text scaling and save recovery on them. Record actual results. Delivered: the revised scope (2026-12-09) names the supported browsers (current Chrome and Edge, Firefox, Safari on macOS and iOS), and the scenarios run in all three engines. Still open: a shop day and a duel with sound on, on one iPhone and one Android phone.",
    evidence: [
      "playwright.config.ts",
      "scripts/test-webkit.sh",
      "scripts/test-firefox.sh",
      "tests/browser/engine.ts",
      "tests/browser/protection-practice.spec.ts",
      "docs/screenshots/practice-duel-landscape.png",
      "tests/browser/screenshots.ts",
      "docs/development/TESTING.md",
      "docs/IMPLEMENTATION_STATUS.md",
      "docs/RELEASE_READINESS.md",
    ],
  },
  {
    id: "accessibility",
    sourceRef: "main",
    phase: "release",
    title: "Reach the tavern by keyboard, screen reader and touch",
    status: "in-progress",
    current:
      "Every station and the duel table work by keyboard, reduced motion freezes sprite and card animation, and the dock, chips and battle window carry accessible names that begin with their visible labels (the Grimoire button is \"Grimoire, card collection\"). scripts/accessibility.ts runs axe-core 4.14.1's WCAG 2.0–2.2 A and AA rules on thirteen screens (tavern, notices, collection, card inspection, set histories, an opened pack, stockroom, practice, a duel, kitchen, chronicle and both development pages) at 1366px and 390px. axe judges contrast only for text in view, so the audit also walks every scrolling panel a screenful at a time. The first audit (2026-12-09) found stockroom rows at about 1.04:1 contrast, names that did not match their labels on the dock, chips, customer labels and battle window, and phone customer labels under 24px. The scroll sweep then found the Chronicle's milestone titles at 1.02:1 and the faction folios' materials notes at 1.6:1, both below the fold, where axe alone had passed them. After the fixes it reports 0 violations over 26 audits and 349 scroll stops (docs/reports/accessibility.json).",
    acceptance:
      "Zero automated WCAG 2.2 A/AA violations on the audited screens at both widths, keyboard paths covered by the browser specs, and one screen-reader pass (VoiceOver or NVDA) through a shop day and a duel. Delivered: the audit, its fixes and a --check mode that fails on serious or critical findings. Still open: the screen-reader pass, which needs a person; the audit does not judge reading order or how announcements sound.",
    evidence: [
      "scripts/accessibility.ts",
      "docs/reports/accessibility.json",
      "src/ui/stations.ts",
      "src/ui/GameHud.tsx",
      "src/ui/tome-materials.css",
    ],
  },
  {
    id: "delivery-performance",
    sourceRef: "main",
    phase: "release",
    title: "Measure loading and long-session performance",
    status: "in-progress",
    current:
      "Reviewed lossless WebP keeps the playable deployment near 26 MiB with unused room wings loading on demand. scripts/performance.ts now measures the production build in headless Chromium with CDP throttling: first play transfers 1.08 MiB in 19 requests and the tavern is interactive in about 0.3 s unthrottled, 2.5 s on fast 3G and 8.8 s on slow 3G at 1366px and 390px; the thirteen set histories add 0.36 MiB; paging through all thirteen binder pages of the full catalogue takes about 2.1 s, 175 requests and 6.05 MiB; a 60 s autoplay duel holds 60 fps with no frame over 50 ms (SwiftShader software GL) while the JS heap grows from 9.7 to 11.1 MiB over fourteen turns. Re-measured 2026-10-31 with the autoplay on the rivals' planners: still 60 fps with no long frame, heap 9.2 → 11.5 MiB over thirteen turns, no budget breach. Re-measured later on 2026-10-31 after the rival's seat gained a second main phase: 57 fps mean with three frames over 50 ms (worst 50 ms, p95 17 ms) on the shared workstation under load, heap 11.7 → 11.2 MiB, budget still met; first play unchanged. Re-measured 2026-12-09 with fourteen volumes: first play had grown to 1.56 MiB in 21 requests, over the proposed 1.5 MiB, because the second sprite atlas page (480 KB, the 29 guests drawn after the first page filled) loaded at startup. It now loads the first time one of its guests walks in, and the tavern scenario checks both paths. First play is 1.10 MiB in 19 requests, 2.5 s on fast 3G and 9.1 s on slow 3G; fourteen binder pages transfer 5.29 MiB in 1.2 s; a 60 s duel holds 60 fps with no long frame while the heap moves 9.6 → 11.3 MiB; budget met.",
    acceptance:
      "Profile first play, all-set browsing and sustained duels on slower connections and devices. Measure memory, image delivery and frame behavior and resolve regressions before release acceptance. Delivered: the repeatable browser-emulated report. The report carries a proposed delivery budget that `--check` enforces. Still open: the owner's agreement to that budget (the revised scope states it as the Delivery acceptance line), physical devices and non-Chromium engines with a GPU.",
    evidence: [
      "scripts/performance.ts",
      "docs/reports/performance.json",
      "docs/PERFORMANCE.md",
      "src/render/Tavern.tsx",
      "tests/browser/game.spec.ts",
      "src/content/runtime-assets.test.ts",
    ],
  },
  {
    id: "release-scope",
    sourceRef: "main",
    phase: "release",
    title: "Agree the single-player 1.0 scope",
    status: "in-progress",
    current:
      "A playable pre-1.0 demo is published. docs/RELEASE_SCOPE.md proposes the required, deferred and excluded systems with player acceptance for each retained system, but the owner has not accepted it. Revised 2026-12-09: the content is frozen at fourteen volumes, 30 recipes and 43 guests; every required system has a measurable acceptance line and the instrument that measures it; balance, accessibility, compatibility and about-this-build rows are added; English-only and no-telemetry decisions are recorded; and the eight actions only the owner can take are listed in one place.",
    acceptance:
      "Record what is required, deferred or excluded, define player acceptance for the retained systems, and use those decisions to resolve the later ideas without expanding scope implicitly. Delivered: the written proposal (2026-10-29) and its measurable revision (2026-12-09). Still open: the owner's acceptance note.",
    evidence: [
      "docs/RELEASE_SCOPE.md",
      "docs/RELEASE_READINESS.md",
      "docs/HOSTING.md",
    ],
  },
  {
    id: "release-acceptance",
    sourceRef: "main",
    phase: "release",
    title: "Complete an evidenced 1.0 review",
    status: "in-progress",
    current:
      "docs/RELEASE_ACCEPTANCE.md gathers dated evidence per scope area (rules, rivals, balance, shop loop, usability, compatibility, performance, saves, content, delivery, accessibility, about this build) with the known issues to carry into 1.0 notes. The December 9 gap review checked the build against the revised scope and fixed what it found: unreadable stockroom rows, Chronicle milestone titles and faction-folio notes, an audit that never read below a panel's fold, accessible names that did not match their labels, missing license notices and build identity, a stale page description, first play over budget, no WebKit run, and the crown-sink question. Every agent-measurable line now holds dated evidence. Open, and only the owner can close them: a newcomer observation, an hour-long shop session, two physical phones with sound, a screen-reader pass, the art archive releases and the sign-off.",
    acceptance:
      "Close the agreed scope, balance, usability, compatibility and performance requirements with dated evidence and a known-issues review. A successful Pages deployment alone does not close this item.",
    evidence: [
      "docs/RELEASE_ACCEPTANCE.md",
      "docs/RELEASE_SCOPE.md",
      "docs/RELEASE_READINESS.md",
      "docs/IMPLEMENTATION_STATUS.md",
    ],
  },
  {
    id: "staff-market",
    phase: "later",
    title: "Staff, rent and a changing marketplace",
    status: "pending",
    current:
      "Ingredients use fixed prices; staff hiring, insolvency and broader market forecasting are not implemented.",
    acceptance:
      "Decide whether these systems belong in 1.0 or a later expansion, then design their costs and failure/recovery loops before production.",
    evidence: ["docs/IMPLEMENTATION_STATUS.md", "docs/PROJECT_ANALYSIS.md"],
  },
  {
    id: "free-building",
    phase: "later",
    title: "Free furniture placement and a modeled tavern",
    status: "pending",
    current:
      "The room uses authored illustration stages and real aisle routes. Free construction, furniture collision meshes and a fully modeled building are not implemented.",
    acceptance:
      "Choose the visual and building scope before replacing the illustrated expansion system; preserve navigation and existing saves if pursued.",
    evidence: ["docs/IMPLEMENTATION_STATUS.md", "src/render/Tavern.tsx"],
  },
  {
    id: "online-play",
    phase: "later",
    title: "Online play, trading and tournaments",
    status: "pending",
    current:
      "The game is single player with local inventory. There are no accounts, authoritative multiplayer rooms, trading network or tournaments.",
    acceptance:
      "Treat online play as a separate product phase requiring servers, reconnect, identity, trusted inventory, matchmaking and operational support; no delivery date is committed.",
    evidence: ["docs/HOSTING.md", "docs/BATTLE_POLISH_PROPOSAL.md"],
  },
  {
    id: "cloud-offline",
    phase: "later",
    title: "Cloud saves and offline progression",
    status: "pending",
    current:
      "JSON backups can move progress manually. No cloud sync or offline/hidden-tab economic catch-up exists.",
    acceptance:
      "Define conflict resolution, recovery and progression rules before adding cross-device storage or offline time, and keep local export available.",
    evidence: ["src/sim/local-save.ts", "docs/IMPLEMENTATION_STATUS.md"],
  },
];

export function sourceUrl(path: string, ref = baseline) {
  return `${repository}/blob/${ref}/${path}`;
}
export function filterRoadmap(status: string, query: string) {
  const needle = query.trim().toLowerCase();
  return roadmap.filter(
    (item) =>
      (status === "all" || item.status === status) &&
      `${item.id} ${item.title} ${item.current} ${item.acceptance}`
        .toLowerCase()
        .includes(needle),
  );
}
export function roadmapMarkdown() {
  return [
    "# Hearth & Card development roadmap",
    "",
    "[Open the interactive roadmap](https://erikburdett.github.io/theandril-hearth-and-card/updates/roadmap/) · [Development helper](https://erikburdett.github.io/theandril-hearth-and-card/updates/)",
    "",
    `Reviewed ${reviewedOn}; gameplay baseline [${baseline.slice(0, 7)}](${repository}/commit/${baseline}). Pre-1.0, single player.`,
    "",
    "Generated from `src/development/roadmap.ts` with `npm run roadmap:build`. Edit that source, not this document.",
    "",
    "**Completed** = the named behavior is implemented within its stated limits. **In progress** = a working part exists and the listed acceptance remains open; this is not a claim someone is actively working on it today. **Pending** = not implemented or not yet verified. Checkmarks count scoped checkpoints, not a release percentage or promised schedule.",
    "",
    ...phases.flatMap((phase) => [
      `## ${phase.title}`,
      "",
      phase.description,
      "",
      ...roadmap
        .filter((item) => item.phase === phase.id)
        .flatMap((item) => [
          `- [${item.status === "completed" ? "x" : " "}] **${statusLabel[item.status]} — ${item.title}** (${item.id})`,
          `  - Current: ${item.current}`,
          `  - ${item.status === "completed" ? "Completion boundary" : "Acceptance still needed"}: ${item.acceptance}`,
          `  - Evidence: ${item.evidence.map((path) => `[${path}](${sourceUrl(path, item.sourceRef)})`).join(", ")}`,
          "",
        ]),
    ]),
  ].join("\n");
}
