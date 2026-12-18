# Die letzte Nachricht von LUMA

**Digitales Exit-Spiel für den Informatikunterricht · Klasse 9 · ca. 90 Minuten · Teams aus 2–3 Personen**

In Falkenbrück gehen die Straßenlaternen aus. Im Meldungsfenster der Stadt-KI LUMA entdeckt Nele Vogt einen Satz.

> Nele, du hast die Küche mitgezählt.

Die Verbindung bricht ab. Die Textuhr hat nur die Minute angezeigt. Das Lokalradio meldet, LUMA habe die Nachricht kurz vor dem Ausfall geschickt. Nele erinnert sich an die umgekehrte Reihenfolge. **Was geschah zuerst? Und woher kennt LUMA Neles Namen?**

## Die Spielidee

Die Schülerinnen und Schüler übernehmen die digitale Spurensicherung. Für die nächste Radiosendung sollen sie rekonstruieren, was an diesem Morgen passiert ist. Dazu durchsuchen sie in einem simulierten Linux-Terminal das fiktive Stadtarchiv und untersuchen Kopien der Dateien mit Werkzeugen wie CyberChef und GIMP.

Sieben Rätsel führen durch den Hauptfall. Mal enthält ein Kamerafoto mehrere Zeitangaben, mal lässt sich eine vermeintliche Tonaufnahme nicht abspielen. Die Teams entscheiden, welche Angaben sie brauchen und wie sie diese überprüfen können. An mehreren Stellen können die Teams zwischen zwei Spuren wählen. Erst wenn beide gelöst sind, geht es gemeinsam weiter. Bei Bedarf gibt es zu jeder Aufgabe zwei Hinweise.

Wer möchte, hält die Befunde im Logbuch fest und schreibt eine kurze Meldung fürs Lokalradio. Darin sollen die Teams ihre Erklärung mit zwei Belegen stützen und eine Frage benennen, die offenbleibt. Nach dem Hauptfall führen drei freiwillige Zusatzrätsel tiefer ins Archiv.

## Was die Schülerinnen und Schüler lernen

- **Im Terminal arbeiten.** Mit `ls`, `cat` und `grep` verschaffen sich die Teams einen Überblick, lesen Aufträge und suchen gezielt nach Einträgen im Einsatzprotokoll.
- **Dateien untersuchen.** Sie unterscheiden anhand von Metadaten die Aufnahmezeit eines Fotos von der späteren Exportzeit und prüfen an den ersten Bytes einer Datei, ob die Dateiendung zum Inhalt passt.
- **Codierung und Verschlüsselung unterscheiden.** Beim Entschlüsseln eines Funkspruchs machen sie eine Base64-Codierung und eine Caesar-Verschiebung in der richtigen Reihenfolge rückgängig.
- **Digitale Spuren auswerten.** Sie machen mit einer Tonwertkorrektur Details in einem dunklen Bild sichtbar und vergleichen SHA-256-Prüfsummen, um eine Datei einem Empfangsbeleg zuzuordnen.
- **Aussagen über KI kritisch prüfen.** Die Teams gleichen die Radiomeldung mit Zeitstempeln und gespeicherten Daten ab. Sie diskutieren, was sich daraus über LUMAs Verhalten schließen lässt und welche Vermutungen über ihre Absichten unbelegt bleiben.

In den Zusatzrätseln untersuchen die Teams unter anderem ein Tonsignal im Spektrogramm von Audacity und lesen aus den Farbwerten einzelner Pixel eine versteckte Nachricht.

## Spiel und Unterrichtsmaterial

Das fertige Spiel liegt in [dist/](dist/) und läuft in einem aktuellen Desktopbrowser. Für die Lehrkraft gibt es das [Unterrichtskonzept mit Drehbuch und Lösungen](KONZEPT.md) und die [Anleitung mit sieben Offline-Etappen und druckbaren Werkzeughilfen](lehrkraft/README.md).

## Lokal ausprobieren

Im Projektordner mit Python 3 starten. Unter Windows kann `py -3` den Aufruf `python3` ersetzen.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

[Spiel öffnen](http://127.0.0.1:8000/) und einen Befehl mit **Enter** bestätigen. Die Module und Downloads benötigen HTTP. Zum Beenden im Serverfenster **Strg+C** drücken.

- `prolog` öffnet den Vorlesemodus. **Enter** blättert vor, **←** zurück und **Esc** schließt ihn.
- Das optionale `tutorial` hat acht Schritte. Mit `cd probe` in den Übungsordner gehen, `ls`, `cat tutorial.txt` und `grep steht tutorial.txt` ausprobieren, dann mit `get tutorial.txt` eine Kopie holen. Mit `tools` die Werkzeuge kennenlernen, den Download suchen und zum Terminal zurückkehren. `solve bereit` zeigt eine Fehlermeldung, `solve steht` schließt die Übung ab. **Esc** beendet die Übung und verwirft Übungsnotizen.
- `start` öffnet den Fall oder setzt ihn fort. Mit `cat auftrag.txt` beginnen. Die Lesehilfe zeigt, wie die Antwort aufgebaut sein muss. Die Beispiele enthalten erfundene Werte.
- **Tab** ergänzt Namen, **↑/↓** holen Befehle zurück und **Bild auf/ab** scrollt im Verlauf. **F2** wechselt zwischen Lesehilfe und Eingabe, auch im Konzentrationsmodus, auf kleinen Bildschirmen und beim Schreiben.

### Während der Ermittlung

| Befehl | Funktion |
|---|---|
| `status` | Spurenplan und bisherige Nachrichten lesen. Ein Haken markiert gelöste Spuren, eine Raute offene. |
| `help`, `bedienung`, `tools` | Befehle nachschlagen, Hilfe zu Downloads und Programmwechseln lesen oder Analysewerkzeuge finden. |
| `hint 1`, `hint 2` oder `hilfe 1`, `hilfe 2` | Einen Denkanstoß oder einen Methodenhinweis zur aktuellen Spur abrufen. |
| `log`, `log 2` | Notizen zur aktuellen oder einer freigeschalteten Spur bearbeiten. **Esc** führt zum Terminal zurück. |
| `akte`, `zeitlinie` | Eigene Einträge und Erkenntnisse zusammen lesen oder die bisher gesicherten Ereignisse nach Uhrzeit ordnen. |
| `bild`, `fokus` | Panorama einklappen oder nur das Terminal anzeigen. Derselbe Befehl schaltet zurück. |
| `schrift`, `kontrast`, `effekte`, `ton` | Größere Schrift, hohen Kontrast, Bewegung und Bestätigungston einzeln umschalten. Der Ton ist anfangs aus. |
| `bericht`, `sendung` | Nach Spur 7 optional eine eigene Meldung entwerfen, mit **Esc** zurückkehren und mit `sendung` Bens Korrektur abrufen. Das geht auch ohne Entwurf. |
| `bilanz`, `nachtrag` | Nach Bens Sendung die Auswertung nachlesen oder die drei Zusatzspuren beginnen. |
| `export` | Logbuch und Radiotext als `LUMA-Logbuch.txt` herunterladen. Im Editor ist dafür auch die Schaltfläche **Logbuch exportieren** verfügbar. |

## Im Schulnetz bereitstellen

Nur den **Inhalt von `dist/`** mit Unterordner `daten/` auf den Webserver kopieren, etwa nach `/informatik/luma/`. Den Link mit abschließendem Schrägstrich verteilen. `index.html` als Startdatei, `.js` als JavaScript und `.bin` unverändert als `application/octet-stream` ausliefern. Keine Weiterleitung der Downloads auf die Startseite. Das Projektverzeichnis enthält Lehrkraftmaterial und Lösungen und bleibt privat.

Der [Pages-Workflow](../.github/workflows/static.yml) baut und prüft das Spiel und übernimmt nur `dist/` unter `/exit-luma/dist/`. Die Anwendung lädt spätere Szenen nach und prüft Antworten lokal. Dadurch werden versehentliche Spoiler seltener. Wer Dateien gezielt untersucht oder ein öffentliches Quellrepository liest, kann Lösungen finden. Der Unterrichtseinsatz ist unbenotet.

Spielstände gelten je Browserprofil, Serveradresse und Pfad. Bisherige Spielstände behalten ihren Fortschritt. Bei einem Wechsel auf die neue Fassung alte Downloads getrennt ablegen und die benötigten Beweise erneut holen. Nach Neuladen mit `weiter` fortsetzen. Auf geteilten PCs zuerst mit `export` sichern, danach `reset` und exakt `RESET JA` eingeben. Die exportierte Datei enthält Notizen und Status und dient nicht zum Import.

Vor dem Unterricht unter einem Schülerkonto Downloads, sichtbare Dateiendungen, Webwerkzeuge, GIMP und Audacity prüfen. Für EXIF zuerst lokale Dateidetails prüfen. Bei Jimpl ausschließlich die fiktiven Kamerafotos hochladen. Projizierte Fenster und das Spektrogramm aus der letzten Reihe prüfen. Für den Probelauf und Ausdrucke siehe [KONZEPT.md](KONZEPT.md#vor-dem-ersten-unterrichtstest).

## Neu bauen und testen

Bei Änderungen an `src/`, Drehbuch oder Beweisen mit Node.js ab 18 `npm run build` ausführen. Der Build entfernt aus den zehn Auftragskopien die Unterrichtsnotizen und benennt die Übungsdatei in `tutorial.txt` um. Bei mehrfach vorkommenden Dateinamen erhält nur der Download die Spurnummer, etwa `07_handbuch.txt`. Für Änderungen an den Beweisen die [Reihenfolge der Generierung](lehrkraft/README.md#pflege) beachten. Die Beweise bleiben unverändert. Die Webanwendung selbst hat keine Paketabhängigkeiten.

| Prüfung | Aufruf im Projektordner |
|---|---|
| Material mit Pillow und NumPy | `python3 lehrkraft/pruefen.py` |
| Build, Befehle, Antworten und alle acht Spielwege | `npm test` |
| Tastatur, Spielstände, Export und 43 echte Downloads unter einem Unterpfad | Einmal `npm ci`, dann `npm run test:browser` mit installiertem Chrome |
