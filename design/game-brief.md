# Game Brief: Triton – Deep Survey

## In your words
Ich will ein Game kreieren das aussieht wie das carpet bombing handy spiel, also simple grafik, aber für die Drohne des nautum student clubs (https://www.nautum.de).

After play:

**Pitch:** Steer nautum's underwater glider Triton over a low-poly deep-sea floor and lay carpets of sensor beacons that map vents, nodule fields and wrecks — without hitting the coral and mantas you're there to protect.

**Genre:** arcade score attack, auto-scrolling drop game *(inferred (strong))*

**Controls:** phone: drag left/right to steer, hold anywhere to release beacons. Desktop: ←/→ or A/D to steer, hold Space to drop. One tap / Space restarts.

**Question:** is "hold to carpet-drop, release to spare the coral" a fun one-more-go loop for 60 seconds? *(guessed)*

**Hooks:** a stream of beacons that sinks and pings, painting the seafloor teal, where precision (letting go over coral) matters as much as coverage.

**Intent:** soft or no failure *(provisional)*

## Look and references
- Look: calm, clean low-poly deep sea. Flat-shaded models, no textures; vertical blue gradient background darkening with depth plus exponential fog. Triton is the brightest object (light grey hull, cyan nav lights). Targets glow warm (vent with orange-teal glow, dark nodules that get a yellow survey marker once mapped, a wreck built from boxy hull pieces). Coral pink-red and mantas dark navy, both clearly "don't hit". Mapped area = translucent teal disc on the floor. Shadows cooler/bluer, light from above. Every figure drawn: no emoji, no plain circles. *(guessed, from your look words)*
- Signature: every beacon lands with an expanding sonar ring and leaves the floor painted teal, so the dive leaves a visible map behind it. *(guessed)*
- References: the phone drop game named in "In your words" (only its simple look and one-finger drop feel). `references/glider-top.webp`, `references/glider-side.webp` (Triton's shape and colours, already modelled in `assets/models/triton.glb`). `references/nautum-logo.png` (manta outline → silhouette of the protected manta; its blue → HUD primary colour).
- View: 3D · Camera: behind and above Triton, about 50° tilt, looking ahead down the track; portrait 9:16, fits any window.

## First minute
Triton glides in over sand; a hint reads "hold to drop beacons". The first vent sits straight ahead with nothing around it: the player holds, beacons stream down, rings ping, the vent turns "mapped" and a +score pops. Seconds 10–20: a nodule field next to a coral patch — let go over the coral, hold again after it (the moment it clicks). By ~30 s a manta glides across the track.

## Challenge
Calm for the first ~15 s. From ~20 s targets sit next to coral, so carpeting blindly costs points. From ~35 s a sideways current drifts falling beacons and mantas cross the track. Beacons are limited (about 40, plus crates), so spamming runs dry. No death: the run ends when the battery (60 s) is empty; the cost of playing badly is fewer stars. *(provisional)*

## Core loop
- Steer over a target, hold to carpet it with beacons, release over coral and mantas
- Mapped targets score; consecutive maps raise a multiplier; hitting protected life costs points
- Pick up beacon crates on the way; watch battery and beacons
- Battery empty → end screen with % mapped, penalties, 1–3 stars and best score → one tap to dive again

## Goal & fail state
- Goal: map as many targets as possible in 60 s for the best score and 3 stars. No loss state; a run ends when the battery is empty, stars measure it. *(provisional)*

## Features
- [ ] Triton (`assets/models/triton.glb`) cruising forward, steering left/right, hold to drop sinking beacons
- [ ] Beacon landing: sonar ring + persistent teal mapped disc; a target counts as mapped once enough of it is covered
- [ ] 3 target kinds: vent (`vent.glb`), nodule field (`nodule.glb` clusters), wreck (built in code); rocks (`rock.glb`) as scenery
- [ ] Protected life: coral (`coral.glb`, static) and mantas (moving, logo silhouette) — penalty and red score pop on a hit
- [ ] HUD: score with multiplier, best score (kept between visits), battery bar, beacon count, depth
- [ ] Beacon crates as pickups
- [ ] End screen: % mapped, habitat penalty, stars, best, "dive again"
- [ ] Depth atmosphere: gradient, fog, marine-snow particles

## Keep
-

## Avoid
- The named phone game's name, art, levels, UI and sounds
- Bombs, explosions or anything military: beacons and sensors only *(guessed)*

## Out of scope
- More dive sites (1,000 m, 3,000 m) with darker water and stronger currents: change it after play
- Upgrades between dives (sonar radius, beacon count, battery): grow it
- Online leaderboard: needs a server
- Sound (sonar ping, ambient hum): change it after play
- Platform: phone: it runs in a phone's browser, with no touch kit yet: touch controls are built from your words, and no check plays them.

## Build order
1. The slice: one 60 s dive at 200 m — steering, beacon carpets, mapping, coral and manta penalties, crates, HUD, end screen with stars and best score.

---
**Kill condition:** if holding and releasing still feels like plain spamming after two tuning rounds *(guessed)*

**Who it's for / what they feel:** nautum members, sponsors and visitors at events — a one-minute "I mapped the deep sea" with a best score to beat *(guessed)*

**Games you love / don't:** love the simple-graphics phone drop game named in "In your words" (its look and feel)
