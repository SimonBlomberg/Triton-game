# Game Brief: Triton – Deep Survey

## Pitch
One-tap arcade game for phones. Player guides **Triton**, the autonomous underwater vehicle of the Munich student initiative nautum, across a low-poly deep-sea floor and drops carpets of sensor beacons / sonar pings to map scientific targets while sparing fragile habitats.

## Inspiration (genre only)
Simple mobile "drop on targets from above" arcade games with flat low-poly art. Do NOT copy names, art, levels, UI or sounds of any existing game. All content is original and themed on deep-sea exploration.

## Platform
- Mobile browser first (portrait, touch), also playable on desktop (mouse / space bar).
- Target: 60 fps on a mid-range phone. Keep draw calls low, no post-processing.

## Core loop (one level = one dive, 45–90 s)
1. Triton cruises forward automatically over the seafloor (camera behind/above, ~50° tilt).
2. Player steers left/right by dragging (or tilt later); **hold** to release a continuous stream of beacons, release to stop.
3. Beacons sink with slight drift and "ping" where they land, revealing a circular mapped area.
4. Targets (hydrothermal vents, manganese nodule fields, shipwrecks, unknown objects) score when covered by mapped area.
5. Protected zones (coral, sponges, fish schools, octopus) cost points if hit by a beacon.
6. Limits: battery (time) and beacon count. Pickups: battery cells, beacon crates.
7. End screen: % of targets mapped, habitat penalty, 1–3 stars, "next dive site".

## Progression
- Dive sites with increasing depth: 200 m → 1,000 m → 3,000 m (Triton's rated depth). Deeper = darker, more fog, bioluminescent accents, currents that drift beacons.
- Optional upgrades between dives: larger sonar radius, more beacons, battery capacity (nods to real subsystems: propulsion, sensors, electronics).

## Art direction
- Low-poly, flat-shaded, 4–6 colors per scene, vertex colors or single-color materials, no textures.
- Water: gradient background + exponential fog by depth; floating particles for "marine snow".
- Triton: matches the "NAUTUM GLIDER" renders in `references/` – light-grey torpedo hull with rounded nose, swept low wings, swept vertical tail fin with nautum logo badge, small horizontal stabilisers, rear thruster, small antenna mast and dark-blue hatch on top, cyan nav lights on the nose. Model: `assets/models/triton.glb` (Blender script `tools/blender/build_assets.py`).
- nautum logo: manta-ray outline in dark blue (`references/nautum-logo.png`), usable as app icon / favicon and as a motif (e.g. manta rays as a protected species in the levels).
- UI: clean, large touch targets, nautum blue as primary color. Mapping effect = expanding ring + teal fill.

## Audio (later)
Soft sonar ping on landing, low ambient hum, short success chime. No music required for prototype.

## Tech
- three.js, glTF models from `assets/models/`, start as one-shot prototype in `prototypes/triton/`, grow to Vite + TypeScript.
- Deterministic level generation from a seed (so runs can be replayed in tests).

## Out of scope for the prototype
Accounts, online leaderboard, monetization, app-store builds.

## Credits
Made for nautum (www.nautum.de), student initiative for autonomous deep-sea exploration, Munich.
