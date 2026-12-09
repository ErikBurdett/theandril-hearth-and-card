export const roomNodes = {
  dining: { x: 410, y: 811, label: "The dining wing" },
  kitchen: { x: 315, y: 725, label: "The kitchen hearth" },
  serving: { x: 1100, y: 880, label: "The bar passage" },
  bar: { x: 1220, y: 920, label: "The brewer’s bar" },
  entrance: { x: 800, y: 865, label: "The front door" },
  foyer: { x: 900, y: 795, label: "The welcome rug" },
  east: { x: 1040, y: 737, label: "The counter aisle" },
  counter: { x: 1135, y: 663, label: "The shop counter" },
  middle: { x: 940, y: 645, label: "The center aisle" },
  shelves: { x: 829, y: 532, label: "Booster shelves" },
  north: { x: 667, y: 580, label: "The back aisle" },
  west: { x: 535, y: 637, label: "The reading corner" },
  book: { x: 404, y: 605, label: "The collection lectern" },
  table: { x: 725, y: 755, label: "The dueling table" },
  hearth: { x: 614, y: 791, label: "Beside the hearth" },
} as const;
export type RoomNode = keyof typeof roomNodes;
export const roomLinks: Record<RoomNode, RoomNode[]> = {
  dining: ["hearth", "kitchen"],
  kitchen: ["dining"],
  serving: ["entrance", "bar"],
  bar: ["serving"],
  entrance: ["foyer", "hearth", "serving"],
  foyer: ["entrance", "east", "table"],
  east: ["foyer", "counter", "middle"],
  counter: ["east"],
  middle: ["east", "shelves", "table"],
  shelves: ["middle", "north"],
  north: ["shelves", "west"],
  west: ["north", "book", "hearth"],
  book: ["west"],
  table: ["foyer", "middle", "hearth"],
  hearth: ["table", "entrance", "west", "dining"],
};
export const customerTypes = [
  {
    id: "smith",
    name: "Bera Kilnhand",
    role: "Dwarven smith",
    art: "customer.smith",
    greeting: "A good card is like a good tool. You keep it for years.",
  },
  {
    id: "merchant",
    name: "Orren Sallow",
    role: "Traveling merchant",
    art: "customer.merchant",
    greeting: "The roads brought me three rumors and a little spending money.",
  },
  {
    id: "herbalist",
    name: "Lethiel Fernwake",
    role: "Elven herbalist",
    art: "customer.herbalist",
    greeting:
      "Something from the Deepfen, perhaps. There are stories in those roots.",
  },
  {
    id: "knight",
    name: "Ser Hadrin Fell",
    role: "Cinder March knight",
    art: "customer.knight",
    greeting:
      "I have guarded that pass all winter. Tonight, let us guard a hearth.",
  },
  {
    id: "scholar",
    name: "Mara Quill",
    role: "Traveling scholar",
    art: "customer.scholar",
    greeting:
      "Master Kantonine. I hoped there might be a new chapter on your shelves.",
  },
  {
    id: "sailor",
    name: "Daven Greyquay",
    role: "Glass Tide sailor",
    art: "customer.sailor",
    greeting:
      "Solid ground, a warm room, and a fresh pack. That will do nicely.",
  },
  {
    id: "courier",
    name: "Nessa Reedpath",
    role: "Witness-road courier",
    art: "customer.courier",
    greeting: "One more bridge behind me. A quiet hand before the next.",
  },
  {
    id: "warden",
    name: "Tora Ashward",
    role: "Compact hearth warden",
    art: "customer.warden",
    greeting: "Keep the kettle warm. I brought a few stubborn old stories.",
  },
  {
    id: "antiquarian",
    name: "Vey Mossglass",
    role: "Itinerant antiquarian",
    art: "customer.antiquarian",
    greeting: "Even a broken promise leaves something worth remembering.",
  },

  {
    id: "bard",
    name: "Pella Copperstring",
    role: "Roadside balladeer",
    art: "customer.bard",
    greeting: "A song for the room, a story for my deck.",
  },
  {
    id: "beekeeper",
    name: "Adra Honeyreed",
    role: "Reedbound beekeeper",
    art: "customer.beekeeper",
    greeting:
      "My hives survived the rain. Let us see whether my defenders fare as well.",
  },
  {
    id: "ferryman",
    name: "Hobb Lanternwake",
    role: "Sallow ferryman",
    art: "customer.ferryman",
    greeting: "The last crossing is done. Deal me a little dry land.",
  },
  {
    id: "mason",
    name: "Dorr Slatefoot",
    role: "Covenant stone mason",
    art: "customer.mason",
    greeting: "I build slowly, but my walls tend to stay built.",
  },
  {
    id: "archivist",
    name: "Ysra Paleink",
    role: "Keeper of lost accounts",
    art: "customer.archivist",
    greeting: "Nothing is lost while someone remembers its place.",
  },
  {
    id: "lamplighter",
    name: "Mira Wickward",
    role: "Grey Weir lamplighter",
    art: "customer.lamplighter",
    greeting:
      "Every lamp is lit. Now let us see whose small light lasts longest.",
  },
  {
    id: "potter",
    name: "Jory Claythumb",
    role: "Roadside potter",
    art: "customer.potter",
    greeting: "Clay remembers every careless touch. So does a good opponent.",
  },
  {
    id: "mourner",
    name: "Sella Bellrest",
    role: "Traveling memorial keeper",
    art: "customer.mourner",
    greeting:
      "I carry names, not omens. There is room for joy beside remembrance.",
  },
  {
    id: "glasswright",
    name: "Iven Shardwake",
    role: "Glass Tide glasswright",
    art: "customer.glasswright",
    greeting: "A little heat, a steady hand, and the river becomes a mirror.",
  },
  {
    id: "hedger",
    name: "Branna Briarstitch",
    role: "Sallow hedge tender",
    art: "customer.hedger",
    greeting:
      "The path grows back if nobody walks it. Shall we keep a few stories alive?",
  },
  {
    id: "winterguest",
    name: "Odel Rimefolio",
    role: "Northern guestbook scribe",
    art: "customer.winterguest",
    greeting:
      "Snow makes every road a blank page. I have come to borrow some ink.",
  },
  // Ten guests added 2026-12-06, one for each recipe that had no guest at the
  // table. Hearth & Card additions in RR 2447, not characters from the lore;
  // their cultures follow the faction bible, their names and lines are new.
  {
    id: "measurer",
    name: "Tamsin Lidwater",
    role: "Cistern Assembly measure reader",
    art: "customer.measurer",
    greeting:
      "I read the water measure aloud before every share. Tonight I would rather read your shelves.",
  },
  {
    id: "shorevoice",
    name: "Ulema Tidering",
    role: "Brine Choir shore delegate",
    art: "customer.shorevoice",
    greeting:
      "My pool court sent me with three questions and one coin. The coin is for a pack.",
  },
  {
    id: "quartermaster",
    name: "Corra Paidclear",
    role: "Unsealed Companies quartermaster",
    art: "customer.quartermaster",
    greeting:
      "Pay what you owe and owe nothing you did not agree to. That goes for card prices too.",
  },
  {
    id: "attendant",
    name: "Tessaly Openward",
    role: "Lantern Hospice attendant",
    art: "customer.attendant",
    greeting:
      "My rounds are finished and someone else is minding the shutters. A warm corner would be welcome.",
  },
  {
    id: "tallykeeper",
    name: "Wemm Stillbead",
    role: "Underhush Exchange tally keeper",
    art: "customer.tallykeeper",
    greeting:
      "Your room keeps a good hush. Mind if I lay my tally beads beside the cards?",
  },
  {
    id: "ringspeaker",
    name: "Hadda Crosscord",
    role: "Manytrack Moot ring speaker",
    art: "customer.ringspeaker",
    greeting:
      "I had to duck beneath your lintel, keeper. A low door is still a kind door.",
  },
  {
    id: "observer",
    name: "Cassia Threadweight",
    role: "Velvet Meridian night observer",
    art: "customer.observer",
    greeting:
      "The sky is clouded, so I came to observe something else. Your shelves will do.",
  },
  {
    id: "seedkeeper",
    name: "Wessa Seedjar",
    role: "Emberwake seed keeper",
    art: "customer.seedkeeper",
    greeting:
      "My garden came through another burning season. I brought the harvest money.",
  },
  {
    id: "granary",
    name: "Ansel Barleyhook",
    role: "Sallow granary steward",
    art: "customer.granary",
    greeting:
      "Harvest is in and the granary is counted twice. I have earned one quiet evening.",
  },
  {
    id: "signalrider",
    name: "Kesta Flintride",
    role: "Cinder March signal rider",
    art: "customer.signalrider",
    greeting:
      "I rode in ahead of the weather. The next beacon is a day north; there is time for one game.",
  },
  // Six guests added 2026-12-06 from present-day cultures that had no face at
  // the table: the Red Sluice Directorate, Vesper Court, Margin Observance,
  // Cairnwing Concord, Sable Steppe and Rimehorn Clans. Hearth & Card
  // additions in RR 2447, not characters from the lore; their names avoid the
  // faction bible's character seeds. Each is a second pilot for a recipe its
  // culture's cards appear in (Rimehorn's are in no recipe, so Rekindled
  // Fellowship), with a personality its first pilot does not use.
  {
    id: "gateforeman",
    name: "Hollis Lockeleven",
    role: "Red Sluice gate-crew foreman",
    art: "customer.gateforeman",
    greeting:
      "The night crew has the gates. I have one dry evening, and the schedule says I may spend it here.",
  },
  {
    id: "provisionclerk",
    name: "Renna Vinewell",
    role: "Vesper Court provision clerk",
    art: "customer.provisionclerk",
    greeting:
      "I copy terms for the valley households, and I make sure each one has a way to end. Tonight my own shift has ended.",
  },
  {
    id: "copyist",
    name: "Ione Gapwright",
    role: "Margin Observance copyist",
    art: "customer.copyist",
    greeting:
      "I copy what survives, gaps included. Your shelves have a gap where my next pack should be.",
  },
  {
    id: "liftloader",
    name: "Tavi Coldledge",
    role: "Cairnwing Concord lift-port loader",
    art: "customer.liftloader",
    greeting:
      "Down from the ledges with a full lift and an empty purse. One of those will change tonight.",
  },
  {
    id: "tackmender",
    name: "Neva Longhalter",
    role: "Sable Steppe tack mender",
    art: "customer.tackmender",
    greeting:
      "The camp moves on at first light. I mend reins until then, unless someone deals me in.",
  },
  {
    id: "sheltersteward",
    name: "Eska Drifthold",
    role: "Rimehorn shelter steward",
    art: "customer.sheltersteward",
    greeting:
      "The pass is shut until the thaw, so the shelter can spare me. Is there room by the fire?",
  },
  // Five guests added 2026-12-07 from the factions that still had no face at
  // the table: the Sepulchral Synod, Mire Courts, Morrow Spore, Saltwind
  // Remnant and Wardhall Remnant. Hearth & Card additions in RR 2447, not
  // characters from the lore; their names avoid the faction bible's character
  // seeds. The Synod carter is a living caravan worker. Each is a second pilot
  // for a recipe carrying their faction's cards, with a personality that
  // recipe's first pilot does not use.
  {
    id: "caravancarter",
    name: "Marit Drywell",
    role: "Sepulchral Synod caravan carter",
    art: "customer.caravancarter",
    greeting:
      "The caravan rests while the axles are re-pinned. I have counted every seed sack twice; tonight I would like to count something else.",
  },
  {
    id: "seasonherald",
    name: "Ilvanne Rainholt",
    role: "Mire Court season herald",
    art: "customer.seasonherald",
    greeting:
      "The court sits again at the turn of the season. Until then my errands are done, and I am in no hurry.",
  },
  {
    id: "shelfkeeper",
    name: "Ellet Underleaf",
    role: "Morrow Spore seed-shelf keeper",
    art: "customer.shelfkeeper",
    greeting:
      "We cleared a fallen elm this week and planted three saplings where it lay. I'd say that earns a night off.",
  },
  {
    id: "soundinghand",
    name: "Wenna Leadline",
    role: "Saltwind Remnant sounding hand",
    art: "customer.soundinghand",
    greeting:
      "Our hull is pledged to one creditor, and only one. My evening, though, is free.",
  },
  {
    id: "bracewright",
    name: "Stellan Plumbline",
    role: "Wardhall Remnant brace-wright",
    art: "customer.bracewright",
    greeting:
      "The hall inspected the bridge north of here, and it stands. Now I'll see whether your tables do.",
  },
  // Two guests added 2026-12-09 to play the recipes of The Unwritten World.
  // Hearth & Card additions in RR 2447, not characters from the lore; their
  // names avoid the faction bible's character seeds. The faction bible keeps
  // the First Bargain and remembrance as Ashen Compact household practice, and
  // the Kiln as the Iron Covenant's faith; neither guest claims the tellings
  // are true.
  {
    id: "turfcutter",
    name: "Rhosa Turfwright",
    role: "Ashen Compact barrow-turf cutter",
    art: "customer.turfcutter",
    greeting:
      "Three family barrows re-turfed today, and every name on the lane spoken over them. Now I can sit down.",
  },
  {
    id: "kilnfirer",
    name: "Ulla Seamfast",
    role: "Iron Covenant valley kiln-firer",
    art: "customer.kilnfirer",
    greeting:
      "The valley kilns are banked until the next ore comes down. I'll play while they cool, and I don't play slowly.",
  },
] as const;
/** Public tactical personalities for rivals; the engine never reads hidden cards for them. */
export const rivalProfiles = [
  "steady",
  "aggressive",
  "defensive",
  "reactive",
  "recursive",
  "evasive",
  "hero",
] as const;
export type RivalProfile = (typeof rivalProfiles)[number];
/** Original tavern guests; adaptations, not canonical historical people. */
export const duelists = (
  [
    {
      customer: "herbalist",
      rivalry: {
        first:
          "Roots come back after a hard winter. So do my companions. Let us see which of us is more patient.",
        won: "You cleared my table twice, and twice it grew back. Patience is a kind of strength.",
        lost: "Well pruned. I will let the fallen rest a while before I ask them to return.",
        drawn:
          "Both gardens bare at once. The ground will keep the seeds for next time.",
      },
      profile: "recursive",
      deck: "recursion",
      manner: "Patient · trades and recovery",
    },
    {
      customer: "sailor",
      rivalry: {
        first:
          "Keep your eyes on the sky, keeper. The river has taught me to go around things.",
        won: "Nothing of yours could reach my gulls. Next time, bring a net.",
        lost: "You found the one wall I could not fly over. Fair sailing, that.",
        drawn:
          "Two ships, one tide, and neither reaches shore first. I have seen stranger crossings.",
      },
      profile: "evasive",
      deck: "tempo",
      manner: "Tricky · Skyborne and responses",
    },
    {
      customer: "smith",
      rivalry: {
        first: "I do not wait for the iron to cool. Expect me early.",
        won: "Struck while it was hot. You will want blockers on the table sooner.",
        lost: "You held the line until my hammer tired. That is good work.",
        drawn: "We both hit the anvil at once. Nobody got the blade.",
      },
      profile: "aggressive",
      deck: "cinder",
      manner: "Direct · quick creature pressure",
    },
    {
      customer: "scholar",
      rivalry: {
        first:
          "I read before I write, and I answer before I act. Cast carefully.",
        won: "Every important spell of yours met a footnote. Perhaps bait me with a lesser one first.",
        lost: "I held my answers too long and the question moved on. Noted, keeper.",
        drawn: "An unfinished chapter. I will bring a sharper pen.",
      },
      profile: "reactive",
      deck: "witness",
      manner: "Studious · answers and card draw",
    },
    {
      customer: "knight",
      rivalry: {
        first:
          "A charge decides more than a siege. I intend to prove it at your table.",
        won: "Your gate opened a turn too late. Hold your defenders back when the March rides.",
        lost: "A charge broken on a patient wall. I salute the wall.",
        drawn: "Two banners down together. The pass has seen such days.",
      },
      profile: "aggressive",
      deck: "cinder",
      manner: "Bold · combat and burn",
    },
    {
      customer: "merchant",
      rivalry: {
        first:
          "Every threat has a price, and I usually carry the coin to remove it.",
        won: "I bought every piece you put down. Bring more than one good bargain.",
        lost: "You offered more than I could buy. A merchant knows when the market has turned.",
        drawn: "Even trade. The ledger balances and nobody profits.",
      },
      profile: "reactive",
      deck: "embers",
      manner: "Relentless · removal and recovery",
    },
    {
      customer: "courier",
      rivalry: {
        first:
          "I keep what I carry. You will have to come through my companions to reach me.",
        won: "You spent your strength on my shields. Try going around them next time.",
        lost: "The bridge held until you found the far bank. A fair delivery.",
        drawn: "Both letters lost in the same river. We will write again.",
      },
      profile: "defensive",
      deck: "lantern",
      manner: "Watchful · protection and responses",
    },
    {
      customer: "warden",
      rivalry: {
        first: "A warm hearth and ready defenders. Come in, and come slowly.",
        won: "My companions outlasted yours. Growth beats haste over a long evening.",
        lost: "You struck before my hearth was warm. Well timed.",
        drawn: "Two tired households. There is still bread for both.",
      },
      profile: "defensive",
      deck: "fellowship",
      manner: "Welcoming · healing and growth",
    },
    {
      customer: "antiquarian",
      rivalry: {
        first:
          "What falls at my table tends to be remembered, and what is remembered tends to return.",
        won: "Every companion you removed came back with a grudge. Answer the memory, not just the card.",
        lost: "You left nothing worth recovering. A tidy, cruel victory.",
        drawn: "Two empty shelves. Something will be found for next time.",
      },
      profile: "recursive",
      deck: "embers",
      manner: "Persistent · mourning and removal",
    },

    {
      customer: "bard",
      rivalry: {
        first:
          "My songs need a lead. Expect a Hero on the table before the second verse.",
        won: "The chorus carried it. Strike the singer before the song gets going.",
        lost: "You silenced my lead early. The rest of the band could not carry it.",
        drawn: "A duet with no ending. Audiences hate those.",
      },
      profile: "hero",
      deck: "shelter",
      manner: "Welcoming · arrivals, recovery and rally",
    },
    {
      customer: "beekeeper",
      rivalry: {
        first: "The hive swarms before the keeper is ready. So do I.",
        won: "A swarm early is worth a dragon late. Block small, block early.",
        lost: "You smoked the hive calm before it could sting. Clever keeper.",
        drawn: "Both of us stung out at once. The honey keeps.",
      },
      profile: "aggressive",
      deck: "wildfire",
      manner: "Brisk · growth and early pressure",
    },
    {
      customer: "ferryman",
      rivalry: {
        first:
          "I take the quiet crossings. Watch for what comes over the water, not across it.",
        won: "You guarded the road and I took the river. A ferryman's habit.",
        lost: "You met me at the landing with a lantern. Nothing to be done about that.",
        drawn: "The current took both boats. We will meet on the far bank.",
      },
      profile: "evasive",
      deck: "river",
      manner: "Flowing · evasion and recovery",
    },
    {
      customer: "mason",
      rivalry: {
        first: "I lay each stone where it will stay. Try moving one.",
        won: "You wore yourself out on my wall. Walls are what I do.",
        lost: "You found the loose stone. Every wall has one, if you are patient.",
        drawn: "Two walls, no roof. Still a dry night.",
      },
      profile: "defensive",
      deck: "relics",
      manner: "Deliberate · relics and lasting defenders",
    },
    {
      customer: "archivist",
      rivalry: {
        first: "I keep an account of every threat. Most of them end up filed.",
        won: "Each of your important spells was noted and answered. Vary the ledger.",
        lost: "I answered the wrong page. The account is yours this time.",
        drawn: "A ledger closed in balance. Rare, and oddly satisfying.",
      },
      profile: "reactive",
      deck: "binding",
      manner: "Measured · answers and remembered threats",
    },
    {
      customer: "lamplighter",
      rivalry: {
        first:
          "A small light that cannot be reached outlasts a big one that can.",
        won: "You never reached my lamps. Bring something that can climb.",
        lost: "You had the reach to snuff every wick. Dark, but fair.",
        drawn: "Both lamps out together. Dawn will come anyway.",
      },
      profile: "evasive",
      deck: "candlewatch",
      manner: "Watchful · protection and evasion",
    },
    {
      customer: "potter",
      rivalry: {
        first: "I shape fast and fire early. Slow hands lose the pot.",
        won: "Fired before you set. Keep a blocker for the first kiln.",
        lost: "You let my clay cool. A patient hand beats a quick one, sometimes.",
        drawn: "Both pots cracked in the kiln. There is more clay.",
      },
      profile: "aggressive",
      deck: "kiln",
      manner: "Impatient · quick pressure and growth",
    },
    {
      customer: "mourner",
      rivalry: {
        first:
          "I defend what I carry, and I carry a great deal. Take your time.",
        won: "Each companion you sent was met and remembered. Try the air, or many at once.",
        lost: "You broke through the quiet. I will add this evening to my names.",
        drawn: "Both bells rung at once. A strange, fair silence.",
      },
      profile: "defensive",
      deck: "funeral",
      manner: "Gentle · defense and recovery",
    },
    {
      customer: "glasswright",
      rivalry: {
        first:
          "My Hero is the mirror; my spells are the light. Watch which one you answer.",
        won: "You spent your answers on my spells, and my Hero finished the work. Mind the mirror.",
        lost: "You broke the mirror before it caught the light. Cleanly done.",
        drawn:
          "Two mirrors facing. Nobody can tell which reflection fell first.",
      },
      profile: "hero",
      deck: "mirror",
      manner: "Cunning · spellcraft and responses",
    },
    {
      customer: "hedger",
      rivalry: {
        first: "Cut my hedge if you like. Hedges grow back thicker.",
        won: "Every trade favored the briar. Do not fight me stem for stem.",
        lost: "You went over rather than through. The hedge admits defeat.",
        drawn: "Both paths overgrown. We will cut them again.",
      },
      profile: "recursive",
      deck: "thicket",
      manner: "Stubborn · trades and recursion",
    },
    {
      customer: "winterguest",
      rivalry: {
        first:
          "I write slowly and answer only what matters. Do not expect me to waste ink.",
        won: "I answered the few spells that counted and let the rest drift. Keep your ink dry.",
        lost: "I held my answers for a storm that never came. A page for you, keeper.",
        drawn: "Snow on both ledgers. The season decides nothing.",
      },
      profile: "reactive",
      deck: "winter",
      manner: "Patient · restraint and drain",
    },
    {
      customer: "measurer",
      rivalry: {
        first:
          "Where I live, every allocation is read aloud. I will play the same way: openly, and in order.",
        won: "You spent your attackers before my measure ran dry. Keep something back for the long season.",
        lost: "You stretched my shields across too many small attacks. A fair reading; I will not challenge it.",
        drawn:
          "Both cisterns empty on the same day. The committee would call that a shared hardship.",
      },
      profile: "evasive",
      deck: "common-works",
      manner: "Exacting · Skyborne, binding and Spellcraft",
    },
    {
      customer: "shorevoice",
      rivalry: {
        first:
          "At home a proposal stands only when every settlement answers. Let us see whether your table answers mine.",
        won: "My companions answered together and your spells found no single voice to silence. Strike before the rally.",
        lost: "You broke my engine before the chorus finished. That was a fair reply, and I heard it.",
        drawn:
          "Every voice fell silent at once. The Choir would record a tie, not a verdict.",
      },
      profile: "reactive",
      deck: "maintained-fellowship",
      manner: "Harmonious · Recordwork, counters and rally",
    },
    {
      customer: "quartermaster",
      rivalry: {
        first:
          "My company signs short terms with clear exits. This duel is one evening long, and I mean to earn my pay.",
        won: "My veterans came back from the discard pile because their contracts were not finished. End them for good.",
        lost: "You outlasted my roll. Settled fairly; I will mark the account paid.",
        drawn:
          "Both companies broken on the same field. Nobody collects tonight.",
      },
      profile: "recursive",
      deck: "freely-given",
      manner: "Dutiful · Mourning, recall and drain",
    },
    {
      customer: "attendant",
      rivalry: {
        first:
          "At the hospice we weigh each admission with care. At your table I will admit every companion I can.",
        won: "Each companion you sent away came back into my care. You will need a quicker hand, keeper.",
        lost: "You reached the hearth before my shelter was ready. I will rest, then return to the door.",
        drawn:
          "Both hearths dark together. Even attendants are allowed a night off.",
      },
      profile: "steady",
      deck: "open-door-service",
      manner: "Caring · Hearthbond and recovery",
    },
    {
      customer: "tallykeeper",
      rivalry: {
        first:
          "In the galleries every lease says who may make noise, and when. My turns will be quiet and my guards will stay put.",
        won: "My guard held until the gallery filled. Remove the guard first; the rest follows.",
        lost: "You found the gap in my lease before I finished the tally. Well listened.",
        drawn: "Both galleries sealed at once. A rare silence, even for us.",
      },
      profile: "steady",
      deck: "every-threshold",
      manner: "Unhurried · Rootfast guards and growth",
    },
    {
      customer: "ringspeaker",
      rivalry: {
        first:
          "At the moot we begin by asking who must be heard. Tonight I suppose it is just the two of us.",
        won: "Every road I opened brought another traveler to the table. Close the gathering ground early.",
        lost: "You cut my roads before the ring could fill. Fair use of the field.",
        drawn:
          "Both rings empty together. The moot would call that a season with no harvest.",
      },
      profile: "reactive",
      deck: "many-roads-together",
      manner: "Gathering · growth, welcome and rally",
    },
    {
      customer: "observer",
      rivalry: {
        first:
          "My school keeps more than one interpretation open. I keep more than one answer in hand.",
        won: "You played your strongest card into my held answer. Ask me two questions next time; I can answer only one.",
        lost: "You pressed before my measures settled. I will publish the error; it was mine.",
        drawn:
          "Two observations, equally unconfirmed. We shall have to measure again.",
      },
      profile: "reactive",
      deck: "provisional-answer",
      manner: "Provisional · held answers and Spellcraft",
    },
    {
      customer: "seedkeeper",
      rivalry: {
        first:
          "Where I come from, people argue about which fires are worth lighting. I only light the ones I can put out.",
        won: "Each answer I cast grew my companions a little more. Make me spend my answers early.",
        lost: "You pressed through before my growth took root. I will replant.",
        drawn:
          "Both fields burned bare together. Neither of us planned that recovery.",
      },
      profile: "aggressive",
      deck: "answer-in-practice",
      manner: "Practical · Quickstep and Spellcraft",
    },
    {
      customer: "granary",
      rivalry: {
        first:
          "My family says a great-grandmother of ours kept the village tallies when the far stones fell silent. I keep mine the same way: close to home.",
        won: "Every resource grew my fields a little more. Clear the near fields before they bear.",
        lost: "Your Skyborne companions passed right over my hedge. I will plant something taller.",
        drawn: "Both harvests failed together. A hard year, but a fair one.",
      },
      profile: "aggressive",
      deck: "near-fields",
      manner: "Rooted · Gather growth and Overrun",
    },
    {
      customer: "signalrider",
      rivalry: {
        first:
          "In the passes we light one fire and the next hill answers. I will not wait for yours.",
        won: "My riders struck before your blockers settled. Trade early, keeper, or the fire keeps burning.",
        lost: "You put out my beacon and the line went dark. Well answered.",
        drawn: "Both fires out on the same night. The pass will be very quiet.",
      },
      profile: "aggressive",
      deck: "beacon-to-beacon",
      manner: "Swift · Quickstep riders and beacon fire",
    },
    {
      customer: "gateforeman",
      rivalry: {
        first:
          "On the channels we hold the line until the water drops. I expect your attacks will drop too.",
        won: "You pushed at every gate at once, and every gate held. Spread your pressure thinner and something gives.",
        lost: "You found the one gate I left unwatched. I will note it in the register; that is how we mend things.",
        drawn:
          "Both channels overflowed together. The outlying farms always pay for that, so let us call it a warning.",
      },
      profile: "defensive",
      deck: "common-works",
      manner: "Guarded · binding, banners and Spellcraft",
    },
    {
      customer: "provisionclerk",
      rivalry: {
        first:
          "At court I address whoever signs. At your table, keeper, that means your Heroes.",
        won: "Your Heroes made promises your companions had to keep. I only held them to the terms.",
        lost: "You kept your Heroes out of my reach. A well-drafted contract; I would sign it myself.",
        drawn:
          "Both terms lapsed in the same hour. We renew, then, but in public.",
      },
      profile: "hero",
      deck: "freely-given",
      manner: "Formal · Heroes first, recall and drain",
    },
    {
      customer: "copyist",
      rivalry: {
        first:
          "We never discard a page, even a burned one. Expect what you defeat to come back to the table.",
        won: "You answered my companions, and I copied them back into play. A record is hard to end.",
        lost: "You left me nothing to copy. I will write that down too; an empty page is still evidence.",
        drawn:
          "Two incomplete records. The Observance would keep both and argue about them for years.",
      },
      profile: "recursive",
      deck: "provisional-answer",
      manner: "Meticulous · recovered attackers and held answers",
    },
    {
      customer: "liftloader",
      rivalry: {
        first:
          "In the lower ports a load goes up the moment it is tied. I play the same way.",
        won: "Every arrival pulled the next one up behind it. You were still checking the knots.",
        lost: "You cut my rope halfway up. Fair work; I will tie the next load tighter.",
        drawn:
          "Both lifts stalled between ledges. Someone below will have words for us.",
      },
      profile: "aggressive",
      deck: "many-roads-together",
      manner: "Eager · arrivals, growth and early pressure",
    },
    {
      customer: "tackmender",
      rivalry: {
        first:
          "The road moves with the camp, and the camp does not wait. Neither will my companions.",
        won: "You stayed behind your fences while I rode past them. Next time, leave a gate open.",
        lost: "You held the crossing and turned me back. A fair passage agreement; I will remember it.",
        drawn:
          "We both ran out of road on the same day. Split the grazing and call it even.",
      },
      profile: "aggressive",
      deck: "candlewatch",
      manner: "Restless · Skyborne pressure and protection",
    },
    {
      customer: "sheltersteward",
      rivalry: {
        first:
          "In the high cold we share the stores and answer the horn. Expect a long, even game.",
        won: "You spent your stores in the first storm. Steady rationing outlasts a hard winter.",
        lost: "You kept a fuller store than I counted. I owe your hearth a contribution.",
        drawn:
          "Both shelters burned down to the last log. We would share the walk to the next one.",
      },
      profile: "steady",
      deck: "fellowship",
      manner: "Even-handed · healing, growth and Steadfast defenders",
    },
    {
      customer: "caravancarter",
      rivalry: {
        first:
          "On the caravan roads we count what goes out and what comes back. Expect my companions to come back.",
        won: "You played as if nothing you lost would return. I keep better records than that.",
        lost: "You closed my ledger before I could carry anything forward. I will write the shortfall down plainly.",
        drawn:
          "Both ledgers closed on the same line. We carry the balance to the next stage.",
      },
      profile: "recursive",
      deck: "witness",
      manner: "Exact · Mourning companions and recalled threats",
    },
    {
      customer: "seasonherald",
      rivalry: {
        first:
          "In the Deepfen a hearing takes a season. I can be patient at a card table too.",
        won: "You pressed for a ruling before the season turned. The court never grants those.",
        lost: "You waited longer than I did. That happens rarely, and I will report it with respect.",
        drawn:
          "Neither side would give way. The court would call that a matter for next season.",
      },
      profile: "defensive",
      deck: "recursion",
      manner: "Ceremonial · healing, Highguard defenders and patience",
    },
    {
      customer: "shelfkeeper",
      rivalry: {
        first:
          "At home, what falls feeds what follows. Clear my companions if you like; they'll make good soil.",
        won: "You burned through your hand fast. I let mine grow back.",
        lost: "You cleared ground faster than I could replant. A fair harvest; I'll take the lesson home.",
        drawn: "Both fields lie fallow tonight. Next season, then.",
      },
      profile: "recursive",
      deck: "wildfire",
      manner: "Unhurried · trades, Gather and Overrun",
    },
    {
      customer: "soundinghand",
      rivalry: {
        first:
          "A keel is pledged only once. I play the same way: no promise I can't cover.",
        won: "You staked more than your board could cover. I only called in the pledge.",
        lost: "Your guarantee held at every point. I'll name you as a sound partner on the quay.",
        drawn:
          "Two short pledges, both honored, and nobody owes anybody. That's the best way to part.",
      },
      profile: "defensive",
      deck: "tempo",
      manner: "Careful · Spellcraft, protection and held defenders",
    },
    {
      customer: "bracewright",
      rivalry: {
        first:
          "At the hall nothing is approved until it has been tested under load. Show me your companions.",
        won: "You built fast and skipped the bracing. It showed as soon as the load came on.",
        lost: "Your work stood up to every test I set. I'll sign the certificate, and gladly.",
        drawn: "Both walls held and both cracked. We'll file a joint report.",
      },
      profile: "defensive",
      deck: "binding",
      manner: "Methodical · binding, Rootfast walls and drain",
    },
    {
      customer: "turfcutter",
      rivalry: {
        first:
          "Where I live we say every field owes the barrow beside it. Let's see what your table owes mine.",
        won: "Every companion you traded paid me something. That's how a debt gets settled.",
        lost: "You never let a single trade run my way. I'll speak your name at the lane's end, kindly.",
        drawn:
          "Both hearths emptied together. My grandmother would call that an even reckoning.",
      },
      profile: "recursive",
      deck: "owed-to-the-dead",
      manner: "Patient · Doommarked guardians, Mourning and recall",
    },
    {
      customer: "kilnfirer",
      rivalry: {
        first:
          "Every pot has a crack somewhere. The kiln finds it fast, and so do I.",
        won: "Your small blockers couldn't stand in front of anything big. I found the crack.",
        lost: "You kept two sturdy blockers back every turn. Good work; I'll fire it into memory.",
        drawn:
          "We both burned down together. Bank the kilns, and we'll fire again tomorrow.",
      },
      profile: "aggressive",
      deck: "where-giants-walk",
      manner: "Hot · Daunt, Quickstep and hill-fires",
    },
  ] satisfies {
    customer: string;
    profile: RivalProfile;
    deck: string;
    manner: string;
    /** Original tavern lines, chosen by the saved record: first meeting, after the guest won, after the guest lost, after a draw. */
    rivalry: { first: string; won: string; lost: string; drawn: string };
  }[]
).map((p) => ({ ...p, ...customerTypes.find((c) => c.id === p.customer)! }));
export const stations: {
  id: RoomNode;
  tab: string;
  title: string;
  hint: string;
  key: string;
}[] = [
  {
    id: "counter",
    tab: "Stockroom",
    title: "Shop counter",
    hint: "Order stock & set prices",
    key: "1",
  },
  {
    id: "book",
    tab: "Card collection",
    title: "Your grimoire",
    hint: "Collection & deck building",
    key: "2",
  },
  {
    id: "shelves",
    tab: "Booster packs",
    title: "Booster shelves",
    hint: "Break a seal",
    key: "3",
  },
  {
    id: "table",
    tab: "Duel table",
    title: "The card table",
    hint: "Meet the tavern’s card players",
    key: "4",
  },
];

const tableTalk = [
  "A warm seat is worth more than a hurried bargain.",
  "Have any travelers brought a new tale today?",
  "One pack for the road. Perhaps two, if the rain holds.",
  "I keep my favorite card wrapped in spare wool.",
  "The kettle makes a kinder sound than the weather outside.",
  "Even an ordinary story can win the right hand.",
  "I promised myself I would sort my collection before buying more.",
  "There is always room for one more good tale.",
];
export function customerDialogue(
  customer: { kind: number; id: number; phase: string; purchased: boolean },
  day: number,
) {
  const person = customerTypes[customer.kind];
  if (customer.purchased)
    return [
      "A fair trade. Keep a seat for my next visit.",
      "Safely wrapped, thank you. I shall open this by the fire.",
      "May the next guest find something just as lovely.",
    ][(customer.id + day) % 3];
  if (customer.phase === "checkout")
    return [
      "These stories, please. I have counted my crowns twice.",
      "I have made my choice. That seal has been calling to me.",
      "Could you keep the wrapping? The road is wet tonight.",
    ][(customer.id + day) % 3];
  return (customer.id + day) % 3 === 0
    ? person.greeting
    : tableTalk[(customer.id * 3 + customer.kind + day) % tableTalk.length];
}
