# Triton – Deep Survey: hier starten

Dieser Ordner enthält alles, damit Claude Code das Spiel ohne Rückfragen bauen kann.

## Was schon da ist

| Pfad | Inhalt |
|---|---|
| `design/game-brief.md` | Fertiger, freigegebener Brief (Spielkonzept, Look, Steuerung, Features) |
| `assets/models/*.glb` | Low-Poly-Modelle: Triton, Quelle, Knolle, Koralle, Fels (aus Blender exportiert) |
| `references/` | Glider-Renderings, nautum-Logo, `notes.md` (was woraus genommen wird) |
| `tools/blender/build_assets.py` | Blender-Skript, das die Modelle erzeugt (nur nötig, um sie zu ändern) |
| `docs/nautum/` | Plan, Prompts für später, Vorschaubilder des Modells |

## So geht's

1. Claude Code **in diesem Ordner** starten, nicht in einem Unterordner, sonst greifen Hooks und Regeln nicht:
   ```bash
   cd ~/Claude-Code-Game-Studios && claude
   ```
2. Diesen Prompt einfügen:

```
/prototype Baue "Triton – Deep Survey" genau nach design/game-brief.md.
Der Brief ist bereits freigegeben: keine Fragenrunde, das gilt als "Build it".
Ordner: prototypes/triton-deep-survey/.
Lies references/notes.md und übernimm die mit "use" markierten Dateien:
die .glb-Modelle aus assets/models/ (Triton als Spielerfahrzeug, vent, nodule,
coral, rock) und das Logo als Favicon. Damit das Spiel per Doppelklick
(file://) läuft, die Modelle als Base64 in eine JS-Datei im Spielordner
einbetten und mit GLTFLoader.parse laden, nicht per fetch.
Hochformat, Touch: ziehen = lenken, halten = Bojen abwerfen; Desktop: Pfeile/A-D + Leertaste.
Danach selbst spielen, Screenshots prüfen und mir die Übergabe zeigen.
```

3. Wenn das Spiel fertig ist, `prototypes/triton-deep-survey/index.html` doppelklicken und spielen. Änderungswünsche einfach als Satz schreiben, eine Sache pro Runde.

## Hinweise

- Blender ist für den Bau nicht nötig, die Modelle liegen fertig vor.
- Für Claude Code im Web bzw. in der Cloud muss der Ordner in einem **eigenen** GitHub-Repo liegen (`origin` zeigt derzeit auf das Original-Template).
- Weitere Schritte (mehr Tauchplätze, Sound, Handy-App als PWA): `docs/nautum/PROMPTS.md` ab Schritt 3.
