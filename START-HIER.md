# Triton – Deep Survey: hier starten

Das Spiel ist gebaut und spielbar: `prototypes/triton-deep-survey/`.

## Spielen

**Am Mac:** im Finder `prototypes/triton-deep-survey/Spielen.command` doppelklicken. Der Browser öffnet sich mit dem Spiel; das Terminal-Fenster schließen beendet es.
(Beim ersten Mal fragt macOS evtl. nach: Rechtsklick → Öffnen.)

Oder im Terminal:
```bash
cd ~/Claude-Code-Game-Studios/prototypes/triton-deep-survey && python3 -m http.server 8000
```
dann http://localhost:8000 öffnen. Ein Doppelklick auf `index.html` allein reicht nicht: Browser laden die 3D-Modelle nicht von `file://`.

**Auf dem Handy (gleiches WLAN):**
```bash
cd ~/Claude-Code-Game-Studios/prototypes/triton-deep-survey && python3 -m http.server 8000 --bind 0.0.0.0
```
dann auf dem Handy `http://<IP-deines-Macs>:8000` öffnen (IP: Systemeinstellungen → WLAN → Details). Hochformat, „Zum Home-Bildschirm“ macht es fast zur App.

## Steuerung

| | Handy | Tastatur |
|---|---|---|
| Lenken, steigen, sinken | Stick unten links | Pfeiltasten (↑ = steigen) |
| Schießen | FIRE-Knopf halten | S halten (oder Leertaste) |
| Sonar-Bojen abwerfen | BEACON-Knopf halten | A halten (oder F) |
| Tempo | Schieberegler rechts | E schneller, Q langsamer |
| Abtauchen überspringen | antippen | Enter |
| Torpedo (halten bis LOCKED, loslassen = Schuss) | Knopf TORPEDO | W (oder R) |
| Pause | Knopf oben rechts | P |
| Ton an/aus | – | M |

## Das Spiel

- **6 Level**, jedes beginnt mit dem Abtauchen von der Oberfläche:
  1. **Shelf Edge** (200 m): offen und hell, zum Fliegenlernen; Drohnen und Minen
  2. **Lophelia Reef** (320 m): helles Korallenriff mit Fischschwärmen, Felsbögen und zwei Bohrtürmen
  3. **Coral Garden** (450 m): überall Korallen, Boss Drill Queen
  4. **Nodule Plain** (1.000 m): Strömung treibt die Bojen ab, Crawler, Boss The Harvester
  5. **Wreck Canyon** (1.800 m): zwei Felswände, durch die Schlucht oder darüber; Wachläufer
  6. **Hadal Vents** (3.000 m): dunkel, voller Schlote, Boss Deep Rig
- **Ganzer Bildschirm:** Auf dem Laptop füllt die 3D-Ansicht das ganze Fenster (Menüs in einer Mittelspalte), auf dem Handy bleibt es hochkant.
- **Torpedos:** TORPEDO-Knopf bzw. W halten, während ein Ziel vorne im Kegel ist; nach 0,8 s „LOCKED“, loslassen → ein Lenk-Torpedo trifft hart (auch Roboter daneben). 4 zum Start, +1 pro Kiste, beim Boss wird voll aufgefüllt. Ziele: Roboter, Bohrtürme, Boss-Teile.
- **Natürlicher Meeresboden:** Hügel und Sandwellen, kantige Felsen mit Sediment und Bewuchs, Steinbögen, bewachsene Riffhügel und je nach Tiefe andere Tiere und Pflanzen (Schwämme, Anemonen, Seefächer, Seesterne, Seeigel, Seefedern, Seelilien, Seegurken, Röhrenwürmer an den Schloten). Alles Kulisse; Werte pro Level in `config.js` (`relief`, `rock`, `scatter`, `rockLife`, `reefLife`).
- **Lebendiger Meeresboden:** Fischschwärme weichen aus, Quallen pulsieren (nur Kulisse, nie Gegner). Durch Felsbögen mit goldenem Ring fliegen gibt „Arch run!“. Hollowmark-Bohrtürme schicken Verstärkung; mit Torpedos oder Schüssen umlegen.
- **Offene Karte:** Jedes Level ist ein quadratisches Missionsgebiet, Pfosten markieren den Rand. Wer hinausfliegt, sieht „OUTSIDE THE MISSION AREA“, Lea funkt, und Triton dreht von selbst um.
- **Freies Fliegen:** lenken, steigen und sinken, Tempo regeln. Die Tragflächen und Leitwerke bewegen sich mit dem Stick.
- Vor jedem Level erklärt ein kurzes Briefing Ziel, Besonderheiten und neue Gegner (Steuerung nur im ersten Level). Radar und Randpfeile zeigen das nächste Ziel.
- Jedes Level hat eine Liste von Scan-Aufgaben (Quellen, Knollenfelder, Wracks). Sind **alle Scans** erledigt, kommt der Boss (Level 3, 4 und 6), danach ist das Level geschafft.
- Illegale Tiefseebergbau-Roboter fliegen und laufen über die ganze Karte, entdecken Triton und jagen es. Schaden nehmen sie **nur durch Schüsse**, nicht durch Bojen:
  - **Bohrdrohne:** verfolgt Triton, stoppt, zielt (rotes Auge) und sprintet los → ausweichen, abschießen
  - **Minen-Boje:** treibt umher, schärft sich in der Nähe und verfolgt Triton → von weitem abschießen; die Explosion trifft auch andere Roboter
  - **Crawler:** kriecht umher und bohrt dann deine Scans wieder weg („DRILLED!“) → abschießen
  - **Wachläufer** (Wreck Canyon und Hadal Vents): läuft umher und schießt Blasen-Salven → abschießen, Blasen kann man wegschießen
  - Hollowmark schickt mit der Zeit Verstärkung vom Kartenrand.
- Korallen und Mantas schützen: Bojen darauf kosten Punkte.
- Rumpf 3 Treffer, Batterie = Zeit. Kisten (Bojen), Batteriezellen und Reparatur-Platten einsammeln.
- 1–3 Sterne pro Level, Bestwert wird gespeichert.
- **Scannen:** Ein weißer Kreis zeigt, wo die Bojen landen. Jeder gelbe Ring füllt sich beim Bemalen mit einer %-Anzeige; bei 100 % ist das Ziel gescannt.
- **Coins & Werkstatt:** Scans, abgeschossene Roboter und Sterne bringen Coins (bleiben gespeichert, auch nach einem gescheiterten Level). In der Werkstatt (Titel, Ergebnis- oder Fehlschlag-Bildschirm, Taste W) gibt es 6 Upgrades: Sonar-Reichweite, Bojen-Lager, Batterie, Rumpf, Sonar-Kanone, Triebwerke (höheres Höchsttempo). Kosten und Stärke stehen in `config.js` unter `upgrades`.
- **Bosse:**
  - **Drill Queen** (Coral Garden): kreist um Triton. Vorne öffnet sich eine Klappe und sie feuert drei Torpedos (rote Ringe, „TORPEDOES INCOMING!“): ausweichen oder abschießen. Bei einer roten Linie rammt sie → zur Seite. Mit Torpedos geht sie schnell down.
  - **The Harvester** (Nodule Plain): gepanzert; in die Luke schießen, wenn sie aufgeht.
  - **Deep Rig** (Hadal Vents): erst beide Geschütz-Pods abschießen, dann den Kern.
- **Immer schwerer:** Mit der Zeit im Level und mit jedem Level werden die Roboter schneller; ab einer Stufe brauchen Drohnen 2 Treffer. Nach Level 6 startet „Survey 2“, wieder härter. Werte in `config.js` (`threatPerMinute`, `threatPerSurvey`, `bosses`, `levels`).
- **Power-ups:** Abgeschossene Roboter lassen manchmal ein leuchtendes Power-up fallen (die Geschütz-Pods des Deep Rig immer). Durchfliegen zum Einsammeln; oben rechts läuft die Zeit ab:
  - **Triple shot** (orange, „3“): drei Schüsse im Fächer
  - **Bubble shield** (blau, „S“): fängt den nächsten Treffer ab
  - **Mega sonar** (lila, „M“): Bojen scannen einen größeren Kreis
- **Kette:** Schnelle Treffer hintereinander geben ×2 bis ×4 Punkte (gelber Balken = Restzeit); Roboter-Coins werden mit der Kette multipliziert.
- **Challenges:** Jedes Level hat 3 freiwillige Aufgaben mit Bonus-Coins (z. B. „Stop 6 robots“, „Lose no hull“, „Finish within 4 minutes“). Sie stehen im Briefing, in der Pause und im Ergebnis; jede zahlt einmal pro Survey. Werte in `config.js` unter `challenges`.
- **Story:** Lea vom Begleitschiff funkt Triton an. In sechs Tagen stimmt der Rat darüber ab, ob der Meeresboden geschützt wird, und die (erfundene) Firma Hollowmark Mining will ihn vorher abbauen. Vor jedem Level, nach dem letzten Boss („Vote Day“) und vor jedem neuen Survey kommt ein Funk-Log (antippen = weiter, „Skip story“ überspringt). Im Spiel gibt es kurze Funksprüche. Alle Texte stehen in `config.js` unter `story` und `radio`.
- **Field Guide (Key Feature):** Manchmal schwimmt oder krabbelt ein echtes Tiefseetier über die Karte (Nautilus, Riesenassel, Anglerfisch, Vampirtintenfisch, Dumbo-Oktopus, Yeti-Krabbe; je nach Level). Ecken-Rahmen zeigen es an. Richte Tritons Nase darauf, bis „PHOTO 100 %“ erreicht ist: Blitz, „NEW SPECIES!“, +30 Coins. Im Field Guide (Titel, Ergebnis-Bildschirm, Taste G) stehen alle Tiere mit echten Fakten; unbekannte sind dunkle Silhouetten. Die Zahl der Arten ist im Story-Finale der Beweis.
- Testhilfe: `?coins=500` in der Adresse gibt Coins zum Ausprobieren.

## Anpassen

- **Alle Spielwerte** (Tempo, Schwierigkeit, Punkte, Level und Gegner pro Level …) stehen in `prototypes/triton-deep-survey/config.js`.
- **3D-Modelle**: `tools/blender/build_assets.py` in Blender neu erzeugen (`blender --background --python tools/blender/build_assets.py -- assets/models`), dann `assets/models/*.glb` nach `prototypes/triton-deep-survey/assets/models/` kopieren.
- **Mit Claude Code weiterbauen**: im Repo-Ordner `claude` starten und einfach sagen, was sich ändern soll (eine Sache pro Runde). Ideen in `docs/nautum/PROMPTS.md`.
- Testhilfen: `?level=2` … `?level=6` in der Adresse startet direkt in Level 2–6, `?scene=figures` zeigt alle Figuren.

## Was drin ist

| Pfad | Inhalt |
|---|---|
| `prototypes/triton-deep-survey/` | Das Spiel (index.html, config.js, Modelle, three.js) |
| `prototypes/triton-deep-survey/evidence/` | Screenshots und Prüfnotizen vom Bau |
| `design/game-brief.md` | Spielkonzept (Brief) |
| `assets/models/*.glb` | Low-Poly-Modelle aus Blender (Triton, 4 Roboter, Manta, Wrack, Ziele, Pickups) |
| `tools/blender/build_assets.py` | Blender-Skript, das alle Modelle erzeugt |
| `references/` | Glider-Renderings, nautum-Logo |
