# Game Brief: Triton – Deep Survey

## In your words
Ich will ein Game kreieren das aussieht wie das carpet bombing handy spiel, also simple grafik, aber für die Drohne des nautum student clubs (https://www.nautum.de).

Ich hätte im dem Spiel doch gerne gegner die man abschießen kann und das spiel sollte fertig sein wenn alle scans abgeschlossen sind (die gegner kommen zwischendurch) also wie Carpet bombing nur mit tasks.

Mach es klarer, wann etwas als gescannt zählt; ein Fortschrittssystem mit Upgrades für Coins; das Erklär-Menü weniger überladen.

Die Gegner sollen nach und nach schwerer werden, und es soll verschiedene Bosse geben.

Denk dir aus, was dem Spiel mehr Tiefe gibt und es lustiger macht, und bau es ein.

Eine Storyline, damit der Spieler mitfiebert, und ein Key Feature, das es von anderen Spielen abhebt: Ideen sammeln und bewerten, welche am besten ist.

After play: Mir gefällt das spiel schon gut aber es muss auf jeden fall nochmal überarbeitet werden: 1. Das spiel sollte eine Map sein und nicht das man nur nach vorne fährt. einfach ein bereich und wenn man darüber hinausfährt kriegt man eine notiz das man nicht mehr im Missionsbereich ist. Die Drohne kann dann nach oben und unten gesteurt werden und die Tragflächen sollten sich dementsprechend bewegen. (Die geschwindigkeit sollte man auch steuern können)- Die Gegner müssen natürlich dementsprechend angepasst werden. 2. Das schießen sollte auch manuell passieren. Also der user sollte das ausführen. 3. mach die Gegner interessanter (diese sollten nur mit Schüssen schaden bekommen nicht durch die scans); zudem sollten sich die Roboter dann durch die map bewegen und nicht nur bei dem scanbereich stehen. 4. Als letzten Schritt kannst du Level erstellen (die unterscheidlich sind). Der start könnte beim jeden Level sein das man erstmal abtaucht.

After play: Das Spiel sollte auf dem Laptop so laufen, dass man auf dem ganzen screen etwas sieht. Und es sollte torpedos geben die man locken kann und dann schießt sonst ist es zu schwierig die Queen zu töten. Zudem sollte die Queen auch statt diesen mini queen torpedos normale schießen aber dafür halt aus der Queen raus. denen man dann ausweichen muss - mach da gerne eine gute animation draus (sodass sich beim schießen der Torpedos bei der Queen zum Beispiel eine klappe öffnet). Ansonsten kannst du gerne noch mehr Struktur einbauen sodass es sich lebendiger anfühlt. Zum Beispiel dann auch ein weiteres Level im Korallenriff.

After play: Wichtig, das logo ist noch falsch. check zudem bitte nochmal die Umgebung, das sieht zwar besser aus aber es sollte natürlicher design sein - nimm dir da zeit damit das sauber aussieht. bitte belege zudem die keys so das S= schießen; W= torpedo und A= Sonar der Rest kann gleich bleiben

**Pitch:** Dive down with nautum's underwater glider Triton and fly it freely over an open low-poly deep-sea map: carpet the task targets with sensor beacons, shoot down the illegal mining robots that roam the map, and finish the level when every scan is done and the boss is down.

**Genre:** arcade score attack, free-flight 3D drop-and-shoot game *(inferred (strong))*

**Controls:** phone: a stick bottom left steers (left/right turns, up/down climbs and dives), FIRE button (hold) shoots, TORPEDO button (hold on a target until LOCKED, release to fire), BEACON button (hold) drops beacons, a speed slider on the right. Desktop: arrow keys steer and climb, S fires, W held locks a torpedo and releasing fires it, A drops (sonar) beacons, Q/E slower/faster (Space, R and F still work too). Enter / tap starts and continues; a tap skips the descent. P pauses.

**Question:** is flying Triton freely over an open seafloor map (scan the targets, shoot the roaming robots, spare the coral) a fun level of a few minutes?

**Hooks:** a stream of beacons that sinks and pings, painting the seafloor teal, where precision (letting go over coral) matters as much as coverage; only the aimed sonar gun hurts robots. Each level is one bounded mission area with a list of scan tasks; Triton's wings and fins move as it turns, climbs and dives.

**Intent:**

## Look and references
- Look: calm, clean low-poly deep sea that reads as natural: rolling sand with ripple fields, faceted rocks with sediment on top, reefs grown over with life. Flat-shaded models, no textures; vertical blue gradient background darkening with depth plus exponential fog. Triton is the brightest object (light grey hull, cyan nav lights). Targets glow warm (vent with orange-teal glow, dark nodules that get a yellow survey marker once mapped, a wreck built from boxy hull pieces). Coral pink-red and mantas dark navy, both clearly "don't hit". Mapped area = translucent teal disc on the floor. Shadows cooler/bluer, light from above. Every figure drawn: no emoji, no plain circles. *(guessed, from your look words)*
- Signature: every beacon lands with an expanding sonar ring and leaves the floor painted teal, so the dive leaves a visible map behind it. *(guessed)*
- References: the phone drop game named in "In your words" (only its simple look and one-finger drop feel). `references/glider-top.webp`, `references/glider-side.webp` (Triton's shape and colours, already modelled in `assets/models/triton.glb`). `references/nautum-logo.png` (manta outline → silhouette of the protected manta; its blue → HUD primary colour).
- View: 3D · Camera: chase camera behind and above Triton, following its heading; fills any window: wide on a laptop (menus in a centre column), portrait on a phone.

## First minute
Triton dives from the bright surface into the blue, the depth counting down (a tap skips it). On the floor, hints teach steering, then the first vent sits straight ahead: hold BEACON, beacons stream down, rings ping, the vent turns "mapped" and a +score pops. The radar and edge arrows point at the next target; a drill drone spots Triton, stops, aims and dashes: dodge, turn and hold FIRE. Fly past the posts at the edge and Lea warns that you are leaving the mission area.

## Challenge
Six levels, each starting with a descent: Shelf Edge (200 m, open, drones and mines), Lophelia Reef (320 m, bright coral mounds, fish schools, rock arches, two drill towers), Coral Garden (450 m, reef full of coral, Drill Queen with hatch torpedoes), Nodule Plain (1,000 m, a current, crawlers that drill your scans away, Harvester), Wreck Canyon (1,800 m, two rock walls, walking sentinels) and Hadal Vents (3,000 m, dark, black-smoker chimneys, Deep Rig). Robots patrol the whole map, spot Triton and hunt it; Hollowmark sends reinforcements in from the edge and from its drill towers, and the threat rises over time. Hull 3; hull 0 or battery 0 = level failed, retry it. *(numbers in config.js)*

## Core loop
- Fly freely over the mission area: steer, climb, dive and set your speed; radar and arrows show the targets
- Hold BEACON over a target to carpet it; release over coral and mantas
- Robots roam the map and hunt Triton: drones aim and dash, mines home in and blast, crawlers drill scans away, sentinels walk and fire bursts; only your aimed shots stop them
- Hold TORPEDO on a robot, tower or boss part until it locks, release: a homing torpedo hits hard; crates carry more, and a boss fight starts with a full rack
- Fly through rock arches for an arch-run bonus; fish schools scatter and jellyfish drift past (scenery, never targets)
- Stopped robots may drop a power-up (triple shot, bubble shield, mega sonar): steer through it or stay on your scan line; quick kills build a ×2–×4 chain that also multiplies robot coins
- Three optional challenges per dive pay bonus coins (once per survey)
- Real deep-sea animals swim or crawl across some passes: hold one in the nose-camera cone ahead to photograph it into the Field Guide
- Between dives, a radio log moves the story on: the council vote, Hollowmark's next machine, what you have logged so far
- Leaving the mission area: a warning, and Triton turns back
- All scans done → the level's boss arrives (levels 3, 4, 6) → level complete, results with score and stars → next level; hull or battery gone → retry the level

## Goal & fail state
- Goal: complete every scan task of the level and beat its boss (all six levels to finish the game). Score and 1–3 stars per dive from hull left, battery left and habitat penalties.
- Fail: hull 0 (robot hits) or battery 0 ends the level; retry it from its start.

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
- [x] Three bosses after the last scan: Drill Queen (circles you; shoot it, dodge its charge), The Harvester (armoured; shoot into its hatch when it opens), Deep Rig (shoot two pods, then the core)
- [x] Power-ups dropped by robots (20 %, always from a Rig pod): triple shot, bubble shield (blocks one hit), mega sonar (bigger scan circle); timers on the HUD
- [x] Chain: the ×2–×4 score multiplier has a visible timer and multiplies robot coins
- [x] Story: Lea on the support ship vs. Hollowmark Mining (fictional) racing a council vote to protect the seabed; radio-log chapters before dives 1–3, after the last boss (vote day) and for each new survey; radio calls in play (sighting, boss arrival, boss down, new species)
- [x] Key feature, the Field Guide: 6 real deep-sea species (nautilus, giant isopod, anglerfish, vampire squid, dumbo octopus, yeti crab) as Blender models, photographed with the nose camera; first photo pays coins and goes into a Field Guide screen with real facts; the species count is the evidence in the story
- [x] Challenges: three optional goals per dive (stop N robots, ×4 chain, grab power-ups, no habitat hits, lose no hull, finish within N minutes); shown in the briefing, pause and results, a toast when done, paid once per survey and dive

- [x] Open map: one square mission area per level, posts mark the edge; leaving it shows "OUTSIDE THE MISSION AREA" and a radio warning, and Triton turns back
- [x] Free flight: turn, climb and dive (pitch), speed slider / Q-E; the wings and fins move with the stick; chase camera
- [x] Manual fire: FIRE button / Space, with a light aim assist (lock brackets on the target)
- [x] Robots roam the map: patrol, spot Triton, hunt it; drone dash, homing mines whose blast chain-reacts, crawlers that drill scans away, walking sentinels firing bursts; only shots hurt robots and bosses; reinforcements from the map edge
- [x] 5 different levels (Shelf Edge, Coral Garden, Nodule Plain, Wreck Canyon, Hadal Vents), each starting with a descent from the surface

- [x] Full-screen laptop layout: the 3D view fills a wide window, the camera looks further ahead, menus sit in a centre column; phones stay portrait
- [x] Lock-on torpedoes: hold R/TORPEDO with a target in the cone until LOCKED, release to fire a homing torpedo (big damage plus splash); 4 to start, +1 per crate, refilled when a boss arrives
- [x] Drill Queen fires torpedoes out of its own nose: a hatch with lamps opens, doors swing out, a volley of three homing torpedoes follows (red rings, "TORPEDOES INCOMING!"), then it closes; dodge them or shoot them down. Replaces its drone summons
- [x] More life and structure: fish schools that scatter, pulsing jellyfish, rock arches with a gold ring (arch runs), Hollowmark drill towers (send reinforcements; torpedo them until they fall), coral mounds
- [x] nautum logo drawn exactly as the real one (blue manta outline on a white badge) on the title, loading screen and radio
- [x] Natural seafloor: noise hills and sand-wave fields, faceted rocks with sediment on top and patches of encrusting life, natural stone arches, reef mounds grown over with coral and sponges, sea life scattered in clusters per level (sponges, anemones, sea fans, brain coral, sea stars, brittle stars, urchins, sea pens, sea lilies, sea cucumbers, tube worms at the deep vents), soft shade at rock feet, faint moving light on shallow levels, burrows and trails deep down; scenery only (config.js: relief, rock, crust, scatter, rockLife, reefLife)
- [x] Keys: S fire, W torpedo, A beacons, arrow keys steer
- [x] 6th level Lophelia Reef (320 m), a bright coral reef between Shelf Edge and Coral Garden; new challenges: fly through arches, bring down drill towers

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
