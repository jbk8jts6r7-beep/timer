# Lift-/Header-Anzeige Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Balken in der Race-Ansicht zeigt Lift/Header seit der letzten Wende.
**Architecture:** Kleiner Zustandsautomat in `index.html`, gefüttert nach jeder GPS-Meldung mit dem gefilterten Kurs und der Fahrt; Anzeige in `renderRace`.
**Tech Stack:** Vanilla JS, Tests in `tests/test.html` (Headless Chrome).
**Spec:** `docs/superpowers/specs/2026-12-04-lift-header-design.md`

## Global Constraints
- Konstanten: TURN_MIN=70, TURN_MAX=110 (°), TURN_MAX_S=12, SPEED_DROP=0.30, TACK_MIN_KN=2,
  STEADY_S=3, STEADY_SPREAD=40 (°), SETTLE_S=10, MEASURE_S=5, SHIFT_MIN=5, SHIFT_MAX=25 (°)
- Vor jedem Push `#version` auf die aktuelle Zeit setzen (TT.MM. HH:MM).
- Keine Zahl und kein Text am Balken.

## Review Focus
- Kurse um 360° (350 → 080) müssen richtig rechnen.
- GPS-Lücke (> 5 s) darf keine Wende aus Alt- und Neudaten zusammensetzen: Verlauf leeren.
- Zweite Wende während Warten/Messen: alte Messung verwerfen.
- Kurs bei sehr kleiner Fahrt nach der Wende darf die Referenz nicht verfälschen (Samples unter 1 kn ignorieren).
- Reset mitten in der Messung: keine Referenz taucht später auf.

---

### Task 1: Wendenerkennung und Referenz
**Files:** Modify `index.html`; Test `tests/test.html` (neuer Abschnitt "Wende und Referenz")
**Produces:**
- `const tack = { samples: [], pending: null, ref: null, side: null }` (`side`: 'port'|'stbd')
- `tackReset()`, `tackAddSample(tMs, courseDeg, kn)`, `angleDiff(a, b)` → (-180, 180]
- `liftDegrees(courseDeg)` → number|null: `angleDiff(course, ref)`, bei 'port' negiert; positiv = Lift

Regel: Wende, wenn die letzten STEADY_S ruhig sind, ein ebenso ruhiges Fenster höchstens
TURN_MAX_S davor um TURN_MIN..TURN_MAX abweicht, davor kn > TACK_MIN_KN und dazwischen
min(kn) <= (1 - SPEED_DROP) * kn davor. Drehung rechtsherum → side 'port', sonst 'stbd'.
Referenz = Kreismittel von SETTLE_S bis SETTLE_S + MEASURE_S nach der Erkennung.
`kfAddFix`-Aufrufer (watchPosition) ruft `tackAddSample` mit `estimateAt(pos.timestamp)`;
`resetTimer` ruft `tackReset`.

- [ ] Tests schreiben. Helfer `leg(course, kn, sekunden)` ruft `tackAddSample` im 1-s-Takt. Fälle:
  - `leg(315,5,20); leg(0,3,4); leg(45,3,4); leg(45,5,20)` → rechtsherum, side 'port', ref 45 ±1
  - spiegelbildlich 045 → 315 → side 'stbd', ref 315 ±1
  - 350 → 080 über Nord → erkannt, ref 80
  - gleiche Drehung ohne Fahrtverlust (5 kn durchgehend) → ref null
  - langsame Drehung über 40 s mit Fahrtverlust → ref null
  - Drehung 40° und 150° → ref null
  - vor Ablauf von 15 s nach Erkennung → ref null
  - zweite Wende während des Wartens → nur die neue Referenz
  - Lücke von 20 s zwischen den Kursen → ref null
  - `tackReset()` während des Wartens → ref bleibt null
  - port, ref 45: `liftDegrees(35) === 10`; stbd, ref 315: `liftDegrees(325) === 10`
  - ein Durchlauf über `fix()` (simuliertes GPS) mit Wende → ref gesetzt
- [ ] Tests ausführen: neue Fälle schlagen fehl
- [ ] Implementieren
- [ ] Tests ausführen: alle grün
- [ ] Commit "Wendenerkennung mit Kursreferenz"

### Task 2: Balkenanzeige
**Files:** Modify `index.html` (CSS, `#block-timer`, `renderView`, `renderRace`); Test `tests/test.html`
**Consumes:** `liftDegrees`, Konstanten aus Task 1
**Produces:** `<div id="shift-bar" hidden><i id="shift-fill"></i></div>`, linker Rand des Kursfelds,
Mittellinie, `z-index` unter den Knöpfen, `pointer-events: none`.
Klassen am `#shift-fill`: `lift` (grün, nach oben) / `header` (rot, nach unten);
Höhe = min(|n|, 25) / 25 der halben Balkenhöhe. `aria-label` "Lift n Grad" / "Header n Grad".

- [ ] Tests: +10° → `lift`, Höhe 40 % der Hälfte, wächst über der Mitte; -10° → `header`, unter der Mitte;
  4° → sichtbar ohne Füllung; 26° → ausgeblendet; ohne Referenz, GPS veraltet, kn < 2,
  Start-Ansicht, Zeit-Einblendung → ausgeblendet; bei 320×568 und 844×390 verdeckt der Balken
  weder Ziffern noch Beschriftung, Knöpfe bleiben antippbar
- [ ] Tests ausführen: schlagen fehl
- [ ] Implementieren
- [ ] Tests ausführen: alle grün; Screenshot Tag und Nacht ansehen
- [ ] `#version` setzen, Commit "Lift-/Header-Balken", nach Freigabe pushen
