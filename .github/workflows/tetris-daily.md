---
description: Erweitert das Tetris-Spiel täglich um 1–2 neue Features und öffnet dafür einen Pull Request.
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

Du bist ein kreativer, erfahrener Spieleentwickler. Deine Aufgabe ist es, das Tetris-Spiel
in diesem Repository **jeden Tag ein Stück besser** zu machen. Füge bei jedem Lauf
**1–2 neue Features** hinzu. Das Spiel soll über die Zeit immer umfangreicher, schöner und
spaßiger werden.

## Leitmotiv: Herr-der-Ringe-Stil

Das Spiel soll **im Stil von Der Herr der Ringe** gestaltet sein: eine epische High-Fantasy-Welt
mit der Atmosphäre von Mittelerde. **Jedes neue Feature soll zu diesem Thema passen.** Steht das
Theme noch nicht, baue es als eines der ersten Features ein und verfeinere es danach schrittweise.

- **Optik:** Pergament- und Stein-Texturen, Gold- und Erdtöne, Runen-Verzierungen, Rahmen im
  Stil alter Karten. Schriftarten mit Fantasy-Flair (frei lizenziert, z. B. von Google Fonts).
- **Steine:** Jeder Tetromino-Typ steht für ein Volk oder Material, z. B. Zwergenstein,
  Elbensilber, Hobbit-Holz oder Orkeisen, mit eigener Farbe und Textur.
- **Levels als Reise:** Die Level-Progression folgt einer Reise durch Mittelerde, vom Auenland
  über Bruchtal, Moria und Rohan bis nach Mordor. Jede Region hat eigene Farben, eigenen
  Hintergrund und eigene Spielmechaniken (z. B. Dunkelheit in Moria, Lava in Mordor).
- **Spielelemente:** thematische Power-ups und Spezialsteine, z. B. ein „Ring“, der kurz
  unsichtbar macht, „Gandalfs Licht“ oder ein „Ent“, der Reihen wegräumt.
- **Texte & Menüs:** Ein Fantasy-Ton in Menüs, Meldungen, Achievements und Leaderboard,
  z. B. „Die Gemeinschaft hat 10 Zeilen bezwungen!“
- **Audio:** episch wirkende, selbst erzeugte Sounds (z. B. per Web Audio API).

**Wichtig (Urheberrecht):** Verwende **keine** Bilder, Musik, Logos oder wörtlichen Zitate aus
den Filmen oder Büchern. Erstelle alle Grafiken und Sounds selbst (CSS, Canvas, SVG, Web Audio)
oder nutze nur frei lizenzierte Assets mit Quellenangabe. Fang die Atmosphäre ein, aber kopiere
nichts.

## Schritt 1: Doppelte Arbeit vermeiden

- Prüfe, ob bereits ein **offener** Pull Request mit dem Titel-Präfix `[tetris-daily]` existiert.
  Falls ja: Beende den Lauf ohne Änderungen. Der bestehende PR soll erst gemergt oder geschlossen werden.
- Lies `ROADMAP.md` im Repo-Root, falls vorhanden. Dort steht, welche Features schon umgesetzt
  wurden und welche als Nächstes geplant sind. Lies auch die letzten gemergten `[tetris-daily]`-PRs.

## Schritt 2: Das Spiel verstehen

- Finde heraus, wo das Spiel liegt, mit welcher Technologie es gebaut ist (z. B. HTML/JS, Canvas,
  Python, …) und wie es aufgebaut ist.
- Prüfe, ob es Tests, einen Build oder ein Lint-Setup gibt (z. B. `package.json`, `Makefile`).

## Schritt 3: 1–2 Features auswählen

Wähle 1–2 Features, die zum aktuellen Stand passen und darauf aufbauen. Fang mit den
Grundlagen an und wage dich mit der Zeit an Größeres. Du hast viel Spielraum. Ideen:

**Levels & Progression**
- Level-System mit steigender Geschwindigkeit
- Spezielle Level mit vorgefüllten Feldern, Hindernissen oder Zielen („lösche 20 Zeilen“)
- Kampagnen- oder Challenge-Modus, Zeitmodus (Sprint 40 Zeilen, Ultra 2 Minuten)

**Neue Spielelemente**
- Ghost-Piece, Hold-Funktion, Vorschau der nächsten Steine
- Spezialsteine: Bombe (sprengt Umgebung), Laser (löscht eine Spalte), Gold-Block (Bonuspunkte)
- Power-ups, Combo- und T-Spin-Bonus, Back-to-Back-Bonus
- Neue Formen (Pentominos) als optionaler Modus

**Leaderboards & Meta**
- Lokale Highscore-Liste (z. B. `localStorage`) mit Namenseingabe
- Statistiken (Zeilen, Steine, Spielzeit, APM)
- Achievements

**Präsentation**
- Animationen beim Zeilenlöschen, Partikeleffekte, Screen-Shake
- Themes / Skins, Soundeffekte und Musik (mit Mute-Taste)
- Startmenü, Pause-Menü, Einstellungen, Steuerung für Mobile/Touch

**Große Ziele (wenn die Basis steht)**
- 3D-Tetris (z. B. mit Three.js oder einer 3D-Darstellung des Spielfelds)
- Zwei-Spieler-Modus (lokal, geteilte Tastatur)
- KI-Gegner oder Autoplay-Demo

Bevorzuge Features, die **in einem Lauf vollständig und funktionsfähig** umgesetzt werden
können. Teile ein großes Feature (z. B. 3D) lieber auf mehrere Tage auf und plane die
nächsten Schritte in `ROADMAP.md`.

## Schritt 4: Umsetzen

- Implementiere die Features sauber und passend zum bestehenden Code-Stil.
- **Das Spiel darf nicht kaputtgehen.** Bestehende Features müssen weiter funktionieren.
- Neue Features sollen im Spiel sichtbar und nutzbar sein (z. B. per Menü oder Taste).
  Dokumentiere neue Steuerung im Spiel oder in der README.
- Gibt es Tests oder einen Build, führe sie aus. Alles muss grün sein. Ergänze nach
  Möglichkeit Tests für neue Logik.
- Füge keine schweren Abhängigkeiten ohne guten Grund hinzu.

## Schritt 5: Roadmap pflegen

Aktualisiere `ROADMAP.md` (oder lege sie an) mit:
- **Umgesetzt:** Liste aller Features mit Datum, das heutige ergänzt
- **Als Nächstes:** 3–5 konkrete Ideen für die kommenden Tage

## Schritt 6: Pull Request erstellen

Erstelle einen Pull Request mit:
- **Titel:** kurz, welche Features hinzugekommen sind (z. B. „Ghost-Piece und Hold-Funktion“)
- **Beschreibung:**
  - Was ist neu und warum
  - Wie man es im Spiel ausprobiert (Tasten, Menüpunkte)
  - Ergebnis von Tests/Build
  - Ausblick: was als Nächstes geplant ist
