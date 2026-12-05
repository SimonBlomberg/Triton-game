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
| Lenken | Finger ziehen | ← → oder A D |
| Bojen abwerfen | Finger halten | Leertaste halten |
| Sonar-Kanone | feuert automatisch | feuert automatisch |
| Pause | Knopf oben rechts | P |
| Ton an/aus | – | M |

## Das Spiel

- 3 Tauchgänge: Shelf Edge (200 m), Nodule Plain (1.000 m), Hadal Vents (3.000 m).
- Vor jedem Tauchgang erklärt ein Briefing-Bildschirm Ziel, Steuerung, Gegner und wann der Tauchgang endet. Im Spiel zeigt ein Pfeil das nächste Ziel, ein Balken den Fortschritt; die Pause zeigt Ziel und Steuerung.
- Jeder Tauchgang hat eine Liste von Scan-Aufgaben (Quellen, Knollenfelder, Wracks). Fertig ist er, wenn **alle Scans** erledigt sind.
- Triton fliegt Vermessungsbahnen; am Ende der Bahn wendet es, die kartierte Fläche bleibt.
- Zwischendurch kommen illegale Tiefseebergbau-Roboter:
  - **Bohrdrohne** schlängelt sich heran und rammt → abschießen
  - **Minen-Boje** schwebt in der Bahn → abschießen (2 Treffer)
  - **Crawler** setzt sich auf ein Ziel und blockiert den Scan → Bojen drauf werfen
  - **Wachturm** (ab 1.000 m) schießt Blasen hoch → Bojen drauf werfen, Blasen abschießen
- Korallen und Mantas schützen: Bojen darauf kosten Punkte.
- Rumpf 3 Treffer, Batterie = Zeit. Kisten (Bojen), Batteriezellen, Reparatur-Platten einsammeln.
- 1–3 Sterne pro Tauchgang, Bestwert wird gespeichert.
- **Scannen:** Ein weißer Kreis zeigt, wo die Bojen landen. Jeder gelbe Ring füllt sich beim Bemalen mit einer %-Anzeige; bei 100 % ist das Ziel gescannt.
- **Coins & Werkstatt:** Scans, abgeschossene Roboter und Sterne bringen Coins (bleiben gespeichert, auch nach einem gescheiterten Tauchgang). In der Werkstatt (Titel, Ergebnis- oder Fehlschlag-Bildschirm, Taste W) gibt es 6 Upgrades: Sonar-Reichweite, Bojen-Lager, Batterie, Rumpf, Sonar-Kanone, Triebwerke. Kosten und Stärke stehen in `config.js` unter `upgrades`.
- Testhilfe: `?coins=500` in der Adresse gibt Coins zum Ausprobieren.

## Anpassen

- **Alle Spielwerte** (Tempo, Schwierigkeit, Punkte, Anzahl Gegner pro Tauchgang …) stehen in `prototypes/triton-deep-survey/config.js`.
- **3D-Modelle**: `tools/blender/build_assets.py` in Blender neu erzeugen (`blender --background --python tools/blender/build_assets.py -- assets/models`), dann `assets/models/*.glb` nach `prototypes/triton-deep-survey/assets/models/` kopieren.
- **Mit Claude Code weiterbauen**: im Repo-Ordner `claude` starten und einfach sagen, was sich ändern soll (eine Sache pro Runde). Ideen in `docs/nautum/PROMPTS.md`.
- Testhilfen: `?dive=2` / `?dive=3` in der Adresse startet direkt in Tauchgang 2/3, `?scene=figures` zeigt alle Figuren.

## Was drin ist

| Pfad | Inhalt |
|---|---|
| `prototypes/triton-deep-survey/` | Das Spiel (index.html, config.js, Modelle, three.js) |
| `prototypes/triton-deep-survey/evidence/` | Screenshots und Prüfnotizen vom Bau |
| `design/game-brief.md` | Spielkonzept (Brief) |
| `assets/models/*.glb` | Low-Poly-Modelle aus Blender (Triton, 4 Roboter, Manta, Wrack, Ziele, Pickups) |
| `tools/blender/build_assets.py` | Blender-Skript, das alle Modelle erzeugt |
| `references/` | Glider-Renderings, nautum-Logo |
