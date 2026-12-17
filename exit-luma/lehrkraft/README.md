# LUMA im Unterricht erproben

Für den ersten Probelauf reichen die [Fallakte](../LUMA-Fallakte.zip) und das [Drehbuch](../KONZEPT.md). Diese Anleitung beschreibt die Variante ohne Terminal. Für die Webanwendung siehe [Spiel und Bedienung](../README.md#lokal-ausprobieren). Die Dateien in der Fallakte enthalten die Aufträge und freiwilligen Hilfen, aber keine Musterlösungen. Der Prolog, die Antworten von Nele und die Schlussdialoge stehen im Drehbuch der Lehrkraft.

1. Nur die Fallakte an die Teams geben und vollständig entpacken lassen. In Windows die Dateinamenerweiterungen einblenden. `Hilfen.html` lokal im Browser öffnen und bei Bedarf `Logbuch.txt` unter einem Teamkürzel speichern. Logbuch und Radiobericht sind freiwillig. Bei Bedarf Textdateien wie `.log` und `.cfg` über „Öffnen mit → Editor“ ansehen.
2. Den Prolog vorlesen. An `probe.txt` das Öffnen einer Kopie üben. Den Teams zeigen, wo sie in CyberChef die Suche nach Operationen finden und wie man eine Datei hineinzieht. Nur die fiktiven Falldaten verwenden.
3. Jeweils mit `auftrag.txt` beginnen. Im Probelauf ersetzt die Textsuche im Editor den Befehl `grep`. Befunde kurz zeigen lassen und Neles Antworten aus dem Drehbuch lesen. Die Schaltpunkte sind 1 → 2 und 3 → 4 und 5 → 6 → 7. Nach der richtigen Lösung von Spur 7 Bens Korrektur vorlesen. Wer möchte, kann unabhängig vom Bericht mit 8 und 9 → 10 weitermachen.
4. Die ZIP-Datei lässt alle Ordner offen. Für eine geführte Ausgabe die entsprechenden Unterordner erst nach dem vorigen Abschnitt bereitstellen. Insbesondere vor Spur 7 den Wartungsbeleg zurückhalten.
5. Die Zeit beim ersten Öffnen einer Spur und bei ihrer Lösung notieren. Auch aufschreiben, wo die Teams bei der Bedienung stocken. Die Planzahlen sind eine Schätzung. Ab Minute 75 bei Zeitknappheit die Befundkarte aus dem Konzept für die gemeinsame Auflösung im Plenum nutzen. Keine ungelösten Spuren überspringen.

## Lösungskarte

| Spur | Erwartete Antwort | Wichtiger Beleg |
|---|---|---|
| 1 | 08:16:54 | 9 Sekunden vor LICHT AUS |
| 2 | WEST-04 08:16:40 | Aufnahmezeit statt Exportzeit |
| 3 | PNG DREI | 89 50 4E 47 0D 0A 1A 0A |
| 4 | NOTSTROM | QRWVWURP um drei zurück |
| 5 | KLINIK 6 | [Sechs große und ein kleines Fenster](tonwerte.png) |
| 6 | K8 RUHEMODUS | Gemeinsamer Plan und Ziel, letzter Zeitpunkt für K8 |
| 7 | sued.cfg 08:17:06 | SHA-256 vollständig vergleichen, 08:16:40 + 14 s + 12 s |
| 8 | M7 | [Spektrogramm mit linearer Skala](spektrum.png) |
| 9 | PROFIL VERWECHSELT 17 | FB-1211-0640, Beleg 52 |
| 10 | RH | M7 → Rot, Band 17 → Zeile 17, 01010010 01001000 |

## Pflege

Die fertige Fallakte lässt sich ohne Python verteilen. Das Foto ist eine KI-generierte fiktive Aufnahme. Die anderen Beweise sind eigens erzeugte Mess- und Übungsdaten.

- `python3 lehrkraft/pruefen.py` prüft die gespeicherte ZIP-Datei, den Abgleich mit dem Ordner `fall`, die Zeitansätze und technische Merkmale aller zehn Spuren. Benötigt Python 3.10+, Pillow und NumPy. Die Lesbarkeit der Schrift im Funkbild, der Fenster und des Spektrogramms zusätzlich visuell beurteilen.
- `python3 lehrkraft/erstellen.py` überschreibt die erzeugten Dateien und das ZIP anhand von Drehbuch und Generator. Benötigt zusätzlich ExifTool und DejaVu Sans Mono Bold. Änderungen an Beweisen im Generator, Änderungen an Aufträgen und Hinweisen im Konzept vornehmen. Danach neu erstellen und prüfen.
- Die beiden Kontrollansichten für die Lehrkraft sind getrennte Abbildungen. Nach Änderungen an Messbild oder Tonsignal auch diese erneuern. Bei unveränderten Quellen sind die folgenden Befehle aus dem Projektverzeichnis geeignet.

```sh
ffmpeg -v error -y -i fall/05_westufer/monitor.png -vf "format=gray16le,lut=y='clip(val*65535/28,0,65535)',format=gray" lehrkraft/tonwerte.png
sox fall/08_rueckkanal/rueckkanal.wav -n rate 8000 spectrogram -y 129 -x 640 -w Hann -z 60 -Z -26 -t "Funkarchiv   |   Messung West" -o lehrkraft/spektrum.png
```
