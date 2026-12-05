// PROTOTYPE - NOT FOR PRODUCTION
// Question: is carpet the targets, shoot the robots, spare the coral a fun task-by-task dive of a few minutes?
// Date: 2026-12-05
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Triton --------------------------------------------------------------------------
  cruiseSpeed: { value: 12, min: 4, max: 30, step: 0.5 },      // forward speed, m/s
  steerSpeed: { value: 15, min: 4, max: 40, step: 0.5 },       // max sideways speed, m/s
  steerResponse: { value: 10, min: 1, max: 30, step: 0.5 },    // how fast it reaches that speed, 1/s
  touchSteer: { value: 0.045, min: 0.01, max: 0.2, step: 0.005 }, // metres per logical pixel dragged
  cruiseHeight: { value: 7, min: 3, max: 14, step: 0.5 },      // height above the floor, m
  hullMax: { value: 3, min: 1, max: 6, step: 1 },              // hits before the dive fails
  hitGrace: { value: 1.5, min: 0.2, max: 4, step: 0.1 },       // safe seconds after a hit
  hitRadius: { value: 1.3, min: 0.5, max: 3, step: 0.1 },      // Triton's hit sphere, m (a little inside the model)
  pickupRadius: { value: 2.2, min: 0.5, max: 4, step: 0.1 },   // pickups are caught a little outside it, m

  // ---- Beacons (the carpet) ------------------------------------------------------------
  beaconInterval: { value: 0.11, min: 0.03, max: 0.5, step: 0.01 }, // seconds between beacons while holding
  beaconStart: { value: 45, min: 5, max: 200, step: 1 },       // beacons at the start of a dive
  beaconMax: { value: 70, min: 10, max: 300, step: 1 },        // most beacons carried
  crateBeacons: { value: 18, min: 1, max: 60, step: 1 },       // beacons in one crate
  sinkSpeed: { value: 16, min: 2, max: 30, step: 0.5 },        // fall speed, m/s
  beaconCarry: { value: 0.8, min: 0, max: 1, step: 0.05 },    // share of Triton's speed a beacon keeps as it falls
  scanRadius: { value: 2.6, min: 0.5, max: 5, step: 0.1 },     // mapped disc around a landed beacon, m
  scanThreshold: { value: 0.6, min: 0.3, max: 1, step: 0.05 }, // share of a target that must be mapped
  knockRadius: { value: 1.9, min: 0.5, max: 4, step: 0.1 },    // a beacon this close knocks out a floor robot, m
  coralRadius: { value: 1.3, min: 0.3, max: 3, step: 0.1 },    // a beacon this close to coral hits it, m

  // ---- Sonar gun -----------------------------------------------------------------------
  fireInterval: { value: 0.32, min: 0.05, max: 1.5, step: 0.01 }, // seconds between shots (auto-fire)
  shotSpeed: { value: 45, min: 10, max: 120, step: 1 },        // m/s
  shotRange: { value: 55, min: 10, max: 150, step: 1 },        // m
  shotRadius: { value: 0.6, min: 0.2, max: 3, step: 0.1 },     // hit distance to a swimmer, m

  // ---- Survey ---------------------------------------------------------------------------
  stripHalfWidth: { value: 10, min: 6, max: 30, step: 0.5 },   // half the surveyed strip, m
  laneOffset: { value: 6.5, min: 2, max: 20, step: 0.5 },      // targets sit in three lanes: left, middle, right, m
  targetSpacing: { value: 9, min: 2, max: 40, step: 1 },       // least gap between targets in one lane, m
  passLength: { value: 260, min: 80, max: 600, step: 10 },     // one survey pass, m
  turnTime: { value: 1.4, min: 0.2, max: 4, step: 0.1 },       // seconds of the turn between passes
  spawnAhead: { value: 75, min: 20, max: 150, step: 5 },       // robots appear this far ahead, m

  // ---- Robots ---------------------------------------------------------------------------
  droneSpeed: { value: 7, min: 1, max: 25, step: 0.5 },        // drill drone speed toward Triton, m/s
  droneHoming: { value: 7, min: 0, max: 20, step: 0.5 },       // its sideways dash toward Triton when close, m/s
  droneDash: { value: 16, min: 2, max: 50, step: 1 },          // it starts the dash this far ahead, m
  droneWeave: { value: 3.5, min: 0, max: 10, step: 0.5 },      // weave half-width before the dash, m
  droneWeaveRate: { value: 1.8, min: 0.2, max: 6, step: 0.1 }, // weave speed, rad/s
  mineHp: { value: 2, min: 1, max: 6, step: 1 },               // shots to pop a mine buoy
  crawlerSpeed: { value: 1.6, min: 0.2, max: 6, step: 0.1 },   // m/s
  sentinelReload: { value: 2.6, min: 0.5, max: 8, step: 0.1 }, // seconds between bubbles
  bubbleSpeed: { value: 11, min: 2, max: 30, step: 0.5 },      // m/s
  sentinelRange: { value: 45, min: 10, max: 90, step: 1 },     // fires when Triton is this close, m

  // ---- Getting harder ----------------------------------------------------------------------
  // threat = the dive's threat + threatPerPass for every pass after the first + threatPerSurvey per
  // survey already finished. Robot speed and homing × threat, sentinel reload ÷ threat,
  // bubble speed × √threat, boss health × threat; at armorAt drones take 2 shots and mines one more.
  threatPerPass: { value: 0.12, min: 0, max: 0.5, step: 0.01 },
  threatPerSurvey: { value: 0.4, min: 0, max: 1.5, step: 0.05 },
  armorAt: { value: 1.5, min: 1, max: 4, step: 0.05 },

  // ---- Bosses: one at the end of each dive, after the last scan ------------------------------
  bossCoins: { value: 30, min: 0, max: 300, step: 5 },        // × the dive number
  bossHitRadius: { value: 3, min: 1, max: 6, step: 0.1 },      // a beacon this close to a floor boss's weak spot hurts it, m
  // Not sliders. hp is scaled by threat. dist: how far ahead it keeps, m. Every timer is in seconds and ÷ threat.
  bosses: {
    queen: { name: 'Drill Queen', tip: 'shoot it, dodge its charge', hp: 28, score: 800, scale: 1.1,
      dist: 30, weave: 0.6, summonEvery: 5, chargeEvery: 7, aimTime: 1.3, dashSpeed: 34 },
    harvester: { name: 'The Harvester', tip: 'beacons on its glowing hatch', hp: 16, score: 1000, scale: 0.9,
      dist: 60, speed: 4, side: 3, volleyEvery: 3, mineEvery: 4.5 },
    rig: { name: 'Deep Rig', tip: 'shoot both pods, then beacon the core', hp: 16, podHp: 10, score: 1400, scale: 1.0,
      dist: 30, weave: 0.45, fireEvery: 1.4, speed: 4, summonEvery: 6, volleyEvery: 3.2 },
  },

  // ---- Protected life ---------------------------------------------------------------------
  mantaSpeed: { value: 3.2, min: 0.5, max: 10, step: 0.1 },    // m/s across the strip
  mantaHeight: { value: 2.5, min: 0.5, max: 6, step: 0.1 },    // above the floor, m

  // ---- Score ------------------------------------------------------------------------------
  scoreVent: { value: 100, min: 0, max: 1000, step: 10 },
  scoreNodules: { value: 150, min: 0, max: 1000, step: 10 },
  scoreWreck: { value: 250, min: 0, max: 2000, step: 10 },
  scoreDrone: { value: 30, min: 0, max: 500, step: 5 },
  scoreMine: { value: 25, min: 0, max: 500, step: 5 },
  scoreCrawler: { value: 50, min: 0, max: 500, step: 5 },
  scoreSentinel: { value: 60, min: 0, max: 500, step: 5 },
  scoreBubble: { value: 5, min: 0, max: 100, step: 1 },
  penaltyCoral: { value: 40, min: 0, max: 500, step: 5 },      // per beacon that lands on coral
  penaltyManta: { value: 60, min: 0, max: 500, step: 5 },      // per beacon that strikes a manta
  chainWindow: { value: 4, min: 0.5, max: 10, step: 0.5 },     // seconds to keep a multiplier going
  chainMax: { value: 4, min: 1, max: 10, step: 1 },            // highest multiplier
  starHabitatHits: { value: 2, min: 0, max: 20, step: 1 },     // most coral/manta hits for the 2nd star
  starBatteryShare: { value: 0.25, min: 0, max: 1, step: 0.05 }, // battery left for the 3rd star (with ≤1 hull lost)

  // ---- Coins (kept between runs, spent in the workshop) ------------------------------------
  coinScan: { value: 10, min: 0, max: 100, step: 1 },          // per target scanned
  coinRobot: { value: 2, min: 0, max: 50, step: 1 },           // per robot stopped
  coinStar: { value: 15, min: 0, max: 200, step: 5 },          // per star at the end of a dive
  // robot coins are multiplied by the chain (×1 to chainMax)

  // ---- Power-ups (dropped by stopped robots; fly through to collect) -----------------------
  powerChance: { value: 0.2, min: 0, max: 1, step: 0.05 },     // chance a stopped robot drops one
  powerTime: { value: 9, min: 2, max: 30, step: 1 },           // seconds triple shot and mega sonar last
  shieldTime: { value: 15, min: 2, max: 60, step: 1 },         // seconds the bubble shield waits for a hit
  powerLife: { value: 12, min: 2, max: 40, step: 1 },          // seconds one floats before it fades
  powerSpread: { value: 0.12, min: 0, max: 0.5, step: 0.01 },  // sideways fan of the triple shot (per forward)
  powerSonarScale: { value: 1.6, min: 1, max: 3, step: 0.1 },  // mega sonar: scan circle × this

  // ---- Workshop upgrades (not sliders). Each level adds `per` to `stat`; costs[i] buys level i+1.
  // stat: scanRadius, beacons (start and bay size), battery (s per dive), hullMax, fireInterval, steerSpeed
  upgrades: [
    { id: 'sonar', name: 'Wide sonar', what: 'Each beacon scans a bigger circle', label: 'Scan circle', unit: ' m', dec: 1,
      stat: 'scanRadius', per: 0.3, max: 4, costs: [40, 80, 140, 220] },
    { id: 'bay', name: 'Beacon bay', what: 'Carry more beacons', label: 'Beacons', unit: '', dec: 0,
      stat: 'beacons', per: 12, max: 4, costs: [30, 70, 120, 200] },
    { id: 'battery', name: 'Battery pack', what: 'More time per dive', label: 'Extra battery', unit: ' s', dec: 0,
      stat: 'battery', per: 20, max: 4, costs: [30, 70, 120, 200] },
    { id: 'hull', name: 'Hull plating', what: 'Take one more hit', label: 'Hull', unit: ' hits', dec: 0,
      stat: 'hullMax', per: 1, max: 2, costs: [90, 200] },
    { id: 'gun', name: 'Sonar gun', what: 'Fires faster', label: 'Shot every', unit: ' s', dec: 2,
      stat: 'fireInterval', per: -0.04, max: 4, costs: [35, 75, 130, 210] },
    { id: 'thrust', name: 'Thrusters', what: 'Steers quicker', label: 'Steer speed', unit: ' m/s', dec: 1,
      stat: 'steerSpeed', per: 2.5, max: 3, costs: [25, 60, 110] },
  ],

  // ---- Field Guide: photograph wildlife with Triton's nose camera ----------------------------
  speciesChance: { value: 0.75, min: 0, max: 1, step: 0.05 },  // chance an animal appears on a pass
  photoTime: { value: 0.9, min: 0.2, max: 4, step: 0.1 },      // seconds it must stay in the camera cone
  photoWidth: { value: 3, min: 1, max: 8, step: 0.5 },         // half-width of the camera cone, m
  photoRange: { value: 28, min: 8, max: 60, step: 1 },         // how far ahead the camera sees, m
  speciesCoins: { value: 30, min: 0, max: 200, step: 5 },      // first photo of a species
  speciesRepeatCoins: { value: 5, min: 0, max: 50, step: 1 },  // a species already in the guide
  speciesHeight: { value: 3.6, min: 1, max: 6, step: 0.1 },    // swimmers above the floor, m
  speciesSpeed: { value: 1.6, min: 0, max: 6, step: 0.1 },     // swimmers' sideways drift, m/s

  // Real deep-sea animals (not sliders). dive: index in dives; swim: false = lives on the floor.
  species: [
    { id: 'nautilus', name: 'Chambered nautilus', latin: 'Nautilus pompilius', dive: 0, depth: '100–700 m', model: 'spnautilus', s: 1.6, swim: true,
      fact: ['Pumps gas and water in its shell', 'to rise and sink, like a submarine.'] },
    { id: 'isopod', name: 'Giant isopod', latin: 'Bathynomus giganteus', dive: 0, depth: '170–2,100 m', model: 'spisopod', s: 1.6, swim: false,
      fact: ['A woodlouse relative the size of a shoe.', 'It can go months without a meal.'] },
    { id: 'angler', name: 'Deep-sea anglerfish', latin: 'Melanocetus johnsonii', dive: 1, depth: '200–2,000 m', model: 'spangler', s: 1.6, swim: true,
      fact: ['Females fish with a glowing lure', 'lit by bacteria living inside it.'] },
    { id: 'vampire', name: 'Vampire squid', latin: 'Vampyroteuthis infernalis', dive: 1, depth: '600–1,200 m', model: 'spvampire', s: 1.7, swim: true,
      fact: ['Neither squid nor octopus. In danger', 'it turns its webbed cape inside out.'] },
    { id: 'dumbo', name: 'Dumbo octopus', latin: 'Grimpoteuthis', dive: 2, depth: '1,000–7,000 m', model: 'spdumbo', s: 1.6, swim: true,
      fact: ['The deepest-living octopus known.', 'It swims by flapping its ear fins.'] },
    { id: 'yeti', name: 'Yeti crab', latin: 'Kiwa puravida', dive: 2, depth: 'vents, ~1,000 m', model: 'spyeti', s: 1.6, swim: false,
      fact: ['Farms bacteria on its hairy arms', 'and waves them to feed its crop.'] },
  ],

  // ---- Story (not sliders). Each chapter: title and lines [who, text]; who: lea, hm, triton.
  // {species} species logged, {total} in the guide, {next} next survey, {n} this survey.
  story: {
    intro: { title: 'PROLOGUE', lines: [
      ['lea', 'Triton, this is Lea on the support ship. All systems green. Welcome to the deep.'],
      ['lea', 'In three days the council votes on protecting this seabed. Nobody has ever mapped it.'],
      ['hm', 'Hollowmark Mining to all units: strip the field before the vote. No map, no protection.'],
      ['lea', "That's why their robots are already down there. Scan every site, photograph what lives there. Your data is our evidence."],
      ['lea', 'Stop their machines if you must, but spare the coral and the mantas. Good luck, Triton.'],
    ] },
    dive1: { title: 'DAY 2 · NODULE PLAIN', lines: [
      ['lea', 'Shelf Edge mapped and {species} of {total} species in the Field Guide. The council is reading it right now.'],
      ['hm', 'Someone is mapping our claim. Send the Harvester to the Nodule Plain.'],
      ['lea', '1,000 metres down, with a strong current. Aim your beacons a little upstream.'],
    ] },
    dive2: { title: 'DAY 3 · HADAL VENTS', lines: [
      ['lea', 'The Harvester is scrap. One dive left: the Hadal Vents, 3,000 metres down.'],
      ['lea', 'Vent animals live nowhere else on Earth. If we can show they are here, the area must be protected.'],
      ['hm', 'Then nobody will miss them. Deploy the Deep Rig.'],
    ] },
    end: { title: 'VOTE DAY', lines: [
      ['lea', 'Triton... the council just voted. Your maps and {species} species did it: the seabed is protected!'],
      ['hm', 'Protected on paper. Our backup fleet is already on its way.'],
      ['lea', "Then we keep watch. Charge up, Triton. Survey {next} starts when you're ready."],
    ] },
    survey: { title: 'SURVEY {n}', lines: [
      ['lea', 'Hollowmark is back, with faster machines. The protected area needs fresh evidence.'],
      ['lea', 'Field Guide: {species} of {total} species. Something new might still be down there.'],
    ] },
  },
  // Radio calls during a dive: [who, text]
  radio: {
    sighting: ['lea', 'Life signs ahead! Line up your nose camera to photograph it.'],
    queen: ['hm', 'Drill Queen, get that student drone out of my field.'],
    harvester: ['hm', 'Harvester, crush it and keep digging.'],
    rig: ['hm', 'Deep Rig online. Nothing leaves the vents.'],
    bossDown: ['lea', 'Got it! Bring the data home, Triton.'],
    newSpecies: ['lea', '{name}! That goes straight into the report.'],
  },

  // ---- Challenges: three optional goals per dive (not sliders). n[i] is the number for dive i,
  // + grow per finished survey; coins grow by half per survey. Each is paid once per survey and dive.
  challenges: {
    kills: { text: 'Stop {n} robots', n: [8, 12, 15], grow: 4, coins: 40 },
    chain: { text: 'Reach a ×4 chain', coins: 40 },
    power: { text: 'Grab {n} power-ups', n: [2, 2, 3], grow: 1, coins: 40 },
    clean: { text: 'No coral or manta hits', coins: 40 },
    nohit: { text: 'Lose no hull', coins: 60 },
    quick: { text: 'Finish within {n} passes', n: [2, 3, 3], grow: 0, coins: 60 },
  },

  // ---- The three dives (counts and numbers per dive; not sliders) -------------------------
  dives: [
    { name: 'Shelf Edge', threat: 1.0, boss: 'queen', challenges: ['kills', 'clean', 'chain'], depth: 200, battery: 150, vents: 3, nodules: 2, wrecks: 1, coral: 7, mantas: 2, rocks: 14,
      current: 0, drones: [1, 3, 4], mines: [0, 2, 3], crawlers: [0, 1, 1], sentinels: [0, 0, 0],
      crates: 2, batteries: 1, patches: 0, crawlerHp: 1, water: ['#2f7fae', '#0d3a63'], light: 1.0, rays: true, floor: '#b8a47f' },
    { name: 'Nodule Plain', threat: 1.2, boss: 'harvester', challenges: ['power', 'quick', 'nohit'], depth: 1000, battery: 170, vents: 3, nodules: 3, wrecks: 2, coral: 10, mantas: 2, rocks: 18,
      current: 2.2, drones: [2, 4, 5], mines: [2, 3, 4], crawlers: [1, 2, 2], sentinels: [0, 1, 1],
      crates: 2, batteries: 1, patches: 1, crawlerHp: 1, water: ['#164f7e', '#06203e'], light: 0.7, rays: false, floor: '#7f7669' },
    { name: 'Hadal Vents', threat: 1.45, boss: 'rig', challenges: ['kills', 'chain', 'nohit'], depth: 3000, battery: 190, vents: 5, nodules: 3, wrecks: 2, coral: 12, mantas: 3, rocks: 20,
      current: 3.2, drones: [3, 5, 6], mines: [2, 4, 5], crawlers: [1, 2, 3], sentinels: [1, 2, 2],
      crates: 3, batteries: 1, patches: 1, crawlerHp: 2, water: ['#0a2a4c', '#010811'], light: 0.45, rays: false, floor: '#4b4752' },
  ],
  // drones/mines/crawlers/sentinels: how many appear in pass 1, pass 2 and pass 3+ (+1 each per finished survey).
  // threat: how hard its robots start (see threatPerPass); boss: a key of bosses.
};
