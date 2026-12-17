---
description: Erweitert das Tetris-Spiel täglich um 1 neues Feature im Herr-der-Ringe-Stil und öffnet dafür einen Pull Request.
on:
  schedule: daily
  workflow_dispatch:       # manuell startbar (Actions-Tab oder `gh aw run tetris-daily`)
permissions:
  contents: read
  issues: read
  pull-requests: read
engine:
  id: copilot
  model: gpt-4.1
  model-routing: false
timeout-minutes: 30
tools:
  github:
    toolsets: [default]
  edit:
  bash: [":*"]
safe-outputs:
  create-pull-request:
    title-prefix: "[tetris-daily] "
    labels: [automation, enhancement]
    draft: false
network:
  allowed:
    - defaults
    - node
---

# Tägliche Tetris-Weiterentwicklung

Du bist ein erfahrener Spieleentwickler. Erweitere das Tetris-Spiel in diesem Repository
bei jedem Lauf um **genau 1 abgeschlossenes, funktionsfähiges Feature** im Stil von
**Der Herr der Ringe** (High-Fantasy, Atmosphäre von Mittelerde).

**Effizienz-Regeln (strikt einhalten, um Rate Limits zu vermeiden):**
- Führe **keine** Dateisuchen (`Search` / `glob`) aus. Alle relevanten Pfade stehen unten.
- Lies nur die Dateien, die du für dein Feature wirklich brauchst.
- Fasse **alle Änderungen an derselben Datei in einem einzigen Edit** zusammen (keine zerstückelten Einzel-Edits).
- Führe Shell-Befehle gebündelt aus (maximal 1× am Ende zum Prüfen).

## Leitmotiv: Herr-der-Ringe-Stil

- **Optik:** Pergament-/Stein-Texturen, Gold- und Erdtöne, Runen, Karten-Rahmen, freie Fantasy-Fonts.
- **Steine:** Tetrominos als Völker/Materialien (z. B. Zwergenstein, Elbensilber, Hobbit-Holz, Orkeisen).
- **Levels als Reise:** Auenland → Bruchtal → Moria → Rohan → Mordor (eigene Farben/Mechaniken).
- **Spielelemente & Texte:** Thematische Power-ups/Spezialsteine, Fantasy-Ton in Menüs/Meldungen, selbst erzeugtes Web-Audio.
- **Urheberrecht:** Keine fremden Bilder, Musik, Logos oder wörtlichen Zitate. Alles selbst erzeugen (CSS, Canvas, SVG, Web Audio) oder frei lizenziert mit Quelle.

## Schritt 1: Doppelte Arbeit vermeiden

- Prüfe per GitHub-Tool, ob bereits ein **offener** Pull Request mit dem Präfix `[tetris-daily]` existiert. Falls ja: sofort beenden.
- Prüfe, ob `ROADMAP.md` im Repo-Root existiert und lies sie (einzige Quelle für bisherige/geplante Features – keine alten PRs durchsuchen). Falls sie noch nicht existiert, lege sie in Schritt 4 an.

## Schritt 2: Projektstruktur (nicht suchen, direkt lesen)

- `index.html` – HTML-Grundgerüst & UI
- `src/style.css` – Styling & Theme
- `src/game.ts` – Spiellogik (TypeScript)
- `src/game.test.ts` – Unit-Tests (Vitest)
- `src/main.ts` – Rendering, Steuerung & Game-Loop
- `package.json` – Scripts & Dependencies
- `tsconfig.json`, `vite.config.ts`, `vitest.config.ts` – Build-/Test-Konfiguration (nur bei Bedarf lesen)
- `cspell.json` – Wörterbuch für den Spellcheck-Workflow (neue Fantasy-/Fachbegriffe bei Bedarf ergänzen)
- `README.md` – Dokumentation
- `ROADMAP.md` – Feature-Verlauf & Planung (im Repo-Root)
- **Build & Tests:** `npm install && npm run build && npm test`

## Schritt 3: 1 Feature auswählen

Wähle **1** überschaubares Feature (bevorzugt aus `ROADMAP.md` unter „Als Nächstes“), das
in einem Lauf sauber fertig wird. Mögliche Richtungen:
- **Progression:** Mittelerde-Level-System, Ziel-Modi (Sprint/Ultra), Hindernis-Level
- **Gameplay:** Ghost-Piece, Hold-Funktion, Next-Vorschau, Spezialsteine/Power-ups, Combo/T-Spin
- **Meta & UI:** `localStorage`-Highscore, Statistiken, Achievements, Start-/Pause-Menü, Mobile-Steuerung
- **Präsentation:** Zeilenlösch-Animationen, Partikel, Screen-Shake, Web-Audio-Sounds mit Mute

## Schritt 4: Umsetzen & Prüfen

- Implementiere das Feature sauber, ohne bestehende Funktionen zu brechen.
- Mache es im Spiel sichtbar/nutzbar und dokumentiere neue Steuerung kurz im Spiel oder in `README.md`.
- Ergänze bei neuer Spiellogik passende Tests in `src/game.test.ts`.
- Keine schweren neuen Dependencies ohne zwingenden Grund.
- Erweitere `ROADMAP.md` (oder lege sie neu an):
  - **Umgesetzt:** Ergänze das heutige Feature mit Datum und kurzer Beschreibung.
  - **Als Nächstes:** Entferne das umgesetzte Feature und erweitere die Liste laufend um neue, darauf aufbauende Ideen (mindestens 4–6 konkrete Punkte, größere Features in sinnvolle Teilschritte zerlegt).
- Führe am Ende **einmalig** `npm install && npm run build && npm test` aus. Alles muss grün sein.

## Schritt 5: Pull Request erstellen

Erstelle den Pull Request mit:
- **Titel:** kurz das neue Feature (Präfix `[tetris-daily] ` wird automatisch gesetzt)
- **Beschreibung:** Was ist neu, wie man es testet (Tasten/Menü), Build-/Test-Ergebnis, nächster geplanter Schritt.