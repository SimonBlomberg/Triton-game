# Check run — Triton – Deep Survey (2026-12-05)

The repo's own headless check (`one-shot-check.sh`) could not run on this Mac: no Chrome, Edge,
Chromium or Node.js installed. Checked instead in Claude Code's built-in browser over a local
server (`python3 -m http.server`), phone viewport 375x812:

- Boots: title, play, pause, results, dive failed and figures scenes open with no console errors.
- Play shots: evidence/02-play-dive1.jpg, evidence/03-play-dive3.jpg.
- Responds: keys (Enter, arrows, Space, P), tap to start, drag to steer while dropping, pause button.
- Full run: a console autopilot (not part of the game) completed all three dives with the normal
  hull and beacons: dive 1 in 2 passes (3 stars), dive 2 in 2 passes (3 stars), dive 3 in 2 passes
  (2 stars, 2 hull lost). A fixed-lane run without dodging lost hull and failed on battery.
- Figures: every robot kind, the protected life, targets and pickups with their names
  (evidence/04-figures.jpg); no emoji or font symbols drawn as art.
- Not checked: sound (Web Audio, not heard), a real phone, how it feels to a person.

## 2026-12-05: instructions pass (goal, controls, when a dive ends)

Feedback: "es fehlen anweisungen was das ziel ist und was die controls sind dazu noch wann levels fertig sind".

- New briefing screen before every dive: mission (scan every target, task counts), how to play (drag / ← → / A D, hold / Space, auto gun, P), the robots in that dive with one line each, coral and mantas, the current from dive 2, and the fail rule. `08-briefing.jpg`
- HUD: "GOAL: SCAN ALL TARGETS", a progress bar `done/total · pass n`, and a bouncing SCAN arrow over the next target ahead (red "CRAWLER: DROP ON IT" when jammed). `09-goal-hud-arrow.jpg`
- Each scan shows "n scans left to finish the dive" / "Last scan left!".
- Pause lists the goal and the controls. `10-pause-help.jpg`
- Checked at 375×812: title → briefing → play; autopilot finished dive 1 (6/6, hull 3), results → briefing of dive 2. No console errors.

## 2026-12-05: clear scans, coins and workshop, shorter briefing

Feedback: when a target counts as scanned felt random; wants upgrades bought with coins; the explaining menu was too cluttered.

- Scans: a dashed circle on the floor shows where a beacon dropped now will land (solid teal while holding). Each target ring ahead fills up as it is painted, with a % label; 100 % = scanned (the old 60 % coverage rule, shown as 0–100). `12-scan-ring-progress.jpg`
- Coins: +10 per scan, +2 per robot, +15 per star; saved in localStorage, kept on a failed dive. HUD shows the coin count.
- Workshop: 6 upgrades with 2–4 levels each, values and costs in `config.js` `upgrades`. Reached from the title, results and fail screens (button or W). Tap or ↑↓ + Enter to buy. `14-workshop.jpg`, `13-results-coins.jpg`, `15-title-buttons.jpg`
- Briefing: goal + an animated filling ring, controls only on dive 1, enemies only when new. `11-briefing-short.jpg`
- Checked at 375×812: title tap → briefing → play; autopilot finished dive 1 (6/6, 3 stars, +113 coins); workshop buy, refused buy, keyboard select, continue → dive 2 briefing (sentinel + current only); battery fail → fail screen with retry/workshop. No console errors.

## 2026-12-05: harder over time, three bosses

Feedback: enemies should get progressively harder; add different bosses.

- Threat: dive 1.0 / 1.2 / 1.45, +0.12 per pass, +0.4 per finished survey. Robot speed and homing × threat, sentinel reload ÷ threat, bubbles × √threat; from 1.5 drones take 2 shots (drawn bigger) and mines one more. Each later survey adds one robot of each kind per pass.
- After the last scan the dive's boss arrives (beacons refilled, battery paused); the dive ends when it goes down (+800–1400 score, +30 × dive coins).
  - Drill Queen (dive 1): flies ahead, launches drone pairs, charges down a red-marked lane, then swims back over Triton. Gun only. `16-boss-queen-charge.jpg`
  - The Harvester (dive 2): sea-floor miner, fires bubble fans and lays mines; Triton catches up with it, beacons on its hatch ("HIT HERE") hurt it, then it digs ahead again. `17-boss-harvester.jpg`
  - Deep Rig (dive 3): two gun pods to shoot off, then the core sinks to the floor and must be beaconed while drones come. `18-boss-rig-pods.jpg`, `19-boss-rig-core.jpg`
- After dive 3: "SURVEY 2 · HARDER" restarts at dive 1 with higher threat, score and upgrades kept. `20-survey2-briefing.jpg`
- Autopilot runs at 375×812: dive 1 + Queen (hull 2), dive 2 + Harvester (hull 3), dive 3 + Rig (hull 1), survey 2 briefing at threat 1.40. Fixed on the way: the Queen hit Triton on her way back (now swims over it); the Harvester could be met with 3 beacons (now refilled). No console errors.

## 2026-12-05: power-ups, chain coins, challenges

Feedback: "think what could give it more depth and make it more fun and implement it".

- Power-ups: a stopped robot drops one 20 % of the time (a Rig gun pod always): triple shot (fan of 3 shots, 9 s), bubble shield (blocks the next hit, waits 15 s), mega sonar (scan circle ×1.6, 9 s). They float at Triton's height with a name label, blink before fading (12 s); running ones show a timer under the coin pill. `22-powerups.jpg`, `25-shield-popped.jpg`
- Chain: the existing ×2–×4 multiplier gets a run-out bar and now multiplies robot coins (scan coins stay flat: with both, dive 1 paid 353 coins, too fast for the workshop).
- Challenges: 3 per dive from `config.js` `challenges`, shown in the briefing, pause and results; counting ones pay the moment they are met (toast), the rest at the end of the dive; stored per survey and dive in the wallet, so each pays once per survey. `21-briefing-challenges.jpg`, `23-results-challenges.jpg`, `24-challenge-toast.jpg`
- Autopilot at 375×812: dive 1 won (kills + chain done, clean missed), dive 2 won (all three missed: the autopilot ignores power-ups), dive 3 reached the Rig and failed on hull (the autopilot does not dodge; earlier it won with hull 1). Shield check: hull stayed 3 after "Shield popped". No console errors.
- Not checked: hand play, whether the power-up detour feels worth it, challenge balance.

## 2026-12-05: story and the Field Guide

Feedback: wants a storyline so the player is invested, and a key feature that sets it apart; go through ideas and pick the best.

Ideas weighed (story): (A) save the seabed before a council vote vs. an illegal mining company, (B) find a lost research vessel's black box, (C) Triton's own log as an AI learning about the sea. Picked A: it explains every system already built (scans = maps as evidence, robots = the company's miners, bosses = its flagship machines, Survey 2 = the backup fleet) and fits nautum's ocean-exploration mission.
Ideas weighed (key feature): Field Guide (photograph real species), sonar-ping darkness at depth, a shareable "survey map" card, a charged sonar-pulse ability, a rare-find bonus target. Picked the Field Guide: it is unusual for an arcade shooter (the most valuable thing on screen is an animal you must not shoot), it teaches real biology, it gives a collection goal across runs, it feeds the story's evidence, and it reuses the one-finger steering.

- Story: radio-log scene (chapters intro, dive1, dive2, end, survey in `config.js` `story`), drawn portraits for Lea, Hollowmark and Triton, tap to advance, Skip story. In-play radio calls (`radio`): first sighting, boss arrival per boss, boss down, new species. `27-story-prologue.jpg`, `31-story-vote-day.jpg`
- Field Guide: 6 species models built in Blender (`build_sp_*`), 2 per dive; 75 % chance per pass, unlogged ones first. The nose-camera cone (3 m wide, 28 m ahead) fills the photo in 0.9 s; corner brackets and "UNKNOWN LIFE · PHOTO" mark them. First photo +30 coins, a repeat +5. Saved in the wallet (`log`). Field Guide screen with the 3D models in cards, silhouettes for unknown ones, from the title (G) and results. `26-title-field-guide.jpg`, `28-photo-cone.jpg`, `29-new-species.jpg`, `30-field-guide.jpg`
- Also: task rows show a jammed target in red instead of an overlapping JAMMED label.
- Checked at 375×812: title → prologue (5 lines) → briefing → play; steering into the cone logged the nautilus (radio + toast + guide 2/6); autopilot dive 1 → results → "DAY 2" chapter; dive 3 with hull kept up logged dumbo + yeti, won → "VOTE DAY" (4 species in the line) → results → "SURVEY 2" chapter → briefing. No console errors from these runs.
- Not checked: hand play, whether the story text is read or skipped, whether the photo cone is too easy.
