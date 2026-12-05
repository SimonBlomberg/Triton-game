# Prompts für Claude Code (der Reihe nach)

Claude Code immer im Projektordner starten (`cd ~/Claude-Code-Game-Studios && claude`, Branch `nautum-triton-game`), sonst greifen die Hooks und Regeln des Templates nicht. Nach jedem Schritt selbst spielen und erst dann weitermachen.

---

## 0. Orientierung (optional)

```
/start
```
Antwort sinngemäß: „Ich habe ein fertiges Konzept in design/game-brief.md und Low-Poly-Modelle in assets/models/. Ich will direkt einen Browser-Prototyp.“

## 1. Modell an das echte Triton anpassen (Blender-Skill)

Blender öffnen, MCP-Add-on verbinden, dann:

```
Lies tools/blender/build_assets.py und die Bilder in references/.
Passe PARAMS und COLORS so an, dass das Low-Poly-Triton den Fotos ähnelt
(Proportionen, Position des LiDAR-Sensors, Farben aus dem nautum-Logo).
Bleib bei Flat Shading und unter ~1.000 Dreiecken. Zeig mir einen Viewport-Screenshot,
dann exportiere neu nach assets/models/.
```

## 2. Prototyp bauen

```
/prototype Triton – Deep Survey. Nutze design/game-brief.md als Brief (nicht neu erfinden).
three.js, Hochformat, Touch-Steuerung: ziehen = lenken, halten = Sensor-Bojen abwerfen.
Lade assets/models/triton.glb sowie rock/vent/coral/nodule.glb.
Ein Level, 60 Sekunden, Punkte für kartierte Ziele, Abzug für getroffene Korallen.
```
Wenn der Brief angezeigt wird: „Build it“.

## 3. Feinschliff, ein Feature pro Sitzung

Jeweils als einzelner Prompt:

- `Füge Tiefen-Atmosphäre hinzu: Farbverlauf + Nebel abhängig von der Tiefe, Partikel als Meeresschnee.`
- `Baue den Mapping-Effekt: Boje sinkt, Ring breitet sich aus, kartierte Fläche färbt den Boden türkis.`
- `End-Screen mit % kartiert, Habitat-Abzug und 1–3 Sternen, Button „Nächster Tauchplatz“.`
- `Drei Tauchplätze (200 m, 1.000 m, 3.000 m) aus einem Seed generieren, Strömung ab 1.000 m.`
- `Pickups: Batteriezellen und Bojen-Kisten.`
- `Sound: Sonar-Ping beim Aufprall, leises Ambient-Summen (WebAudio, keine externen Dateien).`

## 4. Zum echten Projekt ausbauen

```
/setup-engine web
```
Starter: three.js. Danach:
```
Überführe prototypes/triton in src/ mit Vite + TypeScript, mit Tests für Punkte-
und Level-Logik. Füge ein PWA-Manifest hinzu, damit man es aufs Handy legen kann.
```

## 5. Prüfen und veröffentlichen

```
/smoke-check
/perf-profile   (Ziel: 60 fps auf einem Mittelklasse-Handy)
/release-checklist
```
Dann Build als statische Seite hosten (z. B. GitHub Pages oder Unterseite von nautum.de).

---

**Tipp:** `/next-step` sagt jederzeit, was als Nächstes sinnvoll ist. Die Rigor-Stufe bleibt auf `minimal` (Standard); erst wenn das Spiel groß wird, auf `standard` wechseln.
