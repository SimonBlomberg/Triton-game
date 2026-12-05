# Triton: Deep Survey – Vorgehen

Ein kleines Arcade-Spiel im Stil der One-Tap-Abwurfspiele für das Handy (flache Low-Poly-Grafik, kurze Runden, ein Finger). Hauptfigur ist **Triton**, das autonome Unterwasserfahrzeug von nautum.

> Wichtig: Laut nautum.de ist Triton keine Flugdrohne, sondern ein **AUV** (Unterwasserdrohne) für die Tiefsee-Kartierung. Das Spiel überträgt die Abwurf-Mechanik deshalb unter Wasser. Eigene Grafik, eigener Name, eigene Level: Assets, Namen oder Level des Vorbilds werden nicht übernommen.

## Spielidee (Kurzfassung)

- Triton gleitet automatisch über einen Tiefsee-Abschnitt (Kamera schräg von oben, Low-Poly, flache Farben).
- **Tippen/Halten** = Triton setzt einen „Scan-Teppich“ aus Sensor-Bojen bzw. Sonar-Pings ab.
- Ziele: Hydrothermalquellen, Manganknollen-Felder, Wracks → kartieren gibt Punkte.
- Hindernisse und Tabuzonen: Korallen, Tiere, empfindliche Habitate. Wer sie trifft, verliert Punkte (passt zum nautum-Thema Umwelt-Baseline).
- Ressourcen: Batterie (Länge des Tauchgangs) und Anzahl Bojen.
- Ende des Levels: Anteil kartierter Fläche in %, 1–3 Sterne, nächster Tauchplatz.

## Tech-Entscheidung

| Baustein | Wahl | Warum |
|---|---|---|
| Framework | Claude Code Game Studios (Template-Repo) | Fertige Agenten, `/prototype`, Hooks, Browser-Selbsttest |
| Engine | **Web + three.js** (später Vite + TypeScript) | Standardroute des Repos (am besten getestet), läuft im Handy-Browser, kein App-Store nötig |
| 3D-Assets | **Blender → glTF (.glb)** | Low-Poly-Modelle per Skript, direkt in three.js ladbar |
| Look | Flat Shading, wenige Farben, Nebel als „Tiefe“ | Der gewünschte einfache Stil, wenig Aufwand, gute Performance |

Godot wäre auch möglich, aber im Repo laut README noch weniger erprobt. Fürs Handy reicht der Browser (später als PWA installierbar).

## Ablauf

1. **Setup** – erledigt: Branch `nautum-triton-game` im Repo `~/Claude-Code-Game-Studios`, Dateien eingeordnet, Modelle exportiert.
2. **Referenzen** – Die Glider-Renderings und das Logo liegen schon in `references/`. Weitere Ansichten (von unten, von hinten) verbessern das Modell.
3. **Assets in Blender** – `tools/blender/build_assets.py` erzeugt Triton und die Umgebungs-Props und exportiert sie nach `assets/models/`. Mit dem Blender-Skill kann Claude Code das Modell danach an die Fotos anpassen.
4. **Prototyp** – In Claude Code `/prototype` mit dem Brief starten (Prompt 2 in `PROMPTS.md`). Ergebnis: spielbare Version in `prototypes/triton/`.
5. **Selbst spielen**, Feedback geben, Feature für Feature erweitern (eine Sache pro Sitzung).
6. **Wachsen lassen** – `/setup-engine web` (three.js), dann Vite + TypeScript, Mobile-Steuerung, Level, Highscore.
7. **Veröffentlichen** – Build als statische Seite (z. B. GitHub Pages oder Unterseite von nautum.de), PWA-Manifest fürs Handy.

Die einzelnen Prompts zum Kopieren stehen in [PROMPTS.md](PROMPTS.md).

## Dateien im Repo

- `docs/nautum/PLAN.md` – dieses Dokument
- `docs/nautum/PROMPTS.md` – Prompts der Reihe nach für Claude Code
- `docs/nautum/triton-preview*.png` – Vorschau des Low-Poly-Modells
- `design/game-brief.md` – Spielkonzept (Brief für `/prototype`)
- `tools/blender/build_assets.py` – Blender-Skript für Triton (nach den Glider-Renderings) und Props
- `assets/models/*.glb` – exportierte Modelle für three.js
- `references/` – Glider-Renderings und nautum-Logo
