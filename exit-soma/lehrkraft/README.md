# SOMA im Unterricht · enthält Lösungen

**Klasse 7 · Doppelstunde · 2–3 Personen pro Team.** Wiederholung am Ende der Einheit „Informationen und Daten“. Die Zeiten sind Planwerte. Die [ausführlichen Lösungswege](../KONZEPT.md) und die [Karten im Wortlaut](Karten.md) gehören zu dieser Anleitung.

## Vor der Stunde

- [SOMA-Spiel.zip](../SOMA-Spiel.zip) probeweise unter einem Schülerkonto vollständig entpacken und `index.html` öffnen. Alternativ nur [dist/](../dist/) im Schulnetz bereitstellen. Testet die Funkprobe, Tastatur, Speichern, Export und die Projektion. Den Probestand über Einstellungen zurücksetzen.
- Je Team Papier und Stift bereitlegen, am besten kariertes Papier für die Pixel. Ein einfacher Taschenrechner ist möglich. Terminal, ASCII, Hex und CSS brauchen keine eigenen Programme. Voraussetzungen sind Tabellenlesen, Alphabet, einfache Rechnungen, Dezimalzahlen und Spiegelung.
- Die [Druckreserve](Reserve.html) im Browser öffnen und A4 mit ausgeschalteten Kopf- und Fußzeilen wählen. Seiten 1–3 enthalten Einstieg, Glossar und freiwilliges Logbuch. Seiten 4–9 sind die Stationen 1–6. Seiten 10–15 enthalten je vier abtrennbare Hilfen. Blätter für spätere Stationen und Hilfezettel getrennt halten.
- Für den Webbetrieb genügen die Spieldateien. [SOMA-Material.zip](../SOMA-Material.zip), Lösungskarten und gesamte Reserve bei der Lehrkraft behalten. Nur fiktive Kürzel nutzen. Eigene Einträge bleiben im Profil und im optionalen Download.

## Einstieg zum Vorlesen

> Ein Felssturz hat unserem Tauchboot SOMA den Rückweg versperrt. Niemand sitzt darin, aber an Bord liegt die erste Aufnahme eines leuchtenden Riffs. Wir hören immer wieder die Zahl 76. Jona könnte das Boot steuern, wenn die Anzeigen wieder lesbar wären. Ihr habt das Ersatzpult. Findet die Boje, die den zweiten Ausgang markiert, und holt SOMA zurück.

Alternativ im Startbild den Prolog aufrufen und mit den Pfeiltasten lesen. Vermutungen zur 76 sammeln, vorerst offenlassen. Bei der Funkprobe `daten` aufrufen, mit Esc schließen, dann `solve AUS` und `solve AN` vergleichen. Zur Mission wechseln. Die Antwort kann direkt ins Feld oder mit `solve` gesendet werden. Beim Einstieg **Daten** und **Hinweise** zeigen.

| Minute | Ablauf und Beobachtung |
|---|---|
| 0–5 | Einstieg und Vermutungen. Was müsste neben der Zahl stehen? |
| 5–15 | Probe, Glossar, Teamrollen. Eine Person bedient, eine prüft, die dritte notiert freiwillig. Im Zweierteam verbindet die zweite Person Prüfen und Notieren. Nach jeder Station wechseln. |
| 15–19 | Station 1. Einen ersten Messwert begründen lassen. |
| 19–34 | Station 2 und 3 in beliebiger Reihenfolge. Beide zählen. |
| 34–44 | Station 4. Vor dem Farbwechsel die Treffer vorhersagen. |
| 44–55 | Station 5. Zwischen Raster und Zahlenfolge wechseln. |
| 55–70 | Finale. Die Lehrkraft achtet auf die verwendete Blickrichtung. |
| 70–75 | Puffer. Schnellere Teams erklären einen zweiten Weg. |
| 75–82 | Methodenvergleich im Plenum. |
| 82–87 | Individuelle Aufgabe ohne Pult. |
| 87–90 | Ergebnisse sichern, optional `export`. Dann `reset` und genau `RESET JA` am geteilten PC. |

## Ohne Internet und Terminal

Nur das jeweils freigegebene Paket aushändigen und entpacken. Mit einem Browser lokal `Einstieg.html`, dann je Station `Auftrag.html` öffnen. `Daten.txt` ist eine identische Textkopie, `Hilfen.html` enthält vier einzeln aufklappbare Karten. Ohne PC die angegebenen Seiten ausgeben und auf Wunsch jeweils einen Hilfezettel reichen. Alle früheren Blätter behalten. Ergebnisse auf Papier oder mündlich einreichen. Nach Prüfung den Übergang vorlesen. Die Webversion zeigt die vollständigen [Übergangstexte](Karten.md).

| Bedingung | Paket und Druckseiten | Prüfkriterium für die nächste Freigabe | Übergang nach Erfolg |
|---|---|---|---|
| Beginn | [01](etappen/01_SOMA.zip) · S. 1–4 | Kanal und Tiefe stimmen | „Jona hält die Tiefe. Selbst bei abgezogenem Tiefenmesser funkt da noch etwas. Kamera und Speicher sind erreichbar.“ |
| 1 gelöst | [02](etappen/02_SOMA.zip) · S. 5–6 | Je Station separat Wort bzw. freier Platz und größter Clip. Beide abwarten. | Nach 2 „Die Kamera schaut nach hinten, das Pult nach vorn.“ Nach 3 „Der Speicher ist voll. Auf der Karte liegt ein zweiter Tunnel hinter dem Boot.“ Nach beiden „Beschriftet das Pult.“ |
| 2 und 3 gelöst | [03](etappen/03_SOMA.zip) · S. 7 | Die aktive Kamera ist als einzige Überschrift orange, der andere Text weiß. Beide Flächen dunkel. | „Jetzt sehen wir das richtige Bild. Eine Reihe der Boje flackert.“ |
| 4 gelöst | [04](etappen/04_SOMA.zip) · S. 8 | Acht Pixel und Hexwert stimmen überein und erfüllen den Bauplan | „Die Boje leuchtet vollständig. Mehrere Signale vom Riff treffen ein.“ |
| 5 gelöst | [05](etappen/05_SOMA.zip) · S. 9 | Zeichen, Pultseite und gespiegeltes Echo stimmen | Den Schluss unten vorlesen, dann gemeinsam auswerten. |

> Das Gitter hebt sich. Jona schiebt den Hebel nach rechts. Erst zieht der Fels am Fenster vorbei, dann fällt Sonnenlicht auf das Deck. SOMA ist frei. Das Riffvideo ist gerettet. „76 Meter tief und ein L im Kamerabild. Zum Glück habt ihr auf die Spalten geschaut.“

**Ausfall mitten im Spiel.** Mit `status` oder anhand der Notizen den Stand bestimmen. Alle bis dahin freigegebenen Blätter einschließlich früherer Funde ausgeben. Bei nur einer gelösten Aufgabe aus Paket 02 bleibt die andere offen. In der Papierfassung ist kein Nachspielen erforderlich. Bei fehlenden Downloads stehen die Daten direkt im Spiel. Bei fehlendem Skript den Ordner wiederherstellen und die Eingabe erneut senden.

**Webvorschau auf Papier.** Das Team bestimmt beide Tags, die beiden Klassen, einen Selektor und die Eigenschaft selbst. Bei jeder gewünschten Probe schreibt die Lehrkraft hinter beide Zeilen groß oder normal gemäß h1 oder p. Ohne Punkt trifft der Selektor alle Zeilen mit gleichem Tag, mit Punkt alle Zeilen mit der genannten Klasse. Nur bei Treffern den Text oder die Fläche entsprechend der Eigenschaft orange markieren. Sonst stehen dort „Text weiß“ und „Fläche dunkel“. Beliebig neu versuchen. Die Entscheidung erst nach einer ausdrücklich abgegebenen Lösung treffen. Bei der Pixelwerkstatt genügen acht umdrehbare Zettel mit 0 und 1. Jede Reihe ist erlaubt. Die Lehrkraft nennt auf Wunsch die entstehenden Spaltensummen.

## Lösungskarte

Die Antwortbeispiele lassen sich nach `solve` eingeben. Die vollständigen [Rätselkarten mit Gegenproben und Zwischenwerten](../KONZEPT.md#rätselkarten) ergänzen die Kurzkarte.

| Station und Ergebnis | Weg A und B mit Fundstelle | Fehlerbild und Diagnosefrage |
|---|---|---|
| 1 · `C 76 m` | Fahrtenbuch 72 + 2 + 2, Halt. Oder Kabeltest C/D, nur C bleibt bei 76. | A endet auch bei 76. Passt der erste Schritt? |
| 2 · `HECK` | Tafel 72/69/67/75. Oder HOCH um 0/−10/0/+3 verschieben. | HOCH gehört zum Testbild. Welche Zeile wurde empfangen? |
| 3 · `1 GB C` | 2000 − 650 − 350 = 1000 MB. Oder 999 GB Grundlast mit jedem Clip vergleichen, C füllt exakt auf. | D ist größer als 1 GB. Wie viele Byte hat ein MiB? |
| 4 · `p licht h1 licht h1 color` | Struktur vorgeben und h1 anwählen. Oder Klassen trennen und nur die HECK-Klasse treffen, z. B. `p still h1 licht .licht color`. | Beide Texte orange oder falsche Fläche. Welche Zeilen trifft die Regel und was färbt sie? |
| 5 · `00101101 2D` | Zeile 2 spiegeln und 2/13 lesen. Oder Spaltenreste bilden, 45 = 2 × 16 + 13. | Bei D2 fragen, wo die 128 steht. |
| 6 · `L rechts B4` | Funkzeile 3, 76 = L, Heckblick umkehren, 10110100. Oder Pult links verlangt 82 und scheitert an Tiefe oder Kennung. D→B, 2→4 in umgekehrter Blockfolge. | 4B spiegelt nur innerhalb der Blöcke. Wohin gehört das letzte Bit? |

**Bei Zeitnot ab Minute 55** nur fehlende Zwischenbefunde nennen und jeweils eine Gegenprobe machen lassen. Für das gemeinsame Finale auf Papier reichen die Werte C mit 76 m, HECK, volle Karte mit Clip C, orange Überschrift HECK sowie die Kennung 00101101 bzw. 2D. Die ASCII-Tafel von S. 5 und S. 9 mitgeben. Die letzte Deutung bleibt dem Team. Es gibt keinen Sprungcode.

## Auswertung und Lernnachweis

Zwei Teams stellen zur Pixelzeile den Spiegelweg und den Weg über die Spaltensummen vor. Wo ließ sich Zeit sparen? Welches Indiz braucht jeder Ansatz zwingend? Was würde sich bei einer beschädigten Spaltensumme ändern? Als Vertiefung können schnelle Teams an Station 4 beide Klassen angleichen und den Erfolg zweier vorher funktionierender Entwürfe vorhersagen.

**Beispiel für einen tragfähigen Bericht.** „Kanal C folgt laut Fahrtenbuch beiden Tauchschritten und bleibt beim Halt auf 76 m. Beim Lotsenfunk steht die zweite 76 in der Spalte für die Bildseite. Laut ASCII-Tafel ist das L. Wegen der Heckkamera steuern wir am Pult nach rechts. Ohne den Spaltenkopf könnten wir die Zahl nicht eindeutig deuten.“

**Unzureichend** wäre „Wir haben rechts geraten und es ging.“ Achtet auf eine passende Entscheidung, zwei nachvollziehbare Belege, die Verbindung zwischen Daten und Bedeutung und eine benannte Grenze. Die Software beurteilt keinen Freitext.

**Einzelaufgabe.** Die gleiche Boje meldet jetzt in der Spalte „Bildseite“ den Dezimalwert 82. Die aktive Kamera sitzt vorne und sieht in Fahrtrichtung. Bestimme das Zeichen und die Pultseite. Erkläre, weshalb die Zahl allein keine Tiefenangabe ist. Schreibe 82 außerdem als acht Bits und zwei Hexziffern.

**Erwartung.** R bedeutet rechts und bei Bugblick bleibt die Pultseite rechts. Spalte und ASCII-Regel geben die Deutung vor. 82 = 64 + 16 + 2, also 01010010 und 52 in Hex. Je ein überprüfbares Merkmal für Zeichen, Perspektive, Begründung und korrekte Darstellung.

## Beobachtungsbogen für den Praxistest

Für drei bis fünf Teams je sechs Zeilen anlegen, keine Namen erfassen. Bei Zeitüberschreitung zuerst unnötiges Scrollen, erneutes Lesen und Werkzeugwechsel untersuchen.

| Kürzel | Station | Start und Ende | Hilfe | Weg und Beleg | Bedienhürde und verlorene Minuten |
|---|---|---|---|---|---|
| … | … | … | … | … | … |
