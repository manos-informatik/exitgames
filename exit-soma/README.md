# SOMA · Das Signal aus der Tiefe

**Informatik am Gymnasium · Klasse 7 · ca. 90 Minuten · Teams aus 2–3 Personen**

Beim Rückweg durch eine Basalthöhle stürzt vor dem unbemannten Tauchboot SOMA eine Felswand ein. Jona sitzt auf dem Forschungsschiff am Steuer. Auf eurem Bildschirm steht dreimal die 76. An der alten Messstation gibt es einen Weg hinaus. Welche Anzeige bringt euch dorthin?

![Tauchboot im Riff](dist/meer.svg)

Die sechs Stationen verbinden Informationen und Daten, ASCII, Kilo bis Tera, HTML und CSS, Binär- und Hexadezimalsystem und Pixelgrafiken. Die Teams verändern eine Anzeige, reparieren ein Leuchtbild und prüfen ihre Vermutungen am Bordpult. Es gibt keine Uhr, Punkte oder Versuchslimits.

## Sofort spielen

1. [SOMA-Spiel.zip](SOMA-Spiel.zip) vollständig in einen eigenen Ordner entpacken und **index.html** per Doppelklick öffnen. Im Projekt genügt [dist/index.html](dist/index.html). Der Ordner `daten` und die Dateien neben der Startseite müssen zusammenbleiben.
2. **Tauchgang beginnen** erzählt den Prolog in drei Bildern. **Direkt ans Pult** zeigt die Kurzfassung. Die **Funkprobe** übt die Eingabe und das Umschalten einer Lampe getrennt von der Mission.
3. Besprecht die Frage und prüft die Belege. Am großen Bildschirm steht links das Instrument, rechts findet ihr Erklärungen und Bilder. Am kleinen Bildschirm wechselt ihr zwischen **Auftrag**, **Daten** und **Werkstatt**. Ihr könnt jederzeit zu einer freigegebenen Station zurückkehren.
4. Tippt die Antwort ein oder ändert in der Werkstatt den Entwurf. Die Zeile unten zeigt, was ihr absendet. Beim letzten Auftrag markiert ihr auch die Adresse in der Tabelle. Prüft den Kurs, bevor ihr ihn an Jona sendet.
5. Öffnet an Deck die Riffaufnahme. Danach könnt ihr in der Bilanz die Befunde vergleichen. Kürzel, Logbuch und Bericht sind freiwillig.

### Bedienung

Über **Befehl** lässt sich eine zweite Eingabezeile öffnen. Esc führt zurück zum Entwurf. **Hinweise** bietet vier einzeln abrufbare Hilfen. **Begriffe** führt zum Glossar. Die Ansichtsoptionen umfassen große Schrift, hohen Kontrast und eine Darstellung ohne Illustrationen.

| Aktion | Eingabe |
|---|---|
| Antwort prüfen | Antwort direkt oder mit `solve`, etwa `solve AN` in der Probe |
| Hilfe und Glossar | `help`, `help open`, `tools` |
| Denkanstöße | `hint 1`, `hint 2`, `hint 3`, `hint alternativ`, auch mit `hilfe` |
| Material lesen oder eine lokale Textkopie holen | `daten`, `get` |
| Freigegebene Stationen und bisherige Befunde | `status`, etwa `open 1` |
| Freiwillig schreiben und sichern | `log`, `export`, nach der Fahrt auch `bericht` |
| Ansicht | `settings` für Schrift und Kontrast, `clear` leert die sichtbare Ausgabe |
| Wieder einsteigen | `home`, `prolog`, `tutorial`, `start` oder `weiter`, nach Abschluss `bilanz` |
| Tastatur | F2 zur Eingabe, ↑ und ↓ im Verlauf, Esc schließt Fenster. Im Prolog mit ← und → blättern. Im Editor setzt Enter einen Absatz. |

Das Spiel speichert automatisch im aktuellen Browserprofil je Adresse und Pfad. Zum Fortsetzen dieselbe Datei oder URL im selben Profil öffnen. Bei blockiertem Speicher im offenen Tab bleiben. Browser können lokale Dateien unterschiedlich behandeln. Das Logbuch als UTF-8-Text mit `export` sichern. Es ist kein importierbarer Spielstand. Nur ein Teamkürzel verwenden. Beim Teamwechsel **Neues Team** oder `reset` öffnen und exakt `RESET JA` bestätigen. Beim Wiederöffnen erscheint zuerst **Weiterspielen**. Spielstände der Erstausgabe lassen sich wegen geänderter Aufgaben nicht fortsetzen. Ihre Notizen könnt ihr vor dem Neustart speichern. Alte Downloads separat ablegen. Es gibt keine Konten, Statistikdienste oder externen Netzaufrufe.

## Für die Lehrkraft

[Unterrichtsplan und Lösungskarte](lehrkraft/README.md) · [Konzept](KONZEPT.md) · [Druckreserve](lehrkraft/Reserve.html) · [Etappen](lehrkraft/etappen/) · [Prüfliste](ToDo.md) · [Versionshinweise](patchnotes.md)

Die [Gesamtmappe](SOMA-Material.zip) enthält die Unterlagen aller Stationen für die Vorbereitung. Für die Papierfassung die fünf Etappen einzeln ausgeben. Das Lösungs- und Entwicklungsmaterial bleibt bei der Lehrkraft.

## Betrieb und Entwicklung

Zum lokalen Test per HTTP im Ordner `exit-soma` ausführen und [lokal öffnen](http://127.0.0.1:8000/). Mit Strg+C beenden.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Für das Schulnetz ausschließlich den Inhalt von `dist/` einschließlich `daten/` unter einem eigenen Pfad bereitstellen. Relative Skripte und SVGs unverändert ausliefern. Die statische Oberfläche lädt spätere Inhalte schrittweise. Wer den Quelltext untersucht, kann Ergebnisse rekonstruieren. Für unbenotetes Üben vorgesehen. Der Pages-Workflow baut beide Spiele und stellt SOMA unter `/exitgames/exit-soma/dist/` bereit.

Getestete Entwicklungsumgebung unter Linux mit Node 18.19.1, npm 9.2.0, Python 3.12.3 als `python3`, playwright-core 1.56.1 und installiertem Google Chrome 159.0.8154.112. Für den Build genügen Node und Python mit Standardbibliothek. Die npm-Abhängigkeit wird für die Browserprüfung gebraucht. Bei leerem npm-Cache benötigt die Installation Internet.

```sh
npm ci
npm run build
npm test
npm run test:browser
```

Den Wortlaut in `lehrkraft/inhalt.js`, Bedingungen und Antwortprüfung in `src/game.js`, Oberfläche in `src/app.js` und `src/instruments.js` und Grafik in `design/meer.js` pflegen. Der Build erzeugt die Arbeitsblätter, ZIPs, Karten und Druckansicht, ersetzt `dist/` vollständig und packt die Webausgabe. Beide Testbefehle bauen neu. Vor dem Überschreiben meldet der Build abweichende Anleitungen im Lehrkraftarchiv. Für eine getrennte Prüfung ohne Neubau dient `python3 lehrkraft/spielzip.py --check`. Browserprüfungen nutzen einen temporären lokalen Server und schreiben Kontrollbilder und eine Druckprobe in das angezeigte temporäre Verzeichnis.
