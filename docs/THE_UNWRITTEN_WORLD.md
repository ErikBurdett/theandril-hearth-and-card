# The Unwritten World · release 14

**The Unwritten World** (code UNW, `unwritten-world`) is an 80-card historical volume set before RR 1, drawn from Book chapter I, *The Unwritten World*. It was the only chapter of the Book that no set used. It was prepared on the `feat/the-unwritten-world` branch, stacked on pull requests #90 and #91.

The historical question: **before anyone wrote it down, what did people already owe?** Ilthen records three tellings of the beginning and ranks them by their believers, not their truth: the mountain peoples' Kiln, the river-plain hearth peoples' First Bargain and the coasts' Drowned Star. He records as attested only the things a sober witness can touch: raw standing stones on hilltops and fords, the bone terraces of the southern chalklands, the deep-folk and the fen-courts, giants in three reliable accounts, and the dead, who accumulate.

## Lore boundaries

- No account of the world's making is attested. Cards show people telling, singing or carving the three tellings; no card shows the world being made, a star falling or a burning sea.
- Who set the hilltop stones and who cut the chalkland terraces is unknown. Both appear already old, with no builders.
- The Book describes nothing of the deep-folk's or the fen-courts' bodies, so their figures are always hooded with their faces unseen. Giants appear only far off in mist. The things of the far places sent no envoy and appear only as the high cold, the deep dark and the wide water.
- Two of the claimed Ashfall causes echo these tellings: the Drowned Star's partisans say the star, waking, and the hearth-faiths say the lease, called in. No card mentions a waking star or a lease called in, and no Kiln card shows a deep-forge breaching.
- The Void is not named on any card or as any card's tradition.
- No lettering, runes, inscriptions or seals appear in any painting; sealing begins with the Witnessry, long after.
- All five Heroes are unnamed collector figures. The two new guests who play the set's recipes are Hearth & Card additions in RR 2447.

The prose lives in `src/content/unwritten-world.ts` (set lore, four collector notes, continuity and faction lenses). Each card carries its own authored scene (`CardSet.authored`).

## Mechanical identity

Ember/Grave had one historical volume (The Long Ash) and one prepared recipe (Debts of the Long Ash). The primary plan is **old and owed**: Doommarked guardians make every block a trade, and Mourning companions make each trade cost the opposing hearth. The secondary plan is **where the giants walk**: Daunt bears, wardens and giants make small blockers useless, Overrun herds push through, and hill-fires burn the opposing hearth each turn. Counterplay is Skyborne attackers passing over the ground guardians, refusing trades so Mourning never pays, two sturdy blockers for each Daunt attacker, and lifegain or shields against the fires and drains.

The set uses only existing, tested engine effects. It adds no rule, keyword, trigger or save schema. Nothing in it is written down: its one card-draw engine is **The Lineages Kept by Heart**, an archive kept by recitation.

| Strand | Collector numbers | Tradition | Subjects |
|---|---|---|---|
| The Kiln | 1–22 | Flame | Mountain miners, potters and smiths; the flaw in every vessel; work as worship; a hooded deep-folk warden |
| The First Bargain | 23–44 | Spirit | River-plain barrows, planting and naming the dead, funeral bread, bone-setters and remembering |
| Older Than Nations | 45–66 | Stone | Raw standing stones, the bone terraces, fen-courts, a giant far off, the shingle coast and its star-carvers |
| Resources | 67–76 | by aspect | Six basics; two Ember/Grave duals; Grave/Grove and Ember/Tide bridges |
| Shared and Heroes | 77–80 | Spirit, Star, Grave | Lineages kept by heart, a lamp at every barrow, two further Heroes |

Skeleton: thirty companions, twelve instants, ten sorceries, seven artifacts, six enchantments, five mythic Heroes, six basics and four exhausted dual resources. Rarity matches every other set: **33 common / 26 uncommon / 16 rare / 5 mythic**. Mana costs run 7 / 20 / 17 / 16 / 10 across costs 1–5, as in The Quiet.

## Recipes, pilots and packs

Two ordinary-card recipes join the prepared list (30 total). Each has forty basics and fifteen four-copy choices, needs no mythics and requires owned copies before preparing:

- **Owed to the Dead** (Grave/Ember, bridges Written Fire through Erased Soldier): Doommarked guardians, Mourning companions, a recall and a drain.
- **Where the Giants Walk** (Ember/Grave, bridges The Quiet through Middle Reach Outrider): Daunt and Quickstep pressure, burn and the longest-night fires.

Two new guests pilot them, so every recipe still has someone to play it at the table and the roster grows to forty-three:

| Guest | Role | Recipe | Personality |
|---|---|---|---|
| Rhosa Turfwright | Ashen Compact barrow-turf cutter | Owed to the Dead | Recursive |
| Ulla Seamfast | Iron Covenant valley kiln-firer | Where the Giants Walk | Aggressive |

The faction bible keeps the First Bargain and remembrance as Ashen Compact household practice and the Kiln as the Iron Covenant's faith; neither guest claims the tellings are true.

Boosters use the unchanged fourteen-slot configuration. Saves from schemas 1–3 without an Unwritten World shelf gain an empty row (stock 0, price 48), exactly as the folios and The Quiet did. Every published save fixture now loads with that one row added and nothing else changed (`src/sim/published-saves.test.ts`).

## Balance diagnostic

`node --import tsx scripts/living-cultures-balance.ts --unwritten-world` writes [the set report](reports/unwritten-world-balance.json): 2,000 openings per recipe, three established opponents in both seats with 12 seeds each (144 matches) and 10,000 boosters. Every match finished. Owed to the Dead won 29 of 72 and Where the Giants Walk 18 of 72, against The Quiet's 27 and 20 and the Living Cultures range of 17–25. All 80 cards appeared in the booster sample, with the same rare-slot mythic and Illuminated rates as every set (12.4% and 4.9%).

The recipes were tuned before the guests were seated, with `scripts/balance-trace.ts` reading each recipe from both seats against every other recipe. The first Owed to the Dead won 64% for the keeper and 61% as a rival, the strongest list in the field. Six variants were measured. The chosen one trades the Doommarked Vein-adder Catcher, the Terrace-mouth Spider and a removal spell for Raven-watch of the Barrows, a rally and a two-card draw, and reads 55% and 57%. Where the Giants Walk read 42% and 51% on its first draft and was left alone.

The 30-recipe round robin (`docs/reports/balance-round-robin.json`, 3,480 duels, two seeds per ordered pairing from both seats) then reads:

| Recipe | Pilot | As the keeper's | As a rival |
|---|---|---|---|
| Owed to the Dead | Rhosa Turfwright, recursive | 55.2% (64 of 116) | 56.9% (66 of 116) |
| Where the Giants Walk | Ulla Seamfast, aggressive | 43.1% (50 of 116) | 50.9% (59 of 116) |

The field runs from 33.6% to 71.6% as the keeper's and 26.7% to 68.1% as a rival. Both new recipes lose all four games to Paper & Flame and Reedwater Revel, whose evasive pilots press with Skyborne companions and keep out of bad trades: the counterplay the set expects. The next-three matrix (`docs/reports/balance.json`, 1,800 duels) puts Where the Giants Walk against Paper & Flame as one of its three keeper opponents; there it reads 28.3% as the keeper's and 43.3% as a rival, and Owed to the Dead 48.3% and 50.0%.

Adding two recipes moved every recorded figure, because each ordered pairing's seed includes the number of recipes, so every pairing drew new openings. Nothing else changed: 180 fixed-seed duels of Leave Room for an Answer against six guests replay identically, action for action, on this branch and on the commit before it. Over the 3,024 pairings both runs share, with the same decks and pilots, the keeper's autoplay reads 49.9% against 52.2% before (49.6% over all 3,480 duels). Single recipes moved by up to 21 points. Leave Room for an Answer, the widest move, reads 55.6% as the keeper's on the old seeds, 46.6% on the previous commit with six seeds per pairing and 39.2% on this branch with six, all against the same 27 opponents. At two seeds per ordered pairing, a single recipe's figure carries roughly ten points of sampling noise either way; earlier balance passes were measured before and after on the same seeds, so their comparisons stand.

This is diagnostic evidence of executable play, not human balance certification.

## TypeSafe text gate

All 80 cards passed `scripts/card-judgments.ts judge unwritten-world` (`jev-1.14.0`) before any art was commissioned, with no blocking flags. The highest lore-boundary readings were 0.30 for suggesting a cause of the Failing (the star-carver's driftwood star), 0.18 for an Ashfall cause, 0.15 for graphic harm and 0.11 for settling a disputed question, against a 0.5 threshold. Before judging, a lexical check against the catalogue caught *Shore Up the Crack* (an existing card is *Shore the Crack*) and eleven other close names. The first TypeSafe pass then flagged six cards as confusable: three echoed existing cards (*Share the Last Loaf*, *Beacon Flint and Steel*, *Watchpost Coal Basket*) and three echoed each other. After those renames, *The Chalkland Bone Terraces* was flagged against *Chalkland Seed Terrace* and became *Bone Terraces of the South*. Eighteen cards were renamed in all, and the set now carries no flags.

Adding the set changed a few existing names' similarity shortlists, so nine Quiet cards were judged again. One of them, *For the Habit of the Thing*, now reads 1.47 for paintability under the newer model (1.54 before), just under the 1.5 review line. That is a review flag, not a block; its painting was approved in September and is unchanged.

## Artwork

See [the art workflow](art/WORKFLOW.md#the-unwritten-world-december-9). Every card has its own painting, reviewed on seven contact sheets and approved by exact hash, with written findings that passed the TypeSafe review guard. Two first generations were rejected and replaced from override prompts: card 39 showed an open book and a drawn family tree, and card 58 showed a person dissolving under a spell. The record is `assets/art/reviews/unwritten-world-review.json`. The provenance bundle `art-unwritten-world-v1` (413 files) is built reproducibly; publishing it is the owner's step.

## Verification

`src/sim/unwritten-world.test.ts` covers the skeleton, strands, traditions, authored lore, an executable Daunt, Doommarked, Overrun and Mourning line, both recipes' ownership rules, AI duels for both recipes in both seats and 400 deterministic boosters reaching all 80 cards. `tests/browser/the-quiet.spec.ts` now reads both authored volumes: the binder loads all 80 paintings of each, the set history and reader show this set's question and cover card, and an older ledger gains both empty shelves.
