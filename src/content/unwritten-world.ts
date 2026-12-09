import type { Card, CardSet, ManaColor, Rarity, Tradition } from "./catalog";
import { composeCard } from "./living-cards";
import { C, S, P, R, H, type LivingEntry } from "./living-expansion-tools";

/** Release 14 · The Unwritten World (before RR 1), from Book chapter I. The
 * people, scenes and Heroes are collector additions. The three tellings of the
 * beginning appear only as beliefs that people keep; no card shows the world
 * being made, says who set the hilltop stones or cut the chalkland terraces,
 * or shows the things of the far places closely. */
export const unwrittenSet: CardSet = {
  id: "unwritten-world",
  code: "UNW",
  name: "The Unwritten World",
  era: "Before RR 1",
  chapter: "I. The Unwritten World.md",
  release: 14,
  block: "The Witness Cycle",
  traditions: ["Flame", "Spirit", "Stone"],
  color: "#8d7f70",
  symbol: "◍",
  coverNumber: 64,
  authored: true,
  description:
    "Nobody wrote it down. People kept it anyway: the kiln, the barrow and the stone that was already old.",
  names: [],
};

export const unwrittenIdentity: {
  colors: [ManaColor, ManaColor];
  archetype: string;
  plan: string;
} = {
  colors: ["grave", "ember"],
  archetype: "Old and owed",
  plan: "Doommarked guardians make every block a trade, and Mourning companions make each trade cost the opposing hearth. Daunt giants, Overrun herds and hill-fires carry the pressure where a small blocker cannot.",
};

const at = (rarity: Rarity, entry: Omit<LivingEntry, "rarity">) =>
  ({ ...entry, rarity }) as LivingEntry;
const strand = (tradition: Tradition, entries: LivingEntry[]) =>
  entries.map((entry) => ({ ...entry, tradition }));

/** Collector numbers 1–22 The Kiln, 23–44 The First Bargain, 45–66 Older Than
 * Nations, 67–72 basics, 73–76 special resources, 77–78 shared cards and
 * 79–80 further Heroes. */
const entries: LivingEntry[] = [
  ...strand("Flame", [
    at(
      "common",
      C(
        "Seam-bracer of the Low Halls",
        "ember",
        1,
        1,
        3,
        "A mountain miner sets her shoulders against a timber prop beneath a cracked seam, her lamp at her feet, holding the gallery while dust sifts down.",
        { keywords: ["rootfast"] },
      ),
    ),
    at(
      "common",
      C(
        "Vein-adder Catcher",
        "grave",
        2,
        2,
        1,
        "On a scree slope beside an ore vein, a mountain child pins a grey adder with a forked hazel stick, careful of its venomous bite.",
        { keywords: ["deathtouch"] },
      ),
    ),
    at(
      "common",
      C(
        "Kiln-singer of the Clay Pits",
        "ember",
        2,
        2,
        3,
        "A potter sings the Kiln telling to the coals of her pit kiln, and each time she ends a verse the children feed the fire higher.",
        { trigger: "spellcraft" },
      ),
    ),
    at(
      "common",
      C(
        "Ridge Kiln Watcher",
        "ember",
        3,
        3,
        3,
        "From the ridge above the smoking clay kilns, a mountain herder keeps watch all night, spear upright and cloak drawn tight against the wind.",
        { keywords: ["vigilance"] },
      ),
    ),
    at(
      "common",
      C(
        "Scree-slope Slinger",
        "ember",
        4,
        3,
        5,
        "Braced on loose scree, a slinger whirls her sling at the crows wheeling over the kiln yard below.",
        { keywords: ["reach"] },
      ),
    ),
    at(
      "uncommon",
      C(
        "Flaw-reader of the Kiln Ash",
        "grave",
        2,
        1,
        3,
        "A mountain elder turns a freshly fired bowl in the ash light, tracing its hairline crack for the apprentices who crowd close to learn.",
        { effect: "draw", amount: 1 },
      ),
    ),
    at(
      "uncommon",
      C(
        "Storm-racing Ore Carrier",
        "ember",
        3,
        3,
        2,
        "A runner bounds down a snowy mountain pass with a basket of ore on her back, racing the storm to the valley kilns.",
        { keywords: ["haste"] },
      ),
    ),
    at(
      "uncommon",
      C(
        "Copper-band Mender",
        "ember",
        3,
        2,
        4,
        "A mountain potter bends a warm copper band around a cracked water jar, and the household lines up to drink from it again.",
        { keywords: ["vigilance"], effect: "heal", amount: 2 },
      ),
    ),
    at(
      "uncommon",
      C(
        "Basalt-door Warden",
        "ember",
        4,
        4,
        3,
        "In a basalt doorway cut into the mountain, a broad deep-folk warden waits with the face hidden in a deep hood and an iron maul resting across the threshold.",
        { keywords: ["daunt"] },
      ),
    ),
    at(
      "rare",
      C(
        "Forge-keeper Under the Mountain",
        "ember",
        5,
        4,
        6,
        "Deep in a basalt hall a forge-keeper in a scorched leather apron works the anvil through the night while apprentices chant the Kiln telling at the bellows.",
        { keywords: ["vigilance", "rootfast"], trigger: "spellcraft" },
      ),
    ),
    at(
      "common",
      S(
        "Prop the Splitting Roof",
        "Instant",
        "ember",
        1,
        "shield",
        3,
        "Two miners ram a timber prop beneath a splitting gallery roof as dust pours down around their lamps.",
      ),
    ),
    at(
      "common",
      S(
        "Unbrick the Roaring Kiln",
        "Instant",
        "ember",
        2,
        "damage",
        3,
        "A potter knocks the clay door from a roaring kiln, and a blast of white heat drives a prowling wolf out of the yard.",
      ),
    ),
    at(
      "uncommon",
      S(
        "Snowmelt for the Sleeper",
        "Instant",
        "ember",
        1,
        "renew",
        1,
        "A miner tips a bucket of snowmelt over a dozing kiln watcher, who springs up sputtering with a spear already in hand.",
      ),
    ),
    at(
      "rare",
      S(
        "Quench the Blade True",
        "Instant",
        "ember",
        4,
        "pump",
        5,
        "A smith plunges a white-hot blade into the quench trough in a burst of steam; when she lifts it, the edge holds without a crack.",
      ),
    ),
    at(
      "common",
      S(
        "Count the Cracks",
        "Sorcery",
        "grave",
        3,
        "draw",
        2,
        "Elders lay a row of fired pots on a hide before the apprentices and name every crack aloud, so the lesson is kept without a single mark.",
      ),
    ),
    at(
      "uncommon",
      S(
        "Warm the Winter Halls",
        "Sorcery",
        "ember",
        2,
        "heal",
        5,
        "Mountain households crowd around a great clay stove in a stone hall while flatbread blisters on its warm shoulders.",
      ),
    ),
    at(
      "rare",
      S(
        "The Cold Draft from the Deep Halls",
        "Sorcery",
        "grave",
        4,
        "drain",
        4,
        "A cold draft from the deep halls gutters a rival valley's forge fire, and the miners' own lamps flare brighter along the gallery.",
      ),
    ),
    at(
      "common",
      P(
        "Goat-hide Bellows",
        "Artifact",
        "ember",
        2,
        "mana-rock",
        "A pair of goat-hide bellows lies beside a clay furnace in a mountain workshop, its nozzle blackened from long use.",
      ),
    ),
    at(
      "uncommon",
      P(
        "The Crack Mended Each Spring",
        "Enchantment",
        "ember",
        3,
        "sanctuary",
        "Every spring the valley gathers to re-mortar the long crack in the old hall wall, and the children press their palms into the wet clay.",
      ),
    ),
    at(
      "uncommon",
      P(
        "Signal Smoke-oven",
        "Artifact",
        "ember",
        3,
        "watchfire",
        "A squat signal oven on the ridge belches dark smoke at dawn, warning the next valley that raiders are on the pass.",
      ),
    ),
    at(
      "rare",
      P(
        "Work Is Worship",
        "Enchantment",
        "ember",
        4,
        "anthem",
        "On the feast day every hand in the valley works the long forge together, hammers ringing in one rhythm beneath the mountain.",
      ),
    ),
    H(
      "Kiln-mother of the Anvilheights",
      "ember",
      5,
      4,
      [
        [1, "heal", 2],
        [-2, "pump", 3],
        [-6, "rally", 2],
      ],
      "An invented kiln-mother with a soot-dark apron and clay-white hands lifts a fired vessel from the ashes and turns it to show its flaw to her apprentices.",
    ),
  ]),
  ...strand("Spirit", [
    at(
      "common",
      C(
        "Barrow-path Sweeper",
        "grave",
        1,
        1,
        2,
        "At dawn a girl sweeps the path to her family's barrow with a broom of heather and leaves a cup of milk on the threshold stone.",
        { trigger: "mourning" },
      ),
    ),
    at(
      "common",
      C(
        "Planting-day Mourner",
        "grave",
        2,
        2,
        2,
        "A farmer presses seed into the furrow and speaks his grandmother's name aloud for every row, as the river-plain households always have.",
        { trigger: "mourning" },
      ),
    ),
    at(
      "common",
      C(
        "Grave-tender with Honey Cakes",
        "grave",
        3,
        3,
        3,
        "A grave-tender sets honey cakes on the barrow stones and shares the rest among the hungry children who followed her up the hill.",
        { effect: "heal", amount: 2 },
      ),
    ),
    at(
      "common",
      C(
        "Stubble-fire Tender",
        "ember",
        3,
        3,
        2,
        "A farmer burns the stubble at the edge of the barrow field, and the wind carries sparks toward the raiders on the far bank.",
        { effect: "damage", amount: 1 },
      ),
    ),
    at(
      "common",
      C(
        "Barrow-sledge Oxen",
        "grave",
        4,
        4,
        4,
        "Two black oxen haul a burial sledge up the barrow mound through frosted reeds, the whole village walking behind.",
        { keywords: ["trample"] },
      ),
    ),
    at(
      "uncommon",
      C(
        "Raven-watch of the Barrows",
        "grave",
        2,
        2,
        2,
        "A watcher sits on the barrow with a sling across her knees, keeping the ravens away from the fresh grave goods.",
        { keywords: ["reach"] },
      ),
    ),
    at(
      "uncommon",
      C(
        "Black-thorn Spear Elder",
        "grave",
        3,
        2,
        3,
        "An old man in a grey wool cloak guards the carved post at the field's edge, holding a spear tipped with venomous black thorn and showing no fear of strangers.",
        { keywords: ["deathtouch"], trigger: "mourning" },
      ),
    ),
    at(
      "uncommon",
      C(
        "Ford-runner with Ill News",
        "ember",
        3,
        3,
        3,
        "A runner splashes across the ford with word of a death, so every household on the plain can begin the remembering before nightfall.",
        { keywords: ["haste"] },
      ),
    ),
    at(
      "uncommon",
      C(
        "Willow-splint Bone-setter",
        "grave",
        4,
        3,
        5,
        "A bone-setter binds a farmer's broken arm in willow splints, humming the names of the dead who taught her the craft.",
        { keywords: ["lifelink"] },
      ),
    ),
    at(
      "rare",
      C(
        "Barrow-raisers of the Plain",
        "grave",
        5,
        4,
        5,
        "A whole village hauls chalk-white stones up the slope to raise a new barrow for the year's dead, singing the names as they pull.",
        { keywords: ["trample"], trigger: "mourning" },
      ),
    ),
    at(
      "common",
      S(
        "Hands of the Ancestors",
        "Instant",
        "grave",
        1,
        "pump",
        2,
        "A farmer straining at a stuck plough feels the weight lift, as if many unseen hands had taken the beam beside her.",
      ),
    ),
    at(
      "common",
      S(
        "Fling the Hearth Coal",
        "Instant",
        "ember",
        1,
        "damage",
        2,
        "A woman snatches a coal from the hearth with iron tongs and flings it at a fox slinking toward the hens.",
      ),
    ),
    at(
      "uncommon",
      S(
        "Barrow-side Funeral Meal",
        "Instant",
        "grave",
        2,
        "heal",
        4,
        "Mourners break the funeral loaf beside the barrow and pass it hand to hand until every guest has eaten.",
      ),
    ),
    at(
      "rare",
      S(
        "Roll the Barrow Stone Shut",
        "Instant",
        "grave",
        2,
        "shield",
        8,
        "Kinsfolk heave the great stone across the barrow mouth as the storm breaks over the plain and the river rises.",
      ),
    ),
    at(
      "common",
      S(
        "Plant Beside the Barrows",
        "Sorcery",
        "grave",
        3,
        "rally",
        1,
        "The whole village plants the field beside the barrows together, each household sowing its own row and singing as it goes.",
      ),
    ),
    at(
      "uncommon",
      S(
        "Speak the Names at Sowing",
        "Sorcery",
        "grave",
        2,
        "recall",
        1,
        "Before the first seed goes in, the eldest speaks every name the village remembers, and the children repeat each one after her.",
      ),
    ),
    at(
      "rare",
      S(
        "The Long Remembering",
        "Sorcery",
        "grave",
        4,
        "draw",
        3,
        "Through the longest night the households sit around the barrow fire and recite their dead, one lineage after another, until dawn.",
      ),
    ),
    at(
      "common",
      P(
        "Barrow-niche Tallow Lamp",
        "Artifact",
        "grave",
        2,
        "mana-rock",
        "A clay tallow lamp burns in a niche of the barrow wall, its rim worn smooth by generations of hands.",
      ),
    ),
    at(
      "uncommon",
      P(
        "Carved Ancestor Post",
        "Artifact",
        "grave",
        3,
        "sanctuary",
        "A tall carved post stands at the field's edge, its many faces worn smooth by weather and garlanded with fresh barley.",
      ),
    ),
    at(
      "uncommon",
      P(
        "Clay Ember-pot",
        "Artifact",
        "ember",
        2,
        "mana-rock",
        "A lidded clay pot carries live embers from the old hearth to a new house, as every family on the plain does at a wedding.",
      ),
    ),
    at(
      "rare",
      P(
        "Room by the Barrow Fire",
        "Enchantment",
        "grave",
        4,
        "welcome",
        "Each newcomer to the village is led to the barrow fire and told the names of the dead, and only then handed bread.",
      ),
    ),
    H(
      "Rememberer of the River Plain",
      "grave",
      5,
      4,
      [
        [1, "shield", 2],
        [-2, "recall", 1],
        [-7, "rally", 3],
      ],
      "An invented rememberer in a grey wool cloak, a bead knotted on his cords for every name he keeps, stands at the barrow mouth as the village gathers at dusk.",
    ),
  ]),
  ...strand("Stone", [
    at(
      "common",
      C(
        "Hilltop Stone Runner",
        "ember",
        1,
        2,
        1,
        "A young hunter sprints up the bare hill to slap the raw standing stone first, her rivals strung out on the slope behind her.",
        { keywords: ["haste"] },
      ),
    ),
    at(
      "common",
      C(
        "Terrace-mouth Spider",
        "grave",
        2,
        1,
        2,
        "A pale venomous spider spins its web across a doorway in the ancient chalk terraces, where no one has walked for longer than anyone remembers.",
        { keywords: ["deathtouch"] },
      ),
    ),
    at(
      "common",
      C(
        "Fire-hardened Spear Thrower",
        "ember",
        4,
        4,
        3,
        "Beside the raw stone at the ford, a hunter hurls a fire-hardened spear that splinters a raider's hide shield.",
        { effect: "damage", amount: 1 },
      ),
    ),
    at(
      "common",
      C(
        "Cave Bear of the High Pass",
        "ember",
        4,
        4,
        4,
        "A cave bear roused early from its winter sleep rears in the mouth of its den, snow sliding from its shoulders, and the hunters back away.",
        { keywords: ["daunt"] },
      ),
    ),
    at(
      "common",
      C(
        "Cairn-top Archer",
        "grave",
        2,
        1,
        3,
        "An archer kneels on a moss-grown cairn with an arrow nocked, watching the hawks that harry the lambing flock.",
        { keywords: ["reach"] },
      ),
    ),
    at(
      "uncommon",
      C(
        "Mist-wader of the Fen-courts",
        "grave",
        3,
        2,
        3,
        "A figure of the fen-courts wades through reed water at dusk, face hidden in a deep hood, a willow staff trailing a mist so cold the reeds frost where it touches.",
        { keywords: ["deathtouch"] },
      ),
    ),
    at(
      "uncommon",
      C(
        "Storm-beach Coracle Crew",
        "ember",
        4,
        4,
        3,
        "Two fishers drive their hide coracle through the breakers and leap ashore before the wave falls back.",
        { keywords: ["haste"] },
      ),
    ),
    at(
      "uncommon",
      C(
        "Pilgrim on the Chalk Steps",
        "grave",
        3,
        2,
        4,
        "A pilgrim climbs the immense chalk terraces with a kinsman's bones bundled in linen to house there, though no one living knows who cut the steps.",
        { trigger: "mourning" },
      ),
    ),
    at(
      "uncommon",
      C(
        "Star-carver of the Shingle",
        "ember",
        3,
        2,
        3,
        "On the shingle beach a carver cuts a falling star into driftwood as her grandmother told it, and the children watching repeat the telling back to her.",
        { effect: "draw", amount: 1 },
      ),
    ),
    at(
      "rare",
      C(
        "Giant Crossing the High Moor",
        "ember",
        5,
        5,
        4,
        "Far off through the moor mist a giant strides between the hills, each step shaking frost from the heather, while herders watch from a cairn.",
        { keywords: ["daunt", "trample"] },
      ),
    ),
    at(
      "common",
      S(
        "Brace Against the Landslide",
        "Instant",
        "ember",
        2,
        "pump",
        3,
        "A hunter sets her shoulder to a sliding boulder on the mountain path and holds it for one long breath while her kin scramble clear.",
      ),
    ),
    at(
      "common",
      S(
        "Roll the Burning Log",
        "Instant",
        "ember",
        2,
        "damage",
        3,
        "Herders roll a blazing log down the slope into the raiders climbing toward the hill stone.",
      ),
    ),
    at(
      "uncommon",
      S(
        "Call the Hunter's Shade",
        "Instant",
        "grave",
        2,
        "recall",
        1,
        "At the barrow mouth a caller shakes a bone rattle, and a fallen hunter's pale shade steps out of the smoke to stand with the living once more.",
      ),
    ),
    at(
      "rare",
      S(
        "Lost to the High Cold",
        "Instant",
        "grave",
        4,
        "destroy",
        1,
        "A raider who chased the herders past the last cairn walks on into the white of the high cold, and his tracks end in the snow.",
      ),
    ),
    at(
      "common",
      S(
        "Fire the Heather",
        "Sorcery",
        "ember",
        3,
        "damage",
        4,
        "Herders set the heather alight along the ridge, and a wall of flame rolls downhill toward the raiders' camp.",
      ),
    ),
    at(
      "uncommon",
      S(
        "Snared in the Fen Reeds",
        "Sorcery",
        "grave",
        2,
        "bind",
        1,
        "Reeds at the fen-court margin wind around a raider's ankles and hold him fast in the shallows until the mist lifts.",
      ),
    ),
    at(
      "rare",
      S(
        "Bring Down the Scree",
        "Sorcery",
        "ember",
        5,
        "damage",
        6,
        "Mountain folk lever a ledge of scree loose, and it roars down the gully onto the raiders' camp below.",
      ),
    ),
    at(
      "common",
      P(
        "Pyrite Strike-stones",
        "Artifact",
        "ember",
        2,
        "mana-rock",
        "Two strike-stones, flint and pyrite, rest on a leather pouch beside a ring of hearth stones and a nest of dry tinder.",
      ),
    ),
    at(
      "uncommon",
      P(
        "The Longest-night Fires",
        "Enchantment",
        "ember",
        3,
        "watchfire",
        "On the longest night a fire burns beside every raw standing stone, each in sight of the next across the dark hills.",
      ),
    ),
    at(
      "uncommon",
      P(
        "Three Valleys, One Fire",
        "Enchantment",
        "ember",
        4,
        "anthem",
        "Herders, hunters and fishers from three valleys gather around the raw stone by the ford, older than any of their peoples, to share one fire.",
      ),
    ),
    at(
      "rare",
      P(
        "Bone Terraces of the South",
        "Artifact",
        "grave",
        4,
        "sanctuary",
        "Terrace upon terrace of chalk-cut burial steps covers a whole hillside, older than any people who now climb them with their dead.",
      ),
    ),
    H(
      "Fire-keeper of the Raw Stones",
      "ember",
      5,
      4,
      [
        [1, "damage", 1],
        [-3, "damage", 4],
        [-6, "rally", 2],
      ],
      "An invented fire-keeper wrapped in smoke-dark furs kneels to light the fire beside a raw standing stone as the hills go dark around her.",
    ),
  ]),
  ...(
    [
      [
        "Dawn over the Chalk Downs",
        "dawn",
        "Radiance",
        "Morning sun over rolling chalk downs, a white track worn along the ridge and a single raw stone on the skyline.",
      ],
      [
        "Driftwood Shingle Beach",
        "tide",
        "Tide",
        "A shingle beach under a grey sky, driftwood stacked above the tide line and hide boats drawn up on the stones.",
      ],
      [
        "Barrow Field at Dusk",
        "grave",
        "Grave",
        "Low grassy barrows in a river-plain field at dusk, each with a stone at its door and a path worn through the grass to it.",
      ],
      [
        "Beehive Kilns in the Valley",
        "ember",
        "Flame",
        "Clay pits and squat beehive kilns smoking in a mountain valley, firewood stacked against the slope.",
      ],
      [
        "Wild Ford Meadow",
        "grove",
        "Verdancy",
        "A wild meadow running down to a shallow ford, willows on the bank and deer tracks pressed into the mud.",
      ],
      [
        "Ore-streaked Mountain Scree",
        "ember",
        "Stone",
        "Red-streaked scree slopes beneath a mountain wall, an ore vein glinting where the rock has split.",
      ],
    ] as const
  ).map(([name, color, tradition, flavor]) => ({
    ...R(name, color, [color], "common", flavor),
    tradition,
  })),
  {
    ...R(
      "Smoking Cairn Ridge",
      "ember",
      ["ember", "grave"],
      "uncommon",
      "A ridge of old cairns where herders burn their winter fires, smoke drifting low over the stones.",
    ),
    tradition: "Flame",
  },
  {
    ...R(
      "Ash-pit of the Old Hearths",
      "grave",
      ["grave", "ember"],
      "uncommon",
      "A ring of hearth pits where a village has cooked for generations, the grey ash heaped beside a cluster of family barrows.",
    ),
    tradition: "Spirit",
  },
  {
    ...R(
      "Barrow-side Barley Strips",
      "grave",
      ["grave", "grove"],
      "rare",
      "Strips of green barley sown right up to the doors of the barrows, as the river-plain households have always sown them.",
    ),
    tradition: "Spirit",
  },
  {
    ...R(
      "Shingle Fire-pits of the Coast",
      "ember",
      ["ember", "tide"],
      "rare",
      "Driftwood fire-pits glowing on a shingle beach at dusk, the surf pale beyond them and nets drying on poles.",
    ),
    tradition: "Tide",
  },
  {
    ...at(
      "rare",
      P(
        "The Lineages Kept by Heart",
        "Enchantment",
        "grave",
        4,
        "archive",
        "In a ring of firelight the old ones recite lineage after lineage by heart while the young repeat every name, and nothing is written down.",
      ),
    ),
    tradition: "Spirit",
  },
  {
    ...at(
      "rare",
      S(
        "A Lamp at Every Barrow",
        "Sorcery",
        "grave",
        5,
        "rally",
        3,
        "On the night of remembering every household on the river plain lights a lamp at its barrow, and the lamps run on to the horizon.",
      ),
    ),
    tradition: "Spirit",
  },
  {
    ...H(
      "Teller of the Drowned Star",
      "ember",
      5,
      4,
      [
        [1, "pump", 2],
        [-2, "damage", 3],
        [-6, "draw", 3],
      ],
      "An invented coast teller in a sealskin cloak holds up a carved driftwood star before a fireside circle while the surf breaks in the dark behind her.",
    ),
    tradition: "Star",
  },
  {
    ...H(
      "Grandmother on the Barrow",
      "grave",
      5,
      5,
      [
        [1, "drain", 1],
        [-3, "recall", 1],
        [-6, "rally", 3],
      ],
      "An invented grandmother sits on the barrow at sunset with the youngest child in her lap, naming the dead for her one by one.",
    ),
    tradition: "Grave",
  },
];

export const unwrittenCards: Card[] = entries.map((entry, i) =>
  composeCard(unwrittenSet, entry, i, entry.tradition ?? "Stone"),
);

export const unwrittenLore = {
  place: "The Anvilheights, the river plains and the southern chalklands",
  question: "Before anyone wrote it down, what did people already owe?",
  account:
    "Every people in Theandril keeps a story of the beginning, and no account of the world's making is attested by any witness. The mountain peoples, the deep-folk of the Anvilheights foremost, told of a world fired like a vessel and flawed, so that work was worship: to forge, to mend, to shore up the crack. The hearth peoples of the river plains taught a first bargain between the land and the dead: plant and build, and remember. Along the coasts they told of a star fallen burning into the first sea. Older than all of them are the things a sober witness can touch: raw standing stones on hilltops and fords, the bone terraces of the southern chalklands, the deep-folk and the fen-courts, giants in three reliable accounts, and the dead, who accumulate.",
  uncertainty:
    "The Kiln, the First Bargain and the Drowned Star are tellings ranked by their believers, not their truth. This set shows people keeping them, never the making itself. Who set the hilltop stones and who cut the chalkland terraces is unknown; the cards show both already old. The things of the far places sent no envoy and appear only at a distance.",
  keeperNote: "The oldest debts are the ones nobody wrote down.",
  typeNotes: {
    "Basic Resource":
      "Downs, shingle, barrow field and clay pit: the oldest places a witness can still walk.",
    "Special Resource":
      "A place where two habits meet: the fire and the barrow, the field and the dead, the beach and its story.",
    Creature:
      "Miners, farmers, hunters and the elder things beside them, each keeping what was owed before anyone counted it.",
    Instant:
      "A choice made at the kiln mouth, the barrow door or the hill stone, with no record to consult.",
    Sorcery:
      "Work a whole valley or plain does together, learned by heart and repeated.",
    Artifact:
      "Bellows, lamps and posts: tools that carried the habits of the unwritten age.",
    Enchantment:
      "A custom kept by many hands, older than anyone's memory of how it started.",
    Hero: "A collector's figure for the unnamed people who kept the tellings before writing.",
  },
};

export const unwrittenContinuity =
  "The Unwritten World ends where The First Oaths begins, with nineteen hearths at Cold Ford. The Iron Covenant later built its doctrine on the Kiln, the Sepulchral Synod inherited the bone terraces, the Witnessry claimed the raw stones as waystones, and the Glass Coast still remembers the Drowned Star; none of those later histories is shown here.";

export const unwrittenFactions = [
  "faction.iron_covenant",
  "faction.sepulchral_synod",
  "faction.mire_courts",
  "faction.glass_tide",
] as const;

/** Four card-specific notes, as for every historical volume. */
export const unwrittenNotes: Record<string, string> = {
  "unwritten-world.3":
    "The Book records the Kiln as the mountain peoples' telling and the Iron Covenant's later doctrine. This potter sings it; the card does not say the world was fired.",
  "unwritten-world.9":
    "The Book attests the deep-folk of the mountains in every age, patient and closed, and describes nothing of their bodies. The warden's hood keeps that silence.",
  "unwritten-world.54":
    "Giants are attested in three reliable accounts and several hundred unreliable ones. This one is seen from far off, and the card claims nothing about where giants came from.",
  "unwritten-world.65":
    "The bone terraces are burial architecture on a scale no living people could explain; the Sepulchral Synod inherited them later. The painting shows them already old, with no builders.",
};

/** Ordinary-card recipes: forty basics and fifteen four-copy choices, no mythics. */
export const unwrittenRecipes = [
  {
    id: "owed-to-the-dead",
    name: "Owed to the Dead",
    colors: ["grave", "ember"] as ManaColor[],
    sets: ["unwritten-world", "reckoning"],
    plan: "Hold the ground with Doommarked guardians so every attack becomes a trade, and let Mourning companions charge the opposing hearth for each one that falls; recall the best of them. Skyborne attackers pass over the guardians, and refusing to trade starves the Mourning.",
    basics: ["unwritten-world.69", "unwritten-world.70"],
    choices: [
      "unwritten-world.23",
      "unwritten-world.28",
      "unwritten-world.24",
      "unwritten-world.37",
      "unwritten-world.29",
      "unwritten-world.50",
      "unwritten-world.52",
      "unwritten-world.25",
      "unwritten-world.31",
      "unwritten-world.32",
      "unwritten-world.12",
      "unwritten-world.57",
      "unwritten-world.17",
      "unwritten-world.15",
      "reckoning.1",
    ],
  },
  {
    id: "where-giants-walk",
    name: "Where the Giants Walk",
    colors: ["ember", "grave"] as ManaColor[],
    sets: ["unwritten-world", "the-quiet"],
    plan: "Daunt bears, wardens and giants make small blockers useless, Quickstep runners strike early and hill-fires burn the opposing hearth every turn. Trade with the runners early and keep two sturdy blockers ready for each Daunt attacker; lifegain outlasts the fires.",
    basics: ["unwritten-world.70", "unwritten-world.69"],
    choices: [
      "unwritten-world.45",
      "unwritten-world.7",
      "unwritten-world.30",
      "unwritten-world.4",
      "unwritten-world.9",
      "unwritten-world.48",
      "unwritten-world.47",
      "unwritten-world.54",
      "unwritten-world.26",
      "unwritten-world.12",
      "unwritten-world.56",
      "unwritten-world.59",
      "unwritten-world.63",
      "unwritten-world.2",
      "the-quiet.46",
    ],
  },
];

export const unwrittenRecipeDeck = (id: string): string[] | undefined => {
  const p = unwrittenRecipes.find((p) => p.id === id);
  return (
    p && [
      ...p.basics.flatMap((id) => Array<string>(20).fill(id)),
      ...p.choices.flatMap((id) => Array<string>(4).fill(id)),
    ]
  );
};
