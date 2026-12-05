# Game Brief: Triton – Deep Survey

## In your words
Ich will ein Game kreieren das aussieht wie das carpet bombing handy spiel, also simple grafik, aber für die Drohne des nautum student clubs (https://www.nautum.de).

Ich hätte im dem Spiel doch gerne gegner die man abschießen kann und das spiel sollte fertig sein wenn alle scans abgeschlossen sind (die gegner kommen zwischendurch) also wie Carpet bombing nur mit tasks.

Mach es klarer, wann etwas als gescannt zählt; ein Fortschrittssystem mit Upgrades für Coins; das Erklär-Menü weniger überladen.

Die Gegner sollen nach und nach schwerer werden, und es soll verschiedene Bosse geben.

Denk dir aus, was dem Spiel mehr Tiefe gibt und es lustiger macht, und bau es ein.

Eine Storyline, damit der Spieler mitfiebert, und ein Key Feature, das es von anderen Spielen abhebt: Ideen sammeln und bewerten, welche am besten ist.

After play:

**Pitch:** Fly nautum's underwater glider Triton in survey passes over a low-poly deep-sea floor: carpet the task targets with sensor beacons, shoot down the illegal mining robots that show up in between, and finish the dive when every scan is done.

**Genre:** arcade score attack, auto-scrolling drop game *(inferred (strong))*

**Controls:** phone: drag left/right to steer, hold anywhere to release beacons; the sonar gun fires forward on its own. Desktop: ←/→ or A/D to steer, hold Space to drop beacons. Enter / tap starts and continues. P pauses. *(guessed: auto-fire, so it stays one finger)*

**Question:** is "carpet the targets, shoot the robots, spare the coral" a fun task-by-task dive of a few minutes? *(guessed)*

**Hooks:** a stream of beacons that sinks and pings, painting the seafloor teal, where precision (letting go over coral) matters as much as coverage; beacons also knock out robots on the floor, the sonar gun the ones that swim. Each dive is a list of scan tasks done over several survey passes (like a real AUV's lawnmower pattern).

**Intent:**

## Look and references
- Look: calm, clean low-poly deep sea. Flat-shaded models, no textures; vertical blue gradient background darkening with depth plus exponential fog. Triton is the brightest object (light grey hull, cyan nav lights). Targets glow warm (vent with orange-teal glow, dark nodules that get a yellow survey marker once mapped, a wreck built from boxy hull pieces). Coral pink-red and mantas dark navy, both clearly "don't hit". Mapped area = translucent teal disc on the floor. Shadows cooler/bluer, light from above. Every figure drawn: no emoji, no plain circles. *(guessed, from your look words)*
- Signature: every beacon lands with an expanding sonar ring and leaves the floor painted teal, so the dive leaves a visible map behind it. *(guessed)*
- References: the phone drop game named in "In your words" (only its simple look and one-finger drop feel). `references/glider-top.webp`, `references/glider-side.webp` (Triton's shape and colours, already modelled in `assets/models/triton.glb`). `references/nautum-logo.png` (manta outline → silhouette of the protected manta; its blue → HUD primary colour).
- View: 3D · Camera: behind and above Triton, about 50° tilt, looking ahead down the track; portrait 9:16, fits any window.

## First minute
Triton glides in over sand; a hint reads "hold to drop beacons". The first vent sits straight ahead with nothing around it: the player holds, beacons stream down, rings ping, the vent turns "mapped" and a +score pops. Seconds 10–20: a nodule field next to a coral patch — let go over the coral, hold again after it (the moment it clicks). By ~30 s a manta glides across the track, and the first drill drone swims at Triton: lined up ahead, the sonar gun pops it. At the end of the strip Triton turns for the next survey pass and the task list shows what is left.

## Challenge
Dive 1 (200 m) is calm for its first pass: two drill drones, then mine buoys. Mining crawlers sit on unscanned targets and jam them until a beacon knocks them out. Dive 2 (1,000 m) adds a sideways current that drifts falling beacons and more robots; dive 3 (3,000 m) adds sentinel turrets that fire slow bubbles up at Triton, and is dark with glowing life. Hull 3; a hit costs 1, a hull pickup restores 1. Hull 0 or battery 0 = dive failed, retry the dive. Beacons are limited, crates refill them each pass. *(guessed numbers, in config.js)*

## Core loop
- Fly a survey pass: steer over task targets and hold to carpet them; release over coral and mantas
- Robots show up in between: the sonar gun downs the swimmers, beacons knock out the ones on the floor; they ram, explode, jam targets or shoot
- Stopped robots may drop a power-up (triple shot, bubble shield, mega sonar): steer through it or stay on your scan line; quick kills build a ×2–×4 chain that also multiplies robot coins
- Three optional challenges per dive pay bonus coins (once per survey)
- Real deep-sea animals swim or crawl across some passes: hold one in the nose-camera cone ahead to photograph it into the Field Guide
- Between dives, a radio log moves the story on: the council vote, Hollowmark's next machine, what you have logged so far
- End of the strip → turn for the next pass with the mapped floor kept; the task list shows what is left
- All scans done → the dive's boss arrives → boss down: dive complete, results with score and stars → next dive; hull or battery gone → retry the dive

## Goal & fail state
- Goal: complete every scan task of the dive (all three dives to finish the game). Score and 1–3 stars per dive from hull left, battery left and habitat penalties.
- Fail: hull 0 (robot hits) or battery 0 (too many passes) ends the dive; retry it from its start.

## Features
- [x] Triton (`assets/models/triton.glb`) cruising forward in survey passes, steering left/right, hold to drop sinking beacons, auto-firing sonar gun
- [x] Beacon landing: sonar ring + persistent teal mapped disc; a target counts as scanned once enough of it is covered
- [x] Scan tasks per dive: vents, nodule fields, a wreck; task list on the HUD; dive ends when all are done
- [x] 4 robot kinds, each with its own silhouette and attack: drill drone (rams), mine buoy (explodes on contact), mining crawler (jams a target until knocked out), sentinel turret (shoots bubbles up)
- [x] Protected life: coral and mantas (logo silhouette) — penalty and red pop on a hit
- [x] HUD: score with multiplier, best score, hull, battery bar, beacon count, depth, task list
- [x] Pickups: beacon crates, battery cells, hull patches
- [x] 3 dives (200 m, 1,000 m, 3,000 m), darker and busier each time; results with stars; game complete after dive 3
- [x] Depth atmosphere: gradient, fog, light rays near the surface, marine snow, glowing life deep down
- [x] Clear scans: a circle on the floor shows where beacons land; every target ring fills up with a % as it is painted, full = scanned
- [x] Briefing before each dive: goal, how a scan works, controls (dive 1 only), only what is new about the enemies
- [x] Coins (scans, robots, stars; kept between runs, also on a failed dive) and a workshop with 6 upgrades: wide sonar, beacon bay, battery pack, hull plating, sonar gun, thrusters
- [x] Harder over time: a threat level per dive, rising each pass and each survey (faster robots, armoured drones); after dive 3 the survey starts again, harder
- [x] Three bosses, one after the last scan of each dive: Drill Queen (shoot, dodge its charge), The Harvester (beacons on its hatch), Deep Rig (shoot two pods, then beacon the core)
- [x] Power-ups dropped by robots (20 %, always from a Rig pod): triple shot, bubble shield (blocks one hit), mega sonar (bigger scan circle); timers on the HUD
- [x] Chain: the ×2–×4 score multiplier has a visible timer and multiplies robot coins
- [x] Story: Lea on the support ship vs. Hollowmark Mining (fictional) racing a council vote to protect the seabed; radio-log chapters before dives 1–3, after the last boss (vote day) and for each new survey; radio calls in play (sighting, boss arrival, boss down, new species)
- [x] Key feature, the Field Guide: 6 real deep-sea species (nautilus, giant isopod, anglerfish, vampire squid, dumbo octopus, yeti crab) as Blender models, photographed with the nose camera; first photo pays coins and goes into a Field Guide screen with real facts; the species count is the evidence in the story
- [x] Challenges: three optional goals per dive (stop N robots, ×4 chain, grab power-ups, no habitat hits, lose no hull, finish within N passes); shown in the briefing, pause and results, a toast when done, paid once per survey and dive

## Keep
-

## Avoid
- The named phone game's name, art, levels, UI and sounds
- Shooting animals: only the mining robots are enemies *(guessed)*

## Out of scope
- Online leaderboard: needs a server
- Platform: phone: it runs in a phone's browser, with no touch kit yet: touch controls are built from your words, and no check plays them.

## Build order
1. The slice: dive 1 with survey passes, beacon carpets, scan tasks, all 4 robot kinds' code, coral and manta penalties, pickups, HUD, results and retry. *(built)*
2. Dives 2 and 3 from config (current, sentinels, darkness), sound (sonar ping, hits, ambient hum), game-complete screen. *(built)*

---
**Kill condition:** if carpeting still feels like plain spamming after two tuning rounds *(guessed)*

**Who it's for / what they feel:** nautum members, sponsors and visitors at events — a few-minute "I mapped the deep sea and stopped the miners" with a best score to beat *(guessed)*

**Games you love / don't:** love the simple-graphics phone drop game named in "In your words" (its look and feel)
