# Lift-/Header-Anzeige

## Zweck
Beim Kreuzen dezent sehen, ob der Wind seit der letzten Wende gedreht hat.

## Ziele / Nicht-Ziele
- Ziel: ohne Bedienung, auf einen Blick, in der Race-Ansicht.
- Nicht: Windrichtung messen, Referenzen je Bug merken, vor Fehlern bei Strom/Abdrift schützen.

## Ansätze
- A Referenz von Hand je Bug: sicher, aber Bedienung im Rennen.
- B Gleitender Durchschnitt: ohne Bedienung, schluckt anhaltende Dreher.
- C Windrichtung vor dem Start: veraltet bei Winddrehung.
- **Gewählt (Idee des Nutzers): Referenz nach jeder Wende automatisch messen.**

## Verhalten
1. Wende erkannt, wenn beides zutrifft: plötzliche, schnelle Drehung um 70–110°
   (innerhalb von höchstens 12 s; ruhig = 3 s mit höchstens 40° Schwankung) UND die Fahrt sinkt dabei um mindestens 30 %
   gegenüber der Fahrt davor (davor über 2 kn).
2. 10 s warten, dann 5 s Kurs mitteln (Kreismittel). Das ist die Referenz.
3. Jede neue Wende verwirft die alte Referenz.
4. Bug aus der Drehrichtung: rechtsherum = jetzt Backbord, linksherum = jetzt Steuerbord.
   Lift: Steuerbord Kurs größer, Backbord Kurs kleiner. Sonst Header.
5. Anzeige: senkrechter Balken am Rand des Kursfelds mit Mittellinie. Lift wächst
   nach oben (grün), Header nach unten (rot), voller Ausschlag bei 25°. Keine Zahl.
6. Nur Mittellinie bei Abweichung unter 5°. Balken ganz ausgeblendet bei über 25°,
   ohne Referenz, bei veraltetem GPS oder Fahrt unter 2 kn.
7. Erkennung läuft auch vor dem Start. Reset des Timers löscht die Referenz.

## Bekannte Grenzen (akzeptiert)
- Erkennung über Kurs und Fahrt ist nicht perfekt; Wenden mit weniger als 30 %
  Fahrtverlust werden nicht erkannt.
- Eine Halse mit 70–110° und 30 % Fahrtverlust gilt als Wende; Halsen sind laut Nutzer in Ordnung.
  Auf dem Vorwind wäre Lift/Header dann nicht aussagekräftig.
- Vor der ersten Wende keine Anzeige.

## Dem Bau überlassen
Schwellen für "ruhiger Kurs"; alle Zeiten und Winkel als Konstanten, damit
sie nach Tests auf dem Wasser leicht zu ändern sind. Tests mit simuliertem GPS.

## Ergänzungen nach der Prüfung (vom Nutzer freigegeben)
- Kurs vor der Wende: höchstens 15° Schwankung; nach der Wende weiter 40°.
- Fahrt für die 30-%-Regel über 3 Meldungen gemittelt.
- Balkenkurs über 5 s gemittelt.
- Mit gesetzter Linie (Idee des Nutzers): Kurs vor und nach der Wende muss weniger
  als 90° von "oben" (senkrecht zur Linie) abweichen; der Bug folgt aus der Seite.
- Kurs gedrückt halten löscht die Referenz (vor allem ohne Linie).

## Änderung 2026-12-05 (Nutzerwunsch)
Ersetzt den senkrechten Balken: waagerecht im Trennstreifen, wächst von der Mitte
in die Richtung der Kursdrehung (nach links gedreht = Balken links); Farbe grün =
Lift, rot = Header; Länge wächst mit der Größe. Schwellen unverändert (5° / 25°).

## Vorwind (2026-12-05, vom Nutzer freigegeben)
- Nur mit Startlinie. Halse: Drehung 30–110° in höchstens 12 s, beide Kurse vor dem
  Wind, von einer Seite von "unten" auf die andere; kein Fahrtverlust nötig.
- Referenz wie auf der Kreuz. Grün = gut für den Segler (vor dem Wind: Header).
- Tonne gerundet (mehr als 10° hinter quer zum Wind): Referenz löschen.

- Nutzerwunsch 2026-12-05: Über 25° bleibt der Balken voll stehen, auch über 40°
  (ersetzt das Ausblenden).
- Korrektur: Voller Ausschlag erst bei 40° (nicht 25°).

## Dauerhafte Anzeige und Umschalter (2026-12-05, vom Nutzer freigegeben)
- Race-Ansicht: Streifen mit Mittelmarke immer da. Eingeschaltet geht der Balken
  nie von selbst aus; nicht aktuell (Messung, wenig Fahrt, GPS) = blass.
- Knöpfe "Kreuz"/"Vorwind": zeigen den Modus; Tippen setzt den aktuellen Kurs als Referenz.
- Ohne Linie ist der Bug unbekannt: grauer Balken, bis eine Wende erkannt ist.
- Tonne: neu messen statt löschen. Aus nur durch Reset oder langes Drücken.

- 2026-12-05: Unter 2 kn keine Manöver- oder Tonnenerkennung. Angezeigter Kurs und
  Fahrt zählen weich nach (Zeitkonstante 1 s).
- Nutzerwunsch 2026-12-05: Balkenende bei 25° (bleibt darüber voll); kleine Skala je 5°.
