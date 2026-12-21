# SOMA · Das Signal aus der Tiefe

**Informatik am Gymnasium · Klasse 7 · ca. 90 Minuten · Teams aus 2–3 Personen**

Beim Rückweg durch eine Basalthöhle stürzt vor dem unbemannten Tauchboot SOMA eine Felswand ein. Jona sitzt auf dem Forschungsschiff am Steuer. Auf eurem Bildschirm steht dreimal die 76. An der alten Messstation gibt es einen Weg hinaus. Welche Anzeige bringt euch dorthin?

![Tauchboot im Riff](dist/meer.svg)

Die sechs Stationen verbinden Informationen und Daten, ASCII, Kilo bis Tera, HTML und CSS, Binär- und Hexadezimalsystem und Pixelgrafiken. Die Teams verändern eine Anzeige, reparieren ein Leuchtbild und prüfen ihre Vermutungen am Bordpult. Es gibt keine Uhr, Punkte oder Versuchslimits.

## Sofort spielen

1. [SOMA im Browser starten](https://manos-informatik.github.io/exitgames/exit-soma/dist/) oder lokal [dist/index.html](dist/index.html) per Doppelklick öffnen. Alle Dateien in `dist/` einschließlich `daten/` zusammenlassen.
2. Wer zum ersten Mal spielt, kann mit der **Funkprobe** anfangen. Prüft mit Ida die Deckkamera, vergleicht zwei Aufnahmen und schickt euren ersten Funkspruch ab. `weiter` führt zum Wachwechsel oder zurück zum bisherigen Spielstand. **Tauchgang beginnen** öffnet den Prolog ohne Übung. **Direkt ans Pult** zeigt die Kurzfassung.
3. Im **Bordterminal** folgen die Funksprüche, Bilder, Messwerte und eure Antworten aufeinander. Der Auftrag steht vor den Daten. Die **Lesehilfe** hält Frage, Quellen und nächste Schritte auch nach `clear` bereit. In kleinen Fenstern klappt ihr sie oben auf. Über **Funde** kommt ihr zu den freigegebenen Stationen.
4. Tippt die Antwort ein oder ändert den Entwurf direkt im Instrument. Die Zeile unten zeigt, was ihr absendet. Beim letzten Auftrag wählt ihr zuerst eine Meldung. Mit Enter seht ihr euren Kurs. Erst **An Jona senden** gibt ihn frei.
5. Öffnet an Deck die Riffaufnahme und blättert die Bilder einzeln weiter. Danach könnt ihr in der Bilanz die Befunde vergleichen. Funkrufzeichen, Bordbuch und Bericht sind freiwillig.

### Bedienung

Mit `solve`, einem Leerzeichen und eurer Antwort prüft ihr eine Lösung. Bei der Funkprobe gebt ihr zum Beispiel `solve AN` oder `solve AUS` ein und drückt Enter. Ihr könnt auch die Schaltflächen unter den Bildern benutzen. Sie füllen die Eingabezeile aus.

Ein `/` unterbricht einen angefangenen Versuch. Gebt etwa `hint 1` ein. Danach könnt ihr an derselben Stelle weiterschreiben. Esc bricht den Befehl ab. **Hinweise** bietet vier einzeln abrufbare Hilfen. **Begriffe** führt zum Glossar. Unter **Ansicht** lassen sich große Schrift, hoher Kontrast und eine Darstellung ohne Illustrationen einschalten.

| Aktion | Eingabe |
|---|---|
| Antwort prüfen | Antwort direkt eingeben oder `solve` voranstellen |
| Hilfe und Glossar | `help`, `help open`, `begriffe`, `glossar`, `tools` |
| Denkanstöße | `hint 1`, `hint 2`, `hint 3`, `hint alternativ`, auch mit `hilfe` |
| Auftrag und Daten lesen oder eine lokale Textkopie holen | `daten`, `get` |
| Freigegebene Stationen und bisherige Befunde | `status`, `open 1`, `quelle 2` |
| Instrumente und Tafeln | `anzeigen aus`, `anzeigen an`, `vorschau A` bis `vorschau D`, `ascii`, `hex`, `plan` |
| Meldung und Kurs | `boje` mit Kennung und Tiefe, danach Kurs eingeben, `ändern` oder `senden` |
| Entwurf bearbeiten | `neu` leert den Entwurf oder stellt die Ausgangswerte der Webwerkstatt wieder her. `undo` macht diesen Schritt rückgängig. `funk` klappt den Dialog ein oder aus. |
| Freiwillig schreiben und sichern | `log`, `export`, nach der Fahrt auch `bericht` |
| Ansicht | `settings` für Schrift und Kontrast, `clear` leert die sichtbare Ausgabe |
| Wieder einsteigen | `home`, `prolog`, `tutorial`, `start` oder `weiter`, nach Abschluss `film` und `bilanz` |
| Tastatur | F2 zur Eingabe, ↑ und ↓ für Versuche, Esc zurück zur Eingabe. Im Prolog mit ← und → blättern. Im Editor setzt Enter einen Absatz. |

Das Spiel speichert automatisch im aktuellen Browserprofil je Adresse und Pfad. Zum Fortsetzen dieselbe Datei oder URL im selben Profil öffnen. Bei blockiertem Speicher im offenen Tab bleiben. Browser können lokale Dateien unterschiedlich behandeln. Das Bordbuch als UTF-8-Text mit `export` sichern. Es ist kein importierbarer Spielstand. Das Funkrufzeichen beim Export leer lassen oder erfinden. Keine echten Namen verwenden. Beim Teamwechsel **Neues Team** oder `reset` öffnen und exakt `RESET JA` bestätigen. Beim Wiederöffnen erscheint zuerst **Weiterspielen**. Spielstände der Erstausgabe lassen sich wegen geänderter Aufgaben nicht fortsetzen. Ihre Notizen könnt ihr vor dem Neustart speichern. Alte Downloads separat ablegen. Es gibt keine Konten, Statistikdienste oder externen Netzaufrufe.

## Für die Lehrkraft

[Unterrichtsplan und Lösungskarte](lehrkraft/README.md) · [Konzept](KONZEPT.md) · [Rätselkarten](lehrkraft/Karten.md) · [Versionshinweise](patchnotes.md)

Die Lösungen und Hinweise für die Lehrkraft bleiben außerhalb des Webordners.

## Betrieb und Entwicklung

Für das Schulnetz ausschließlich den Inhalt von `dist/` einschließlich `daten/` unter einem eigenen Pfad bereitstellen. Relative Skripte und SVGs unverändert ausliefern. Die statische Oberfläche lädt spätere Inhalte schrittweise. Wer den Quelltext untersucht, kann Ergebnisse rekonstruieren. Für unbenotetes Üben vorgesehen. Der Pages-Workflow baut beide Spiele und stellt SOMA unter `/exitgames/exit-soma/dist/` bereit.

Für Build und Spieltests genügen Node.js und npm. Der Browsertest benötigt zusätzlich die mit `npm ci` installierte Entwicklungsabhängigkeit und Google Chrome.

```sh
npm run build
npm test
npm ci
npm run test:browser
```

Den Wortlaut in `lehrkraft/inhalt.js`, Bedingungen und Antwortprüfung in `src/game.js`, Oberfläche in `src/app.js` und `src/instruments.js` und Grafik in `design/meer.js` pflegen. Der Build ersetzt `dist/` vollständig. Beide Testbefehle bauen das Spiel neu. Die Browserprüfung nutzt einen temporären lokalen Webserver und öffnet außerdem die lokale Startdatei. Kontrollbilder liegen im angezeigten temporären Verzeichnis.
