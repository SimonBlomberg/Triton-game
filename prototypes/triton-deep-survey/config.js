// PROTOTYPE - NOT FOR PRODUCTION
// Question: is flying Triton freely over an open seafloor map (scan the targets, shoot the roaming robots, spare the coral) a fun level of a few minutes?
// Date: 2026-12-05
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Triton: flies freely over the map, turns, climbs and dives, chooses its speed --------
  cruiseSpeed: { value: 8, min: 3, max: 20, step: 0.5 },       // speed after the descent, m/s
  minSpeed: { value: 3, min: 0, max: 10, step: 0.5 },          // slowest, m/s
  maxSpeed: { value: 14, min: 5, max: 30, step: 0.5 },         // fastest, m/s (thrusters add to it)
  accel: { value: 2.2, min: 0.5, max: 10, step: 0.1 },         // how fast the speed follows the throttle, 1/s
  throttleRate: { value: 8, min: 1, max: 30, step: 0.5 },      // Q/E change the speed this much per second
  turnRate: { value: 1.5, min: 0.3, max: 4, step: 0.05 },      // full stick turns this fast, rad/s
  steerResponse: { value: 7, min: 1, max: 30, step: 0.5 },     // how fast the stick input is followed, 1/s
  maxPitch: { value: 0.55, min: 0.1, max: 1.2, step: 0.05 },   // steepest climb or dive, rad
  pitchResponse: { value: 3.5, min: 0.5, max: 12, step: 0.1 }, // how fast the nose follows, 1/s
  stickRange: { value: 70, min: 20, max: 160, step: 5 },       // a drag this far (logical px) is full stick
  cruiseHeight: { value: 9, min: 3, max: 20, step: 0.5 },      // height above the floor after the descent, m
  minAlt: { value: 1.6, min: 0.5, max: 5, step: 0.1 },         // lowest above the floor, m
  ceiling: { value: 26, min: 12, max: 60, step: 1 },           // highest above the floor's base, m
  hullMax: { value: 3, min: 1, max: 6, step: 1 },              // hits before the level fails
  hitGrace: { value: 1.5, min: 0.2, max: 4, step: 0.1 },       // safe seconds after a hit
  hitRadius: { value: 1.3, min: 0.5, max: 3, step: 0.1 },      // Triton's hit sphere, m (a little inside the model)
  pickupRadius: { value: 2.6, min: 0.5, max: 5, step: 0.1 },   // pickups are caught a little outside it, m
  drainSlow: { value: 0.7, min: 0.1, max: 3, step: 0.05 },     // battery seconds used per second at the slowest
  drainFast: { value: 1.5, min: 0.1, max: 4, step: 0.05 },     // ... and at the fastest
  batteryCell: { value: 30, min: 5, max: 120, step: 5 },       // seconds in one battery cell

  // ---- The map: a square mission area (each level's size), floor beyond it ----------------
  mapMargin: { value: 40, min: 10, max: 80, step: 5 },         // floor drawn outside the mission area, m
  edgeSoft: { value: 14, min: 2, max: 40, step: 1 },           // this far outside, the autopilot turns Triton back, m
  radarRange: { value: 70, min: 20, max: 200, step: 5 },       // radar radius, m
  descentTime: { value: 6, min: 1, max: 15, step: 0.5 },       // seconds of the descent at the start of a level
  descentFrom: { value: 48, min: 15, max: 80, step: 1 },       // the descent starts this high above the floor, m
  descentSpeed: { value: 5, min: 1, max: 15, step: 0.5 },      // forward speed while descending, m/s
  camBack: { value: 11, min: 4, max: 25, step: 0.5 },           // the camera trails this far behind, m
  camUp: { value: 8, min: 1, max: 15, step: 0.1 },            // ... and this far above, m
  camAhead: { value: 10, min: 4, max: 40, step: 1 },           // it looks at a point this far ahead, m
  camLook: { value: 9, min: 0, max: 20, step: 0.5 },           // ... and up to this far below Triton, so the floor under it shows, m

  // ---- Beacons (the carpet) ------------------------------------------------------------
  beaconInterval: { value: 0.11, min: 0.03, max: 0.5, step: 0.01 }, // seconds between beacons while holding
  beaconStart: { value: 45, min: 5, max: 200, step: 1 },       // beacons at the start of a level
  beaconMax: { value: 70, min: 10, max: 300, step: 1 },        // most beacons carried
  crateBeacons: { value: 18, min: 1, max: 60, step: 1 },       // beacons in one crate
  sinkSpeed: { value: 13, min: 2, max: 30, step: 0.5 },        // fall speed, m/s
  beaconCarry: { value: 0.7, min: 0, max: 1, step: 0.05 },    // share of Triton's speed a beacon keeps as it falls
  scanRadius: { value: 2.6, min: 0.5, max: 5, step: 0.1 },     // mapped disc around a landed beacon, m
  scanThreshold: { value: 0.6, min: 0.3, max: 1, step: 0.05 }, // share of a target that must be mapped
  coralRadius: { value: 1.3, min: 0.3, max: 3, step: 0.1 },    // a beacon this close to coral hits it, m
  targetSpacing: { value: 14, min: 2, max: 40, step: 1 },      // least gap between targets, m

  // ---- Sonar gun: the player fires it -----------------------------------------------------
  fireInterval: { value: 0.22, min: 0.05, max: 1.5, step: 0.01 }, // seconds between shots while held
  shotSpeed: { value: 55, min: 10, max: 120, step: 1 },        // m/s
  shotRange: { value: 60, min: 10, max: 150, step: 1 },        // m
  shotRadius: { value: 0.7, min: 0.2, max: 3, step: 0.1 },     // hit distance to a robot, m
  aimAssist: { value: 9, min: 0, max: 30, step: 0.5 },         // shots lock onto a robot this close to the aim, degrees

  // ---- Torpedoes: hold R (or TORPEDO) on a target until LOCKED, release to fire; it homes in ----
  torpedoes: { value: 4, min: 0, max: 12, step: 1 },           // torpedoes at the start of a level (and after a boss arrives)
  torpLock: { value: 0.8, min: 0.1, max: 3, step: 0.05 },      // seconds a target must stay in the cone to lock
  torpCone: { value: 16, min: 3, max: 45, step: 1 },           // lock cone half-angle, degrees
  torpRange: { value: 85, min: 20, max: 200, step: 5 },        // lock range, m
  torpSpeed: { value: 30, min: 8, max: 80, step: 1 },          // top speed, m/s
  torpTurn: { value: 3.5, min: 0.5, max: 10, step: 0.1 },      // how hard it steers to its target, 1/s
  torpDamage: { value: 6, min: 1, max: 30, step: 1 },          // damage to a robot, a boss or a tower (a shot does 1)
  torpSplash: { value: 4, min: 0, max: 12, step: 0.5 },        // robots this close to the blast take 2, m
  torpReload: { value: 1, min: 0.1, max: 5, step: 0.1 },       // seconds between torpedoes
  crateTorps: { value: 1, min: 0, max: 5, step: 1 },           // torpedoes in a crate

  // ---- Structure: arches to fly through, Hollowmark drill towers (reinforcements come from them) ----
  scoreArch: { value: 150, min: 0, max: 1000, step: 10 },      // flying through a rock arch
  towerHp: { value: 12, min: 1, max: 60, step: 1 },            // shots (torpedoes do torpDamage) to bring a drill tower down
  scoreTower: { value: 400, min: 0, max: 3000, step: 10 },
  fishFlee: { value: 13, min: 2, max: 40, step: 1 },           // fish schools scatter when Triton comes this close, m

  // ---- Robots: they roam the map; only shots hurt them -----------------------------------
  aggroRange: { value: 32, min: 5, max: 80, step: 1 },         // a patrolling drone spots Triton this close, m
  dronePatrol: { value: 3.5, min: 0.5, max: 15, step: 0.5 },   // drone patrol speed, m/s
  droneSpeed: { value: 7, min: 1, max: 25, step: 0.5 },        // drone chase speed, m/s
  droneDash: { value: 11, min: 3, max: 30, step: 0.5 },        // it stops to aim this close, m
  droneWind: { value: 0.7, min: 0.1, max: 3, step: 0.05 },     // seconds it aims (red eye) before the dash
  droneDashSpeed: { value: 22, min: 5, max: 60, step: 1 },     // dash speed, m/s
  droneDashTime: { value: 0.9, min: 0.2, max: 3, step: 0.1 },  // dash length, s
  mineHp: { value: 2, min: 1, max: 6, step: 1 },               // shots to pop a mine buoy
  minePatrol: { value: 1, min: 0, max: 6, step: 0.1 },         // mine drift speed, m/s
  mineArm: { value: 11, min: 3, max: 30, step: 0.5 },          // it arms and homes in this close, m
  mineHome: { value: 3.2, min: 0.5, max: 12, step: 0.1 },      // its homing speed, m/s
  mineBlast: { value: 5.5, min: 1, max: 15, step: 0.5 },       // its blast radius (Triton and robots), m
  crawlerSpeed: { value: 2.4, min: 0.2, max: 8, step: 0.1 },   // m/s
  crawlerDrill: { value: 1.3, min: 0.2, max: 5, step: 0.1 },   // seconds between bites out of a scan
  crawlerIdle: { value: 16, min: 0, max: 60, step: 1 },        // a crawler roams about this long before it looks for a scan to drill, s
  sentinelHp: { value: 4, min: 1, max: 12, step: 1 },          // shots to stop a sentinel walker
  sentinelSpeed: { value: 1.2, min: 0, max: 5, step: 0.1 },    // m/s
  sentinelReload: { value: 3.2, min: 0.5, max: 10, step: 0.1 },// seconds between bursts
  sentinelBurst: { value: 3, min: 1, max: 8, step: 1 },        // bubbles in a burst
  sentinelRange: { value: 42, min: 10, max: 90, step: 1 },     // it fires when Triton is this close, m
  bubbleSpeed: { value: 11, min: 2, max: 30, step: 0.5 },      // m/s
  reinforceEvery: { value: 28, min: 5, max: 120, step: 1 },    // seconds between Hollowmark reinforcements (÷ √threat)

  // ---- Getting harder ----------------------------------------------------------------------
  // threat = the level's threat + threatPerMinute for every minute in the level + threatPerSurvey per
  // survey already finished. Robot speed × threat, reloads ÷ threat, dash and bubble speed × √threat,
  // boss health × threat; at armorAt drones take 2 shots and the others one more.
  threatPerMinute: { value: 0.12, min: 0, max: 0.5, step: 0.01 },
  threatPerSurvey: { value: 0.4, min: 0, max: 1.5, step: 0.05 },
  armorAt: { value: 1.5, min: 1, max: 4, step: 0.05 },

  // ---- Bosses: after the last scan of levels 2, 3 and 5. Only shots hurt them. -------------------
  bossCoins: { value: 30, min: 0, max: 300, step: 5 },        // × the level number
  // Not sliders. hp is scaled by threat. Every timer is in seconds and ÷ threat; speeds × threat.
  bosses: {
    // queen: every torpEvery its nose hatch opens (hatchTime), fires torpCount torpedoes (torpSpeed, homing
    // for homeTime), closes again; between volleys it charges along a red line.
    queen: { name: 'Drill Queen', tip: 'lock torpedoes on it, dodge its torpedoes and charge', hp: 30, score: 800, scale: 1.1,
      dist: 24, orbit: 0.35, speed: 8, chargeEvery: 9, aimTime: 1.4, dashSpeed: 30, dashTime: 1.5,
      torpEvery: 5.5, torpCount: 3, torpSpeed: 17, torpGap: 0.35, hatchTime: 1.0, homeTime: 0.9, homeTurn: 2.2 },
    harvester: { name: 'The Harvester', tip: 'shoot into its hatch when it opens', hp: 24, score: 1000, scale: 0.9,
      speed: 2.2, volleyEvery: 3, mineEvery: 6, hatchEvery: 7, hatchOpen: 3.5, hatchR: 1.6 },
    rig: { name: 'Deep Rig', tip: 'shoot both pods, then the core', hp: 26, podHp: 10, score: 1400, scale: 1.0,
      dist: 28, speed: 5, fireEvery: 1.4, summonEvery: 7, volleyEvery: 3.2 },
  },

  // ---- Protected life ---------------------------------------------------------------------
  mantaSpeed: { value: 3.2, min: 0.5, max: 10, step: 0.1 },    // m/s, in wide circles
  mantaHeight: { value: 3, min: 0.5, max: 10, step: 0.1 },     // lowest above the floor, m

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
  pickupRespawn: { value: 40, min: 5, max: 200, step: 5 },     // a picked-up crate, cell or patch comes back elsewhere after this, s

  // ---- Coins (kept between runs, spent in the workshop) ------------------------------------
  coinScan: { value: 10, min: 0, max: 100, step: 1 },          // per target scanned
  coinRobot: { value: 2, min: 0, max: 50, step: 1 },           // per robot stopped
  coinStar: { value: 15, min: 0, max: 200, step: 5 },          // per star at the end of a level
  // robot coins are multiplied by the chain (×1 to chainMax)

  // ---- Power-ups (dropped by stopped robots; fly through to collect) -----------------------
  powerChance: { value: 0.2, min: 0, max: 1, step: 0.05 },     // chance a stopped robot drops one
  powerTime: { value: 9, min: 2, max: 30, step: 1 },           // seconds triple shot and mega sonar last
  shieldTime: { value: 15, min: 2, max: 60, step: 1 },         // seconds the bubble shield waits for a hit
  powerLife: { value: 15, min: 2, max: 40, step: 1 },          // seconds one floats before it fades
  powerSpread: { value: 0.1, min: 0, max: 0.5, step: 0.01 },   // sideways fan of the triple shot, rad
  powerSonarScale: { value: 1.6, min: 1, max: 3, step: 0.1 },  // mega sonar: scan circle × this

  // ---- Workshop upgrades (not sliders). Each level adds `per` to `stat`; costs[i] buys level i+1.
  // stat: scanRadius, beacons (start and bay size), battery (s per level), hullMax, fireInterval, maxSpeed
  upgrades: [
    { id: 'sonar', name: 'Wide sonar', what: 'Each beacon scans a bigger circle', label: 'Scan circle', unit: ' m', dec: 1,
      stat: 'scanRadius', per: 0.3, max: 4, costs: [40, 80, 140, 220] },
    { id: 'bay', name: 'Beacon bay', what: 'Carry more beacons', label: 'Beacons', unit: '', dec: 0,
      stat: 'beacons', per: 12, max: 4, costs: [30, 70, 120, 200] },
    { id: 'battery', name: 'Battery pack', what: 'More time per level', label: 'Extra battery', unit: ' s', dec: 0,
      stat: 'battery', per: 20, max: 4, costs: [30, 70, 120, 200] },
    { id: 'hull', name: 'Hull plating', what: 'Take one more hit', label: 'Hull', unit: ' hits', dec: 0,
      stat: 'hullMax', per: 1, max: 2, costs: [90, 200] },
    { id: 'gun', name: 'Sonar gun', what: 'Fires faster', label: 'Shot every', unit: ' s', dec: 2,
      stat: 'fireInterval', per: -0.04, max: 4, costs: [35, 75, 130, 210] },
    { id: 'thrust', name: 'Thrusters', what: 'Higher top speed', label: 'Top speed', unit: ' m/s', dec: 1,
      stat: 'maxSpeed', per: 1.5, max: 3, costs: [25, 60, 110] },
  ],

  // ---- Field Guide: photograph wildlife with Triton's nose camera ----------------------------
  speciesChance: { value: 0.75, min: 0, max: 1, step: 0.05 },  // chance an already logged animal shows up again
  photoTime: { value: 1.1, min: 0.2, max: 4, step: 0.1 },      // seconds it must stay in the camera cone
  photoAngle: { value: 14, min: 3, max: 40, step: 1 },         // half-angle of the camera cone, degrees
  photoRange: { value: 30, min: 8, max: 60, step: 1 },         // how far ahead the camera sees, m
  speciesCoins: { value: 30, min: 0, max: 200, step: 5 },      // first photo of a species
  speciesRepeatCoins: { value: 5, min: 0, max: 50, step: 1 },  // a species already in the guide
  speciesHeight: { value: 3.6, min: 1, max: 12, step: 0.1 },   // swimmers at least this high above the floor, m
  speciesSpeed: { value: 1.6, min: 0, max: 6, step: 0.1 },     // swimmers' speed, m/s

  // Real deep-sea animals (not sliders). level: index in levels (or a list of them); swim: false = lives on the floor.
  species: [
    { id: 'nautilus', name: 'Chambered nautilus', latin: 'Nautilus pompilius', level: [1, 2], depth: '100–700 m', model: 'spnautilus', s: 1.6, swim: true,
      fact: ['Pumps gas and water in its shell', 'to rise and sink, like a submarine.'] },
    { id: 'isopod', name: 'Giant isopod', latin: 'Bathynomus giganteus', level: 0, depth: '170–2,100 m', model: 'spisopod', s: 1.6, swim: false,
      fact: ['A woodlouse relative the size of a shoe.', 'It can go months without a meal.'] },
    { id: 'angler', name: 'Deep-sea anglerfish', latin: 'Melanocetus johnsonii', level: 4, depth: '200–2,000 m', model: 'spangler', s: 1.6, swim: true,
      fact: ['Females fish with a glowing lure', 'lit by bacteria living inside it.'] },
    { id: 'vampire', name: 'Vampire squid', latin: 'Vampyroteuthis infernalis', level: 3, depth: '600–1,200 m', model: 'spvampire', s: 1.7, swim: true,
      fact: ['Neither squid nor octopus. In danger', 'it turns its webbed cape inside out.'] },
    { id: 'dumbo', name: 'Dumbo octopus', latin: 'Grimpoteuthis', level: 5, depth: '1,000–7,000 m', model: 'spdumbo', s: 1.6, swim: true,
      fact: ['The deepest-living octopus known.', 'It swims by flapping its ear fins.'] },
    { id: 'yeti', name: 'Yeti crab', latin: 'Kiwa puravida', level: 5, depth: 'vents, ~1,000 m', model: 'spyeti', s: 1.6, swim: false,
      fact: ['Farms bacteria on its hairy arms', 'and waves them to feed its crop.'] },
  ],

  // ---- Story (not sliders). Each chapter: title and lines [who, text]; who: lea, hm, triton.
  // {species} species logged, {total} in the guide, {next} next survey, {n} this survey.
  // intro: before level 1; levelN: before level N+1; end: after the last boss; survey: a new survey.
  story: {
    intro: { title: 'PROLOGUE', lines: [
      ['lea', 'Triton, this is Lea on the support ship. All systems green. Welcome to the deep.'],
      ['lea', 'In six days the council votes on protecting this seabed. Nobody has ever mapped it.'],
      ['hm', 'Hollowmark Mining to all units: strip the field before the vote. No map, no protection.'],
      ['lea', "That's why their robots are already down there. Scan every site, photograph what lives there. Your data is our evidence."],
      ['lea', 'Stay inside the mission area, stop their machines if you must, and spare the coral and the mantas. Good luck, Triton.'],
    ] },
    level1: { title: 'DAY 2 · LOPHELIA REEF', lines: [
      ['lea', 'Shelf Edge mapped and {species} of {total} species in the Field Guide. Next: a cold-water coral reef, 320 metres down.'],
      ['lea', 'It is full of life: fish schools, mounds of living coral, rock arches. Fly between them, keep your beacons off the reef.'],
      ['hm', 'A reef in our claim? Drill towers are already up. Drones, sweep it clean.'],
      ['lea', 'Those towers send in more robots. Torpedo them down: hold R on a tower until it locks, then let go.'],
    ] },
    level2: { title: 'DAY 3 · CORAL GARDEN', lines: [
      ['lea', 'The reef is on the map. {species} of {total} species in the Field Guide. The council is reading it right now.'],
      ['hm', 'Someone is mapping our claim. Drill Queen, clear the coral garden.'],
      ['lea', 'Cold-water corals take centuries to grow. Keep your beacons off them.'],
      ['lea', 'The Queen fires torpedoes from a hatch in its nose. When it opens, get out of the way, or shoot them down.'],
    ] },
    level3: { title: 'DAY 4 · NODULE PLAIN', lines: [
      ['lea', 'The Queen is scrap metal. Next: the Nodule Plain, 1,000 metres down, with a strong current.'],
      ['hm', 'Crawlers, drill their scans to dust. Harvester, crush that drone.'],
      ['lea', 'Aim your beacons a little upstream, and shoot the crawlers before they eat your scans.'],
    ] },
    level4: { title: 'DAY 5 · WRECK CANYON', lines: [
      ['lea', 'An old research ship lies in the canyon. Its logbooks prove this field was studied decades ago.'],
      ['hm', 'Sentinels, guard the canyon. Nothing gets near that wreck.'],
      ['lea', 'Fly low between the walls or high over them. Your call, Triton.'],
    ] },
    level5: { title: 'DAY 6 · HADAL VENTS', lines: [
      ['lea', 'One level left: the Hadal Vents, 3,000 metres down. Pitch black, and full of chimneys.'],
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
  // Radio calls during a level: [who, text]
  radio: {
    sighting: ['lea', 'Life signs nearby! Point your nose camera at it to photograph it.'],
    queen: ['hm', 'Drill Queen, get that student drone out of my field.'],
    harvester: ['hm', 'Harvester, crush it and keep digging.'],
    rig: ['hm', 'Deep Rig online. Nothing leaves the vents.'],
    bossDown: ['lea', 'Got it! Bring the data home, Triton.'],
    newSpecies: ['lea', '{name}! That goes straight into the report.'],
    outside: ['lea', 'Triton, you are leaving the mission area. Turn back!'],
    reinforce: ['hm', 'More units to the field. Now!'],
    tower: ['lea', 'Drill tower down! Fewer robots from that side.'],
    torpedoes: ['lea', 'Incoming torpedoes! Break left or right, or shoot them.'],
  },

  // ---- Challenges: three optional goals per level (not sliders). n[i] is the number for level i,
  // + grow per finished survey; coins grow by half per survey. Each is paid once per survey and level.
  challenges: {
    kills: { text: 'Stop {n} robots', n: [6, 8, 10, 12, 14, 18], grow: 4, coins: 40 },
    chain: { text: 'Reach a ×4 chain', coins: 40 },
    power: { text: 'Grab {n} power-ups', n: [1, 1, 2, 2, 3, 3], grow: 1, coins: 40 },
    clean: { text: 'No coral or manta hits', coins: 40 },
    nohit: { text: 'Lose no hull', coins: 60 },
    arches: { text: 'Fly through {n} arches', n: [2, 3, 2, 2, 2, 2], grow: 1, coins: 50 },
    towers: { text: 'Bring down {n} drill towers', n: [1, 2, 2, 2, 2, 3], grow: 0, coins: 50 },
    quick: { text: 'Finish within {n} minutes', n: [4, 5, 5, 6, 6, 7], grow: 0, coins: 60 },
  },

  // ---- The six levels (not sliders) ---------------------------------------------------------
  // relief: height of the floor's hills (x about 1.8 m). rock / reefStone: stone colours. caustics: moving light on the floor (0 = none).
  // scatter: sea life on the floor, [kind, count, cluster spread m, colours, min size, max size, 'vents' = round the vents].
  // rockLife / reefLife: what grows on rocks and arches / on reef mounds, [kind, colours, min size, max size]. All of it is scenery.
  // size: half the mission area's side, m. layout: open, reef, mounds (tall coral mounds), plain,
  // canyon (two rock walls, canyon = half the gap) or vents (black-smoker chimneys).
  // Life and structure: fish (schools), fishCol (their colours), jellies, arches (rock gates to fly
  // through), towers (Hollowmark drill towers), mounds (reef mounds: moundW, moundH their size; reefStone, reefLife their look). robots: how many patrol at the start
  // (+1 each per finished survey); reinforce: the kinds Hollowmark sends in from the edge; cap: most
  // robots at once. threat: how hard its robots start. boss: a key of bosses, or null.
  levels: [
    { name: 'Shelf Edge', depth: 200, size: 55, layout: 'open', threat: 0.9, boss: null, intro: 'Open shelf · learn to fly',
      fish: 6, fishCol: [0xb8c8d8, 0xd8c090], jellies: 0, arches: 2, towers: 1,
      challenges: ['kills', 'arches', 'quick'], battery: 240, vents: 3, nodules: 1, wrecks: 0, coral: 5, mantas: 2, rocks: 24, boulders: 4,
      current: 0, robots: { drone: 3, mine: 2, crawler: 0, sentinel: 0 }, reinforce: ['drone', 'mine'], cap: 7,
      crates: 2, batteries: 1, patches: 0, crawlerHp: 2, species: 1, water: ['#2f7fae', '#0d3a63'], light: 1.0, rays: true, floor: '#b8a47f',
      relief: 1.5, rock: '#a39a8a', crust: ['#d98a8a', '#e3b45a', '#b56a9a'], caustics: 0.1,
      scatter: [['pebble', 260, 2.5, ['#8d8478', '#a2988a', '#6f6a62'], 0.25, 0.7], ['star', 47, 2, ['#e0703a', '#c8443a', '#e8a040'], 0.8, 1.2],
        ['urchin', 40, 1.5, ['#5a2f5e', '#3a2a3a', '#8a3a4a'], 0.8, 1.2], ['sponge', 47, 2, ['#e8c04a', '#e8904a', '#d8d0b0'], 0.8, 1.4],
        ['anemone', 54, 1.6, ['#f0a0b8', '#ffe8d8', '#ff9a5a'], 0.8, 1.3], ['brittle', 61, 2.5, ['#c8a890', '#a88870'], 0.9, 1.3]],
      rockLife: [['anemone', ['#f0a0b8', '#ffe8d8', '#ff9a5a'], 0.7, 1.1], ['sponge', ['#e8c04a', '#e8904a'], 0.6, 1], ['urchin', ['#5a2f5e', '#3a2a3a'], 0.8, 1.1]] },
    { name: 'Lophelia Reef', depth: 320, size: 64, layout: 'mounds', mounds: 16, moundW: [7, 12], moundH: [6, 12], threat: 0.95, boss: null, intro: 'A living reef: coral mounds, arches, fish',
      fish: 14, fishCol: [0xffa24a, 0xffd23a, 0x9fd8ff, 0xff7aa8], jellies: 3, arches: 5, towers: 2,
      challenges: ['arches', 'towers', 'clean'], battery: 260, vents: 2, nodules: 1, wrecks: 1, coral: 14, mantas: 3, rocks: 10, boulders: 2,
      current: 0.4, robots: { drone: 4, mine: 3, crawler: 1, sentinel: 0 }, reinforce: ['drone', 'drone', 'mine'], cap: 9,
      crates: 3, batteries: 1, patches: 1, crawlerHp: 2, species: 1, water: ['#2a86b0', '#0c3d66'], light: 0.95, rays: true, floor: '#d2bd96',
      relief: 1.6, rock: '#ab9c88', crust: ['#e08a7a', '#f0c060', '#f2e6d0'], reefStone: '#e2c9a6', caustics: 0.09,
      reefLife: [['coral', ['#f6f1e6', '#fff2dc', '#ffb070', '#ff9050'], 1.5, 2.8], ['coral', ['#f6f1e6', '#ffd8b0', '#ff7a40'], 1.4, 2.4], ['coral', ['#fff6ea', '#ffc890'], 1.2, 2],
        ['sponge', ['#ffd040', '#ff8a3a'], 0.8, 1.3], ['anemone', ['#ff8ab0', '#fff0e0'], 0.8, 1.2],
        ['fan', ['#ff6a3a', '#ffb03a', '#e04a6a'], 1.4, 2.4], ['vase', ['#f0d8a8', '#e8a868'], 1, 1.6]],
      scatter: [['pebble', 160, 2.5, ['#a89a84', '#8e8272'], 0.25, 0.7], ['sponge', 47, 2, ['#ffd040', '#ff8a3a', '#f0e0b0'], 0.8, 1.4],
        ['vase', 22, 2, ['#f0d8a8', '#e8a868'], 1, 1.6], ['anemone', 54, 1.6, ['#ff8ab0', '#fff0e0', '#ffa060'], 0.8, 1.3],
        ['star', 40, 2, ['#e0703a', '#c8443a', '#9a4ac0'], 0.8, 1.2], ['fan', 29, 2, ['#ff6a3a', '#ffb03a', '#e04a6a'], 1.2, 2],
        ['urchin', 25, 1.5, ['#5a2f5e', '#8a3a4a'], 0.8, 1.2], ['crinoid', 14, 1.5, ['#ffe070', '#ff8a5a'], 0.8, 1.3], ['brittle', 36, 2.5, ['#c8a890'], 0.9, 1.3]],
      rockLife: [['anemone', ['#ff8ab0', '#fff0e0'], 0.7, 1.1], ['sponge', ['#ffd040', '#ff8a3a'], 0.6, 1], ['fan', ['#ff6a3a', '#ffb03a'], 0.9, 1.5]] },
    { name: 'Coral Garden', depth: 450, size: 62, layout: 'reef', threat: 1.0, boss: 'queen', intro: 'Coral everywhere · keep beacons off it',
      fish: 8, fishCol: [0xff9a6a, 0xc8d8e8], jellies: 2, arches: 2, towers: 2,
      challenges: ['clean', 'chain', 'nohit'], battery: 260, vents: 2, nodules: 2, wrecks: 1, coral: 24, mantas: 4, rocks: 16, boulders: 6,
      current: 0, robots: { drone: 4, mine: 3, crawler: 1, sentinel: 0 }, reinforce: ['drone', 'drone', 'mine'], cap: 9,
      crates: 3, batteries: 1, patches: 1, crawlerHp: 2, species: 1, water: ['#2a6f9e', '#0b3159'], light: 0.9, rays: true, floor: '#c2ab84',
      relief: 1.4, rock: '#a08c76', crust: ['#c96a9a', '#e0a050', '#7ab08a'], caustics: 0.08,
      mounds: 9, moundW: [6, 10], moundH: [2.5, 5], reefStone: '#cdb48e',
      reefLife: [['brain', ['#c8b070', '#a8a060', '#d8a060', '#90a878'], 0.9, 1.9], ['fan', ['#f0a030', '#e8c040', '#f2e6d0'], 1.2, 2.2],
        ['sponge', ['#e8c04a', '#e8904a', '#c060a0'], 0.8, 1.4], ['anemone', ['#f0a0b8', '#ffe8d8', '#80d0c0'], 0.8, 1.3], ['vase', ['#e8a868', '#c060a0'], 0.9, 1.5]],
      scatter: [['brain', 54, 2.5, ['#c8b070', '#a8a060', '#d8a060', '#90a878'], 0.9, 1.8], ['fan', 47, 2, ['#f0a030', '#e8c040', '#f2e6d0'], 1.2, 2.2],
        ['sponge', 50, 2, ['#e8c04a', '#e8904a', '#c060a0'], 0.8, 1.4], ['anemone', 54, 1.6, ['#f0a0b8', '#ffe8d8', '#80d0c0'], 0.8, 1.3],
        ['star', 32, 2, ['#e0703a', '#4a6ad0', '#e8a040'], 0.8, 1.2], ['urchin', 29, 1.5, ['#3a2a3a', '#8a3a4a'], 0.8, 1.2],
        ['pebble', 140, 2.5, ['#9a8a74', '#7e705f'], 0.25, 0.7]],
      rockLife: [['fan', ['#f0a030', '#e8c040'], 0.9, 1.6], ['anemone', ['#f0a0b8', '#80d0c0'], 0.7, 1.1],
        ['sponge', ['#e8c04a', '#c060a0'], 0.6, 1], ['brain', ['#c8b070', '#90a878'], 0.6, 1]] },
    { name: 'Nodule Plain', depth: 1000, size: 72, layout: 'plain', threat: 1.15, boss: 'harvester', intro: 'A current drifts your beacons',
      fish: 4, fishCol: [0x9fb8c8], jellies: 4, arches: 1, towers: 2,
      challenges: ['power', 'kills', 'quick'], battery: 280, vents: 2, nodules: 4, wrecks: 1, coral: 8, mantas: 2, rocks: 14, boulders: 5,
      current: 2.2, robots: { drone: 4, mine: 3, crawler: 3, sentinel: 0 }, reinforce: ['crawler', 'drone', 'mine'], cap: 11,
      crates: 3, batteries: 2, patches: 1, crawlerHp: 3, species: 1, water: ['#164f7e', '#06203e'], light: 0.7, rays: false, floor: '#7f7669',
      relief: 0.8, rock: '#6a6258', crust: ['#c8c0b0'],
      scatter: [['pebble', 380, 3, ['#2e2b28', '#45403a', '#3a3631'], 0.3, 0.9], ['pen', 61, 2.5, ['#f0c090', '#f8e8d0', '#e89860'], 0.9, 1.5],
        ['cucumber', 43, 3, ['#c78aa0', '#a8708c', '#d8a0a8'], 0.9, 1.4], ['brittle', 72, 3, ['#d8c8b8', '#b8a898'], 0.9, 1.4],
        ['crinoid', 25, 2, ['#f0e0a0', '#ffffff'], 0.9, 1.4], ['vase', 14, 2, ['#e8e4dc'], 1, 1.6]],
      rockLife: [['crinoid', ['#f0e0a0', '#ffffff'], 0.7, 1.1], ['brittle', ['#d8c8b8'], 0.9, 1.2], ['vase', ['#e8e4dc'], 0.7, 1.1]] },
    { name: 'Wreck Canyon', depth: 1800, size: 78, layout: 'canyon', canyon: 15, threat: 1.3, boss: null, intro: 'A canyon of rock walls · fly in it or over it',
      fish: 4, fishCol: [0x8fa8c0, 0xc0a0ff], jellies: 5, arches: 2, towers: 2,
      challenges: ['nohit', 'towers', 'chain'], battery: 300, vents: 2, nodules: 2, wrecks: 2, coral: 8, mantas: 1, rocks: 12, boulders: 3,
      current: 0.8, robots: { drone: 5, mine: 4, crawler: 2, sentinel: 4 }, reinforce: ['drone', 'sentinel', 'mine'], cap: 13,
      crates: 3, batteries: 2, patches: 2, crawlerHp: 3, species: 1, water: ['#103c66', '#041628'], light: 0.55, rays: false, floor: '#5f5a58',
      relief: 1.6, rock: '#76655a', crust: ['#d8c8a0', '#b89a88'],
      scatter: [['vase', 47, 2.5, ['#ece8e0', '#d8d0c0'], 1.1, 2.0], ['crinoid', 47, 2, ['#f0d070', '#ffffff', '#d84a3a'], 0.9, 1.6],
        ['brittle', 65, 3, ['#d8c8b8', '#e0a890'], 0.9, 1.4], ['pebble', 220, 3, ['#4a4440', '#3a3533'], 0.3, 0.9],
        ['pen', 29, 2, ['#f0c090', '#ffffff'], 0.9, 1.4], ['urchin', 22, 1.5, ['#e0a0a8', '#c08090'], 0.8, 1.2]],
      rockLife: [['crinoid', ['#f0d070', '#ffffff', '#d84a3a'], 0.7, 1.2], ['vase', ['#ece8e0'], 0.7, 1.2], ['anemone', ['#ffffff', '#ffd0a0'], 0.7, 1.1]] },
    { name: 'Hadal Vents', depth: 3000, size: 84, layout: 'vents', chimneys: 18, threat: 1.45, boss: 'rig', intro: 'Black-smoker chimneys in the dark',
      fish: 3, fishCol: [0x7fffe0, 0xd07fff], jellies: 7, arches: 1, towers: 3,
      challenges: ['kills', 'power', 'nohit'], battery: 320, vents: 5, nodules: 2, wrecks: 1, coral: 10, mantas: 2, rocks: 10, boulders: 2,
      current: 1.6, robots: { drone: 6, mine: 4, crawler: 3, sentinel: 3 }, reinforce: ['drone', 'drone', 'mine', 'crawler', 'sentinel'], cap: 15,
      crates: 4, batteries: 2, patches: 2, crawlerHp: 4, species: 2, water: ['#0a2a4c', '#010811'], light: 0.45, rays: false, floor: '#4b4752',
      relief: 1.7, rock: '#4a4248', crust: ['#8a7a6a'],
      scatter: [['tubes', 83, 1.2, ['#ffffff'], 0.9, 1.6, 'vents'], ['pebble', 220, 3, ['#2a2629', '#3a3438'], 0.3, 0.9],
        ['cucumber', 25, 3, ['#d8a0b8', '#b08098'], 0.9, 1.4], ['brittle', 47, 3, ['#e8e0d8'], 0.9, 1.4], ['crinoid', 18, 2, ['#e8e0c8'], 0.9, 1.4]],
      rockLife: [['brittle', ['#e8e0d8'], 0.8, 1.1], ['crinoid', ['#e8e0c8'], 0.7, 1.1]] },
  ],
};
