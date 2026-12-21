# SOMA - Textprüfung und Änderungsliste

**Enthält Lösungen. Stand 21.12.2026, Projektstand `0db151e`.** Geprüft wurde die spielbare Fassung in [dist](dist/index.html). Die folgenden Texte sind Vorschläge. Die Aufgaben, Rätseldaten, Freischaltungen und Lösungswege sollen erhalten bleiben.

## Gesamturteil

**Sind die Rätsel lösbar?** Ja, auf beiden Wegen. Die nötigen Werte, Tabellen und Regeln sind im Spiel vorhanden. Wer allein den jeweils sichtbaren Terminaltext liest, erfährt aber zum Teil nur, wie eine Antwort einzugeben ist. Am deutlichsten ist das bei der Beschriftung der Kameras. Aus Jonas Frage allein lassen sich weder der weiße Absatz noch die beiden dunklen Flächen ableiten.

**Hängen die Aufgaben zusammen?** Die Kette von der gesicherten Tiefe bis zum Tor trägt. Der stärkste Moment ist Jonas Griff zum Hebel. Das schärfste Bild zeigt ausgerechnet den Weg, der heute versperrt ist. Damit der Irrtum glaubhaft wird, muss das Team verstehen, weshalb zwei Bilder am Pult landen, woran sich ihre Herkunft belegen lässt und was die eigene Beschriftung am Steuerstand verändert.

**Was fehlt der Geschichte?** Die Nachtaufnahme, das letzte Bugbild und die laufende Heckkamera gehen sprachlich ineinander über. Je nach Reihenfolge fehlt im Moment des Vergleichs das Gegenstück zum schiefen Pfosten. Beim Fortsetzen gehen einzelne Beobachtungen verloren. Idas Kreis, die zweite Bedeutung der 76 und der Felsblock rechts sind gute Auflösungen. Ich würde sie behalten und ihre Vorbereitung präzisieren.

| Abschnitt | Was die Gruppe selbst herausfinden kann | Wo der Text nachgebessert werden sollte |
|---|---|---|
| Funkprobe | An zwei Bildern erkennt man den Wechsel der Lampe. | Die Hilfen und der Download greifen teilweise auf das zweite Bild vor. |
| 1 - Zweiter Halt | Fahrtenbuch und Werftprobe bestimmen Kanal und Tiefe eindeutig. | Die Bildnummer wird später gebraucht. „Tiefenkopie“ erscheint ohne Erklärung. |
| 2 - Das letzte Bordbild | Bildnummer, Quelle und ASCII-Tafel reichen aus. | Unklar bleibt, was „Spur“ bezeichnet und wie ein einzelnes Paket zum laufenden Bild führt. |
| 3 - Aufnahme vom letzten Sommer | Die Rechnung ist eindeutig, sobald feststeht, was zu den 998 GB hinzukommt. | „Fest“ lässt zwei Lesarten zu. Der Zweck des geladenen Films braucht eine sichtbare Folge. |
| 4 - Bildvergleich | Die Quellen und die HTML/CSS-Regeln genügen für sechs zulässige Entwürfe. | Die Gestaltungsanforderungen sind leicht zu übersehen. Eine Treffermarkierung wirkt wie eine richtige Lösung. |
| 5 - Löcher im Bild | Spiegelung und Spaltensummen führen unabhängig zur selben Kennung. | Im kleinen Bild sehen fehlende Werte wie Nullen aus. Die Texteingabe und die verteilten Lücken brauchen eine gemeinsame Erklärung. |
| 6 - Lotsenfunk | Kennung, Tiefe, ASCII und Blickrichtungen liefern einen eindeutigen Kurs. | Bojenadresse, Bildseite, Hebel und Leserichtung des Echos werden zu dicht nebeneinander eingeführt. |
| Ausfahrt und Riff | Der Felsblock erklärt die Gefahr. Das zweite Licht verändert Idas Beobachtung. | Die Reihenfolge von Bildbeschreibung, Entdeckung und Telefonat auch ohne Grafiken erhalten. |

**Reihenfolge der Überarbeitung**

Zuerst die sichtbaren Aufträge und die mehrdeutigen Angaben auf dem Pult korrigieren. Danach die beiden Wege durch Kamera und Archiv sowie die Wiederaufnahme einer Partie angleichen. Zum Schluss die Dialoge in einem Durchgang laut lesen.

P0 betrifft Angaben, die für eine faire Lösung oder eine eindeutige Rückmeldung nötig sind. P1 betrifft Handlung, Vorwissen und Übergänge. P2 betrifft sprachlichen Feinschliff und Orientierung. Die Häkchen unten stehen für noch auszuführende Änderungen.

## 1. Den Auftrag dort zeigen, wo die Gruppe arbeitet

Fundstellen in [src/app.js](src/app.js) bei `begin`, `task`, `railContent`, `dispatch` und `run`, in [src/style.css](src/style.css) ab Zeile 164 und in [lehrkraft/inhalt.js](lehrkraft/inhalt.js) bei `goal`, `format` und `data`.

- [ ] **P0 - Jede Aufgabe mit einer vollständigen Frage eröffnen.** `task()` gibt Szene, Eingabetipp und Daten aus. Nur die Lesehilfe enthält `goal` und `format`. Bei höchstens 990 px Breite oder 540 px Höhe klappt sie bei einem Wechsel zu. Bei 390 px habe ich Station 4 ohne sichtbaren Gestaltungsauftrag erreicht. Die Frage direkt nach Jonas Satz und vor den Daten zeigen. Auf großen Bildschirmen reicht eine gut sichtbare Ausgabe. Auf kleinen muss sie auch bei geschlossener Lesehilfe lesbar sein. „Funk einklappen“ darf nur die Erzählpassage verbergen.
- [ ] **P0 - Den Auftrag wieder auffindbar machen.** Nach `clear` bleiben Eingabe und gegebenenfalls das Instrument stehen. `daten` und `get` liefern vor allem Rohdaten. Die Lesehilfe soll die Frage weiterhin bereithalten. Beim erneuten Abruf Titel, Auftrag und Antwortform vor die Daten stellen. Die Textkopie je Station muss angeben, welche früheren Quellen man braucht. Bei Station 4 genügen Verweise auf Empfänger und Kartenarchiv. Keine späteren Befunde in frühere Dateien schreiben.
- [ ] **P1 - Erzählung, Beleg und Bedienung unterscheidbar halten.** Jona äußert ein konkretes Problem. Das Pult zeigt Messwerte und Aufträge. Die Bedienung steht kompakt am Eingabefeld. Den Absatz „help zeigt alle Befehle …“ samt Tastaturlegende aus dem Gespräch nehmen und an der Eingabe erreichbar halten. Einmal erklären „Antwort eintippen und Enter drücken. Ihr könnt auch `solve` voranstellen.“ In den Stationen nur noch die abweichenden Schritte nennen. Die bisherigen Formbeispiele ausdrücklich als Beispiele kennzeichnen.
- [ ] **P1 - Quellen im Wortlaut benennen.** „Bordschreiber“, „Empfänger“, „Kartenarchiv“, „Ersatzpult“, „Leuchttafel“ und „Lotsenanlage“ sind die anklickbaren Belege. Dieselben Wörter in Hinweisen und im Export verwenden. In „Funde“ Stationsnummer und Titel gemeinsam anzeigen. „Quelle“ enthält vor der Lösung die Arbeitsdaten, danach den bestätigten Befund. Diese Unterscheidung in `help quelle` erklären.

## 2. Funkprobe, Wachwechsel und Direktstart

Fundstellen in [inhalt.js](lehrkraft/inhalt.js), Zeilen 22–87, [app.js](src/app.js), Zeilen 104–120, 195–211, 388–519 und 890–955.

### Abend vor dem Tauchgang

- [ ] **P1 - Die Probe zeitlich verankern.** „Funkprobe - am Vorabend“ funktioniert auch beim Aufruf aus einem gespeicherten Tauchgang. Idas Schalter, das Klicken und der Kran bleiben. Die Beobachtung eines Bildwechsels bereitet die spätere Archivverwechslung vor. Nach dem Funkspruch genügt „Erst an, dann aus. Das Bild kommt an!“ Den Sprung zum Morgen als Szenenwechsel setzen. Bei einer laufenden Partie „Zurück zum Tauchgang“ anbieten.
- [ ] **P1 - Hilfen dem aktuellen Schritt anpassen.** Bei Bild 1 verraten Hinweis 2 und 3 schon beide Zuordnungen. `get` enthält bereits beide Beschreibungen. Zwischen `status` und `quelle 1` hilft „Achtet auf das Glas“ bei einem fehlenden Befehl kaum. Bis zum Abruf von Bild 2 nur Bild 1 zugänglich machen. Beim Vergleich beide zugänglich machen.
- [ ] **P2 - Konkrete Hilfen geben.** Für Bild 1 „Schaut über den Rand des Glases hinaus. Was seht ihr dort?“ Für den Vergleich „Was ist nach dem Klicken verschwunden?“ Für die Reihenfolge „Nennt zuerst den Zustand vor dem Klicken, dann den danach.“ Als Alternative „Unter Ansicht findet ihr die Bildbeschreibung bei ‚Nur Instrumente‘.“ Bei den Befehlsschritten jeweils den noch fehlenden Handgriff nennen.
- [ ] **P1 - Entwurf eindeutig vom Funkspruch trennen.** Unter den Bildtasten „Auswahl mit Enter übernehmen“. Beim Vergleich „Enter zeigt euren Entwurf. Mit `ändern` könnt ihr ihn korrigieren. Erst `senden` funkt ihn an Ida.“ Die Fehlermeldung zu Bild 1 oder 2 und die Möglichkeit, per Esc zurückzugehen, erhalten. Die pauschale Zeile „Enter sendet“ widerspricht hier und in Station 6 dem Ablauf.

### Frühwache

- [ ] **P1 - Rollen und Kameras schon in der langen Fassung klären.** „Der Platz am zweiten Pult wird gerade frei“ lässt die Gruppe noch außerhalb der Szene. „Als die Kamera noch lief“ und die unmittelbar folgende laufende Bugkamera wirken wie ein Widerspruch. Der Ausfall der Übertragung, die Aufnahme im Boot und der spätere Ausfall der Hauptanzeige sind drei verschiedene Vorgänge. Die Stelle mit der Fingerkuppe und Idas Bitte um den Weckruf beibehalten. Den Beginn des Gesprächs so in die Frühwache einbetten.

> Ida rückt den Stuhl vom zweiten Pult. „Ihr seid dran. Schaut mal, bevor ich geh.“ Auf dem Schirm steht das letzte Foto vom Riff. Nebenan steuert Jona das kleine gelbe Tauchboot zurück zum Schiff.
>
> „Der da oben rechts leuchtet doch auch“, sagt Jona.
>
> „Seit wir das Schiff haben, sitzt der in derselben Ecke.“ Ida zieht mit dem blauen Stift einen Kreis um den anderen Punkt. „Und der hier war eben noch ein Stück weiter links. Dann war das Bild vom Riff weg.“
>
> Jona deckt den Kreis mit der Kuppe des kleinen Fingers zu. „Bist du sicher?“
>
> Ida legt den Stift neben die Tastatur. „Wenn ihr den Film habt, weckt mich. Auch wenn ich gerade erst eingeschlafen bin.“
>
> Neben dem Foto läuft das Bild der Bugkamera weiter. Ein paar Steinchen trudeln durch den Lichtkegel.

- [ ] **P1 - Den Schlag und seine Folgen verbinden.** Den Felssturz nach dem Stein auf der Kufe beibehalten. „Dann kippt die ganze Felswand ins Bild. Ein Schlag geht durch SOMA. Das Bugbild friert ein. Auf Jonas Schirm verschwinden die Namen neben den Zahlen. Am Ersatzpult laufen die Messwerte weiter.“ Danach die drei Empfangszeilen und Jonas „Sagt mir, dass ihr mehr habt als die 76.“ Die spätere Erklärung der fehlenden Beschriftungen entsprechend kürzen.
- [ ] **P1 - Den Film im richtigen Moment bestätigen.** Im Prolog weiß Jona bereits „Der ganze Film steckt noch da unten im Boot“. Im Archiv folgt die Erleichterung über die vollständige Aufnahme. Die Gewissheit bis zum Verzeichniseintrag aufschieben. „Ein Foto haben wir hier oben. Den Rest hat SOMA unten aufgenommen. Ob alles drauf ist, seh ich erst, wenn wir ans Laufwerk kommen.“ Im Direktstart und im Vorlesetext der Lehrkraft dieselbe Wissensgrenze setzen.
- [ ] **P1 - Den Plan lesbar machen.** Die seitliche Skizze in [design/meer.js](design/meer.js), Zeilen 185–197, stellt die zwei nebeneinanderliegenden Durchlässe mit einem Gittersymbol dar. „Seitenansicht - hier verdeckt ein Durchlass den anderen“ als Bildlegende ergänzen. Im Dialog „Seitlich vor einen der Durchlässe, dann rückwärts durch. Wenn SOMA absackt, bleibt die Kufe am Rahmen hängen.“ Ein Satz zum Zweck genügt. „Die Gitter halten Treibgut von den Messgeräten fern.“ Welche Seite frei ist, bleibt offen.
- [ ] **P1 - Beide Einstiege auf dieselbe Ausgangslage führen.** Im Direktstart die zwei Halte und die Zuständigkeit ergänzen. „Jona bleibt am Hebel. Am Ersatzpult habt ihr noch die Messwerte der letzten beiden Halte. ‚Findet ihr raus, an welcher Leitung der Tiefenmesser hängt?‘“ Bei „Direkt ans Pult“ mitten im Prolog nur noch fehlende Informationen ausgeben. Nach „Tauchgang beginnen“, zweimal `weiter` und anschließend `start` erscheinen aktuell die lange und die kurze Einführung hintereinander, einschließlich sechs Empfangszeilen. Beim Zurückblättern die gewählte Seite zeigen, ohne sie als neues Ereignis an den Verlauf anzuhängen.

## 3. Station 1 - Zweiter Halt

[inhalt.js](lehrkraft/inhalt.js), Zeilen 90–99 und 162–178, [app.js](src/app.js) bei `task`, `comparison`, `hideOnce`, `success` und `display`, [game.js](src/game.js) bei `facts` und `judge`.

**Was der bisherigen Fassung fehlt.** Die Zahlen 14 bis 18 sind die Nummern von Kamerabildern. Warum in einer Tabelle mit Messwerten überhaupt Bilder auftauchen, bleibt offen. Das Fahrtenbuch steht getrennt darunter. Man muss selbst erraten, dass jeder der fünf Einträge genau zu einer Spalte gehört. Jonas Frage verlangt nur die Leitung, die Eingabe erfordert zusätzlich eine Tiefe. Ausgerechnet die 18 im Beispiel kann wie die gesuchte Tiefe zum letzten Bild wirken.

### Entwurf für den Spielbildschirm

#### Zweiter Halt

Jona drückt auf „Tiefe halten“. Auf dem Pult blinken zwei leere Felder.

**Kanal des Tiefenmessers** `___`

**Tiefe halten bei** `___ m`

„Beim zweiten Halt kam der Fels runter. Genau auf der Höhe müssen wir bleiben. Wenn SOMA beim Seitwärtsfahren absackt, bleibt die Kufe am Gitter hängen.“

Jona öffnet die Liste der Messgeräte. „Hier stand doch eben noch ‚Tiefenmesser‘. Jetzt hab ich nur noch A, B, C und D.“

**Euer Auftrag**

Eine der vier Leitungen überträgt die Tiefe in Metern. Am Pult heißen diese Leitungen Kanal A, B, C und D.

**Welcher Kanal gehört zum Tiefenmesser? Wie tief war SOMA beim zweiten Halt?**

**Bordschreiber und Fahrtenbuch**

Zu jedem Bild speichert der Bordschreiber die Messwerte aller vier Kanäle. Im Fahrtenbuch steht, was SOMA zu diesem Zeitpunkt gemacht hat. Lest die Tabelle von oben nach unten und vergleicht die Werte in A, B, C und D mit der Fahrt. Nur eine Messreihe passt zu allen fünf Einträgen.

| Bild | Eintrag im Fahrtenbuch | A | B | C | D |
|---:|:---|---:|---:|---:|---:|
| 14 | SOMA fährt in 72 m Tiefe. | 78 | 70 | 72 | 72 |
| 15 | SOMA taucht 2 m tiefer. | 77 | 72 | 74 | 72 |
| 16 | Erster Halt. Die Tiefe bleibt gleich. | 76 | 72 | 74 | 74 |
| 17 | SOMA taucht weitere 2 m tiefer. | 76 | 74 | 76 | 76 |
| 18 | Zweiter Halt. Die Tiefe bleibt gleich. | 76 | 74 | 76 | 76 |

**Unterlagen der Werft**

- Im Schaltplan führen A und B zum Akku. C und D führen zum Messblock. Dort ist der Tiefenmesser angeschlossen.
- Beim Test in der Werft zeigte der Tiefenmesser jede Änderung sofort an, schon beim ersten Abtauchen.

**Antwort am Pult**

Gebt zuerst den Kanalbuchstaben und dann die Tiefe beim zweiten Halt ein. Drückt Enter. Für Kanal B und 35 Meter wäre das zum Beispiel `B 35 m` oder `solve B 35 m`.

---

### Hinweise und Rückmeldungen für die Umsetzung

- [ ] **P0 - Den Auftrag und die Zuordnung sichtbar machen.** Den obigen Entwurf als vollständigen Stationsbeginn verwenden. Im Prolog mit der fehlenden Beschriftung enden und die Erklärung der Kufe nur einmal erzählen. Beim Direktstart darauf achten, dass auch dort der Zusammenhang zwischen Seitwärtsfahrt und Tiefenhaltung erhalten bleibt. Beide leeren Felder sind eine Anzeige. Das Team antwortet wie bisher in einer Eingabezeile. `plan` bleibt in der Lesehilfe erreichbar.
- [ ] **P0 - Die Fahrt in einer einzigen Tabelle zeigen.** Eine Zeile pro Aufnahme, dieselbe Zeile für den Eintrag im Fahrtenbuch und die vier Messwerte. Die Bildnummer und die Kanalbuchstaben auch auf kleinen Bildschirmen lesbar halten. Die Zeilen für Bildschirm, `daten` und `get` aus denselben Messreihen erzeugen. Intern verwenden `judge` und `facts` bislang Kanalzeilen und die letzte Spaltenüberschrift als Bildnummer. Entweder nur die Darstellung drehen oder beide Zugriffe mit anpassen. Die Erwartung `solve B 18 m` in [tests/browser.js](tests/browser.js) durch das neue Beispiel ersetzen.
- [ ] **P1 - Die beiden Lösungswege erhalten.** Über das Fahrtenbuch lassen sich die fünf Tiefen bestimmen. Der Schaltplan und das Prüfprotokoll erlauben eine zweite, unabhängige Prüfung. Die Werftunterlagen nach der Tabelle zugänglich lassen. Keine zusätzliche Tiefenspalte ausfüllen und keinen Kanal hervorheben.

| Hilfe | Vorgeschlagener Wortlaut |
|---|---|
| Hinweis 1 | „Bei Bild 14 kennt ihr die Tiefe schon. Welche Kanäle kommen da überhaupt infrage?“ |
| Hinweis 2 | „Wenn SOMA abtaucht, wird die Zahl auf dem Tiefenmesser größer. Was muss mit ihr beim Halt passieren?“ |
| Hinweis 3 | „Schreibt für Bild 14 die 72 auf. Addiert für Bild 15 zwei Meter. Bei Bild 16 bleibt die Tiefe gleich. Wie geht die Reihe weiter?“ |
| Anderer Weg | „Welche Kanäle führen laut Schaltplan zum Messblock? Vergleicht ihre Werte bei Bild 14 und 15 mit dem Test der Werft.“ |

- [ ] **P1 - Fehler auf den konkreten Versuch beziehen.** Bei einem einzelnen Buchstaben „Welche Tiefe zeigt dieser Kanal beim zweiten Halt? Gebt beides zusammen ein.“ Bei einer einzelnen Zahl „Auf welchem Kanal habt ihr diese Tiefe abgelesen? Schreibt seinen Buchstaben davor.“ Bei `A 76` „Der letzte Wert passt. Vergleicht auch den Anfang der Fahrt bei Bild 14.“ Bei `D 76` „Bei Bild 15 ist SOMA schon tiefer. Wann ändert sich der Wert auf D?“ Bei richtigem Kanal und falscher Tiefe „Lest auf diesem Kanal den Wert in der Zeile ‚Zweiter Halt‘ ab.“
- [ ] **P1 - Den Erfolg zeigen und den nächsten Fund vorbereiten.** Erst nach der richtigen Eingabe füllt sich die Anzeige. „Tiefenhaltung aktiv - Kanal C - 76 m“ und „Bordschreiber - zweiter Halt - Bild 18“. Die Bildnummer im Beleg für Station 2 aufbewahren. Jona nimmt die Hand vom Regler. Die Linie bleibt waagerecht. „Da unten im Empfang steht auch eine 76. Blendet mal die Tiefenanzeige bei euch aus. Die Automatik läuft weiter.“ Schalter „Tiefenanzeige am Ersatzpult ausblenden“. Bei ausgeschalteter Kopie die neue Empfangszeile und den Status „Tiefenhaltung aktiv“ zeigen. Erst jetzt „Da ist sie schon wieder. Wer schickt uns denn da was?“ Die Herkunft und die Deutung bis zum Lotsenfunk offenlassen.
- [ ] **P1 - Die Beobachtung auch bei direkter Eingabe schützen.** `open 2` und `open 3` können die Kopie automatisch ausblenden. Bei diesem Weg das Ausblenden als kurze Pultmeldung kenntlich machen. Beim erneuten Einblenden keine neue Entdeckung erzählen.

**Abnahme.** Vor dem ersten Versuch soll ein Team sagen können, wozu Jona zwei Angaben braucht, was „Bild 15“ bedeutet und welche Einträge beim ersten Halt zusammengehören. Die Lösung bleibt `C 76 m`. A, C und D enden mit 76. Nur C folgt über alle fünf Bilder der Reihe 72, 74, 74, 76, 76. Die Bildnummer 18 gehört zum Beleg für die Kameraaufgabe und wird hier noch nicht als Eingabe verlangt.

## 4. Die beiden Wege über Kamera und Archiv

[inhalt.js](lehrkraft/inhalt.js), Zeilen 101–124 und 174–210, [app.js](src/app.js) bei `success`, `source`, `resume` und `solve`.

- [ ] **P1 - Vor der Wahl beide Spuren greifbar machen.** Der Zettel in der Schublade bleibt. „Neben dem Empfänger blinkt die Nummer des letzten Halts. Jona zieht die Schublade auf. Auf der Innenseite klebt die Liste der alten Messfahrten. ‚Im August sind wir da schon mal durch. Wenn ich den Pfosten wiederfinde, weiß ich, wo die Gitter anfangen.‘“ Die Gruppe entscheidet zwischen „Kamerapaket lesen“ und „Vergleichsfilm suchen“. Beide Wege müssen ohne Vorwissen aus der jeweils anderen Aufgabe beginnen können.

| Reihenfolge | Nach dem ersten Fund | Nach dem zweiten Fund, vor der gemeinsamen Szene |
|---|---|---|
| 1 → 2 → 3 | Im Heckbild gibt der Sand kurz den schiefen mittleren Pfosten frei. Jona erkennt ihn und sucht den passenden Augustfilm. | Aktuell folgt auf die Archivzeile „… den gerade zu kriegen“, ohne dass hier der Archivausschnitt erscheint. Den Pfosten kurz zeigen oder im Satz benennen. „Auf dem Augustbild steht der mittlere Pfosten genauso schief.“ |
| 1 → 3 → 2 | Der Ausschnitt mit Datum und schiefem Pfosten ist zu sehen. Jona erinnert sich an die Flut. „Welche Kamera liefert uns heute den Blick auf die Gitter?“ Das lenkt zur Paketliste. | Aktuell folgt auf die entschlüsselte Kennung sofort das Bilderpaar. „Der Sand reißt kurz auf. In der Mitte steht derselbe schiefe Pfosten wie auf der Augustaufnahme.“ Dann erst beide Bilder nebeneinanderstellen. |

- [ ] **P1 - Die Erinnerung nur einmal erzählen.** „Wir haben eine halbe Stunde an dem Pfosten gezogen. Dann kam die Flut.“ Im Browser steuert `first`, ob der Archivausschnitt erscheint. In der Übersicht für die Lehrkraft steht die Bildbeschreibung immer. Für beide Fassungen dieselben Bedingungen verwenden. Auf beiden Wegen bleiben der offene Durchlass, die Wolke und die Archivkennung dem gemeinsamen Vergleich vorbehalten. `quelle 3` darf nach Fund 3 das Datum und nach beiden Funden zusätzlich die Spur zeigen.

### Station 2 - Das letzte Bordbild

[game.js](src/game.js), Zeilen 106–115, [design/meer.js](design/meer.js), Zeilen 166–184.

- [ ] **P1 - Bild und Dialog abstimmen.** „Ich seh zwei Pfosten“ passt weder zu den drei Pfosten im Sandbild noch zum späteren mittleren Pfosten. Im Terminal erscheint das Bild erst später. Den trockenen Ton behalten. „Ich seh Pfosten im Sand. Wenn ich ranzoome, seh ich dickere Pfosten.“ Den Bildausschnitt auch hier zeigen oder den Satz ausdrücklich Jonas Monitor zuordnen.
- [ ] **P0 - Bildnummer und Quelle zum Auswahlkriterium machen.** „Zu jedem Bild schickt SOMA zwei Kürzel mit. Das erste nennt die Kamera, das zweite die Bildspur. Im Empfänger liegen auch Pakete der Werftprobe.“ Auftrag „Nehmt die Bildnummer vom zweiten Halt aus dem Bordschreiber. Welche Kamera und welche Spur meldet SOMA für dieses Bild?“ „Vier Buchstaben für die Kamera, zwei für die Spur.“ `SW` und `FB` als Kennungen behandeln. Aus dem Grauton lässt sich die Quelle nicht erkennen.
- [ ] **P1 - Bestätigen, was nun läuft.** Auf `HECK SW` folgt die vorhandene Empfängerzeile, dann „Die Kennung bleibt stehen. Im Bild dahinter treibt der Sand weiter.“ So wird klar, dass das Paket die laufende Spur identifiziert. Bei `HECK FB` „In den Borddaten gehört diese Spur zu Bild 17. Welche Nummer trägt der zweite Halt?“ Bei `HOCH TV` „Das ist die Werftprobe. Wer hat das andere Paket mit derselben Bildnummer geschickt?“
- [ ] **P2 - Hilfen aufeinander aufbauen.** Die doppelte Bildnummer in Hinweis 1 und das Nachschlagen der ersten Zahl in Hinweis 3 behalten. In Hinweis 2 „Die letzten zwei Zahlen gehören zur Spur. Jede steht für einen eigenen Buchstaben.“ Für den alternativen Weg die Werftprobe ausdrücklich der Testzeile zuordnen. „Vergleicht Test und Bord Zahl für Zahl. Geht von jedem Buchstaben in HOCH TV um diesen Abstand vor oder zurück.“

### Station 3 - Die Aufnahme vom letzten Sommer

[game.js](src/game.js), Zeilen 22–47 und 116–129, [instruments.js](src/instruments.js), Zeilen 197–215.

- [ ] **P1 - Die zwei Filme sprachlich auseinanderhalten.** Vor Jonas Reaktion die vorhandene Verzeichniszeile „RIFF / Nachtwache / Aufnahme vollständig - schreibgeschützt“ auch beim Fortsetzen bewahren. „Alles drauf.“ Jona atmet aus. „Bis der Nachtfilm hier oben ist, sitzen wir noch Tage hier.“ Danach „Die kurze Fahrt vom August liegt in vier Fassungen auf dem Schiff. SOMAs Bordcomputer kann den alten Weg mit Karte und heutigem Sonarbild vergleichen. Dafür braucht er alle drei Dateien unten auf dem Laufwerk.“ Der Nachtfilm bleibt geschützt.
- [ ] **P0 - Die Ausgangsbelegung unmissverständlich machen.** „998 GB sind bereits belegt, einschließlich der Riffaufnahme. Karte und Sonarbild kommen noch dazu. Danach ist Platz für höchstens einen Vergleichsfilm.“ Tabellenköpfe „Schon belegt“, „Karte zusätzlich“, „Sonar zusätzlich“. Auftrag „Welche Fassung mit der größten Bildbreite passt zusammen mit Karte und Sonarbild noch aufs Laufwerk? Wie viel Platz bleibt danach frei? Gebt die Einheit an.“ Gleiche Dauer und gleicher Ausschnitt bleiben über der Filmtabelle stehen.
- [ ] **P0 - Die Vorschau als Probe lesbar machen.** Bei B und D wird „frei“ durchgestrichen. Als Text bleibt „frei“ erhalten. „Kapazität überschritten“ für negative Reste, „Laufwerk voll“ für genau null und „Platz übrig“ für positive Reste ausgeben. Den genauen Rest weiterhin berechnen lassen. `vorschau D` als einzelnes hervorgehobenes Beispiel durch „Vorschau A bis D“ ersetzen. „Ohne Film“ entfernt die Auswahl, die beiden Pflichtdateien bleiben eingerechnet.
- [ ] **P1 - Die Rechnung fair rückmelden.** Bei `A 100 MB` stimmt die Rechnung. „A passt. Gibt es eine breitere Fassung, die ebenfalls passt?“ Bei `C 1040 MB` „Habt ihr Karte und Sonarbild mitgerechnet?“ Bei `D 40 MB` die bestehende MiB-Rückfrage beibehalten. Bei fehlender Einheit „Wie viel bleibt frei? Schreibt die Einheit hinter die Zahl.“ Für `Mb` den Hinweis auf Bit und Byte behalten.
- [ ] **P2 - Die vier Hilfen staffeln.** Pflichtdateien identifizieren, Einheiten über Byte vergleichen, mit 1000 GB beginnen, alternativ nach absteigender Bildbreite prüfen. Im letzten Hinweis „unter der Kapazität“ zu „höchstens so groß wie die Kapazität“ ändern. Die Umrechnungstafel reicht aus.
- [ ] **P1 - Den Nutzen des Ladens zeigen.** Nach der Bestätigung „Karte, Sonarbild und Film C geladen. 40 MB frei.“ Die Archivzeile mit Datum und den schiefen Pfosten anschließen. Die Karte unter „Bauplan“ als „Fahrspur vom August“ bezeichnen. Die Seitenansicht belegt, wo die Station liegt. Der heutige freie Durchlass bleibt unbekannt.

## 5. Station 4 - Die Hand am Hebel und die Beschriftung

[inhalt.js](lehrkraft/inhalt.js), Zeilen 125–136 und 211–229, [app.js](src/app.js) bei `pair`, `advance`, `markLive` und `applied`, [instruments.js](src/instruments.js), Zeilen 87–133, [game.js](src/game.js), Zeilen 130–138.

### Erst den Irrtum entstehen lassen

- [ ] **P1 - Die Pause vor dem zweiten Blick erhalten.** Erst wenn beide Funde vorliegen, die zwei grauen Bilder zeigen. „Rechts zwischen den …“ mit der Hand am Hebel stehen lassen. „Rechts“ meint hier die Seite im Bild. Den nächsten Satz erst nach „Weiterlesen“ oder dem bewussten Öffnen der Beschriftung ausgeben. Die erste Bildunterschrift darf den freien Durchlass und die helle Wolke nennen. Wiederholung, Aufnahmedatum und Felsblock gehören noch nicht hinein.
- [ ] **P1 - Die Wiederholung erkennbar machen.** `film.svg` ist ein Standbild. „Die Wolke zieht noch einmal am selben Pfosten vorbei“ behauptet einen Zeitverlauf, den das Bild allein nicht zeigt. In zwei Beobachtungen erzählen. „Eine helle Sandwolke streift den rechten Pfosten.“ Nach der Pause „Die Wolke verschwindet. Ein paar Sekunden später schiebt sich dieselbe helle Spitze wieder am Pfosten vorbei.“ Der Text muss bei „Nur Instrumente“ dieselbe Beobachtung erlauben.
- [ ] **P0 - Beide Belege direkt erreichbar machen.** Unter dem Bildpaar „Empfänger“ und „Kartenarchiv“ mit Stationsnummer nennen. Auf Abruf nebeneinander oder nacheinander „Empfänger - Bild 18 - Bord - HECK SW“ und „Kartenarchiv - 14. August, Vorjahr - Film C - HECK FB“. Die zweite Spur kam auch in Bild 17 vor. „Bild 17 zeigt die vorige Einstellung der Bordkamera. Eine Spur kann in Aufnahmen verschiedener Fahrten vorkommen.“ So kann die Gruppe die heutige Zuordnung belegen.

### Dann die Anzeige ändern

- [ ] **P1 - Den Schritt zur Webwerkstatt begründen.** Am Umschalter „Jona tippt auf die Taste. Die Bilder tauschen die Plätze. ‚Wenn ich wieder umschalte, muss ich sofort sehen, welches von unten kommt.‘“ Als Pultmeldung „Die Beschriftung gehört zur Bildspur und wandert beim Umschalten mit. Ihr könnt die beiden HTML-Zeilen und eine CSS-Regel ändern.“ Falls das Tauschen hier nur beschrieben wird, den tatsächlichen sichtbaren Tausch nach der Freigabe zur Probe nutzen.
- [ ] **P0 - Den vollständigen Auftrag ins Terminal stellen.** „Macht die Kennung des Livebilds zur einzigen Hauptüberschrift. Ihre Schrift soll orange sein. Die Archivkennung bleibt ein Absatz mit weißer Schrift. Beide Hintergründe bleiben dunkel.“ Darunter „Im Entwurf steht zuerst HECK FB, dann HECK SW. Wählt jeweils Element und Klasse. Danach folgen Selektor und Eigenschaft.“ In den Feldern „Element für HECK FB“ und „Element für HECK SW“ auch sichtbar von den Klassen unterscheiden.
- [ ] **P0 - Die Vorschau wahrheitsgemäß beschriften.** Unter jeder Regel steht zurzeit „✓ Treffer“, selbst wenn `.still` bei zwei Klassen `licht` keine Zeile trifft. Tatsächliche Anzahl ausgeben, etwa „Selektor trifft 0 von 2 Zeilen“. An der jeweiligen Zeile „ausgewählt“ oder „nicht ausgewählt“ und „Schrift orange“, „Hintergrund orange“ oder „Schrift weiß“. Das Häkchen darf keine bestandene Prüfung vortäuschen. „Vorschau ohne CSS“ präzisieren zu „Farbregel ausblenden“. Die Regel wird weiter geprüft.
- [ ] **P1 - Erkenntnis und technische Freigabe trennen.** Bei `p licht h1 licht .licht color` sagt Jona zu Recht schon „Das war letzten Sommer“, danach meldet das Pult einen Fehler. Die Quellenzuordnung ist gelungen, die Regel trifft beide Texte. Jonas Rückzug vom Hebel einmalig behalten. Das verspätete „Schreibt mir die laufende Kamera groß drüber“ streichen, wenn die Überschrift schon steht. Dann gezielt „Die Überschrift sitzt über dem Livebild. Eure Regel färbt auch die Archivkennung.“ Bei einer nachträglichen Änderung den aktuellen Entwurf prüfen, ohne Jonas Erkenntnis zu wiederholen.
- [ ] **P2 - Hilfen und Fehlversuche.** Hinweis 1 nennt die beiden Quellen. Hinweis 2 „Blendet die Farbregel aus. Welche Kennung ist immer noch groß?“ Hinweis 3 und der alternative Weg über den Elementtyp bleiben. Bei falscher Zuordnung „Vergleicht die Überschrift mit dem letzten Bordpaket.“ Bei korrekter Zuordnung und falscher Eigenschaft „Die Regel färbt die Fläche. Welche Eigenschaft ändert die Schrift?“ Alle vier Lösungen über `h1` und beide Klassenlösungen zulassen.
- [ ] **P1 - Die Folge der Reparatur ausspielen.** Die Beschriftungen mit den Bildern tauschen. „Jona schaltet um. Die orange Überschrift wandert mit dem Sand auf die andere Seite. Für einen Augenblick blitzt es darin auf wie in Idas Kreis. Gleich daneben leuchten weitere Punkte auf. Eine schnurgerade Reihe. ‚Da. Könnt ihr das größer machen?‘“ „Gut, dass ich euch gefragt hab“ kann entfallen.

## 6. Station 5 - Löcher im Bild

[inhalt.js](lehrkraft/inhalt.js), Zeilen 138–148, 230–241 und 267–268, [instruments.js](src/instruments.js), Zeilen 162–196, [game.js](src/game.js), Zeilen 139–153, [design/meer.js](design/meer.js), Zeilen 183 und 219–222.

- [ ] **P0 - Fehlende Bildpunkte und ausgeschaltete Lampen unterscheiden.** In der kleinen Tafel werden `?` und `0` in derselben Farbe gezeichnet. Dadurch wirkt ein fehlender Wert wie eine Beobachtung. In der Vergrößerung die Fragezeichen erhalten, im kleinen Ausschnitt Lücken anders markieren oder den Ausschnitt ausdrücklich als unvollständig kennzeichnen. „Die Tafel leuchtet. In der Bildkopie fehlen uns einzelne Punkte.“ Keine Reparatur an den Lampen erzählen.
- [ ] **P1 - Den Zweck vor der Rechnung nennen.** „An den Gittern hängen Lotsenbojen. Die messen, wo noch ein Boot durchpasst.“ Jona vergrößert die Aufnahme. „In der vierten Zeile steht, welche Boje wir vor uns haben. Wenn ich die Kopie noch mal hole, fehlen genau dieselben Punkte.“ „Werftplan“ als Quelle für Spiegelachse, Sollsummen und Lage der Kennung nennen.
- [ ] **P0 - Raster und Texteingabe erklären.** „Ergänzt nur die Fragezeichen. Lest danach die ganze vierte Zeile von links nach rechts. Meldet alle acht Bits, auch die Nullen am Anfang, und denselben Wert als zwei Hexziffern.“ Unter dem Raster „Je Spalte fehlt ein Punkt. Im Textentwurf steht jede Stelle für eine Spalte.“ Die Eingabe verteilt die Bits auf Lücken in Zeile 2 und 4. Wer zeilenweise alle Fragezeichen abschreibt, erhält eine andere Folge.
- [ ] **P1 - Fehlversuche lokalisieren.** `0110 1101 6D` stimmt als Zahlenpaar, widerspricht aber in Spalte 2 der fest vorgegebenen Null in Zeile 4. „Vergleicht in Spalte 2 die Punkte über und unter der Mittelzeile.“ Bei vollständig ausgefülltem Raster ohne Hexwert „Die acht Bits sind da. Es fehlen noch die beiden Hexziffern.“ Die vorhandene Meldung mit Zeile und Spalte bei offener Lücke behalten.
- [ ] **P2 - Beide Wege gleichwertig lassen.** Hinweis 1 zum Zählen der Lücken und Hinweis 2 mit dem Lineal bleiben. Hinweis 3 am fremden Beispiel vervollständigen. „Bei 1010 zählen 8 und 2. Sucht den Wert 10 in der Hex-Tafel.“ Als anderen Weg mit den Spaltensummen beginnen. „Zieht von der Sollsumme die sichtbaren Einsen ab. Welcher Wert fehlt in dieser Spalte?“ Erst bei Bedarf die Umrechnung des ganzen Bytes erläutern.
- [ ] **P1 - Die doppelte Kennung sichtbar auflösen.** Jonas „Moment. Die steht hier zweimal“ erhalten. Danach erst die Seitenansicht. Die Textlegende benennt bisher nur Orte und Tiefen. Ergänzen „An der Messstation steht auf beiden Bojen 2D, in der Nachbarhöhle auf beiden 53. Die oberen hängen auf 72 m, die unteren auf 76 m.“ Bei „Nur Instrumente“ dieselben Angaben nach der Lösung bereitstellen. „Vier Meter Unterschied. Oben passt vielleicht noch ein Boot durch, während unten schon Geröll liegt.“ Die Gruppe muss die eigene Tiefe wieder aus dem Bordschreiber holen.

## 7. Station 6 - Das Echo der 76

[inhalt.js](lehrkraft/inhalt.js), Zeilen 149–160 und 242–259, [app.js](src/app.js) bei `review`, `buoy`, `solve` und `dispatch`, [instruments.js](src/instruments.js), Zeilen 216–265, [game.js](src/game.js), Zeilen 58–78 und 154–168.

**Befund.** Beide Zahlen 76 stehen in derselben richtigen Zeile, haben aber verschiedene Bedeutungen. Zwei Zeilen enden auf 76. Zwei tragen die Kennung 2D. Die Tabelle enthält Meldungen aus zwei Höhlen, obwohl sie „Lotsenanlage - Messstation“ heißt. Das Bild der Tafel liefert die Kennung, die Torleiste liefert das Echo. Bei der derzeitigen Textmenge kann man diese beiden Bitfolgen leicht verwechseln.

- [ ] **P0 - Die Frage an die tatsächliche Entscheidung anpassen.** „An welchem Pfosten kommen wir dann vorbei?“ verlangt einen Pfosten, obwohl die Eingabe Bildzeichen, Hebel und Echo prüft. „Jona legt den Bleistift auf den Plan. Die Spitze zeigt zum Bug. ‚So rum sitzt mein Hebel. Ihr schaut hinten raus. Wenn ihr mir links sagt, weiß ich noch nicht, ob ihr das Bild meint oder meine Hand.‘“ Auftrag „Wählt die Meldung für SOMA. Gebt die freie Seite im Heckbild als L oder R an, dann die Richtung für Jonas Hebel und zuletzt das Echo als zwei Hexziffern.“
- [ ] **P0 - Die vier nötigen Angaben direkt an die passenden Instrumente setzen.** Die zusammenhängenden Absätze auflösen. Das Nahfenster mit „EMPFANG“ kennzeichnen und die Tabelle „Meldungsspeicher - Messstation und Nachbarhöhle“ nennen. Die bisherigen Werte und Spaltenüberschriften bleiben.

| Am Pult | Vorgeschlagener Text |
|---|---|
| Über den vier Zeilen | „Eine Adresse besteht aus der Kennung auf der Leuchttafel und der Tiefe der Boje. Markiert eine Zeile. Im Terminal geht das mit `boje`, der Kennung und der Tiefe in Metern.“ |
| Neben EMPFANG | „Die Nahantenne empfängt von der Boje vor der Heckkamera nur das letzte Feld. Im Speicher stehen die vollständigen Meldungen beider Höhlen.“ |
| Am Plan | „Der Lotse schaut wie die Heckkamera zum Meer. Seine Meldung nennt den freien Durchlass im Bild. Jonas Hebel gilt für den Blick zum Bug.“ |
| An der Torleiste | „Auf jeder Höhe hat das Tor eine eigene Leiste mit acht Lampen. In der Tabelle steht das Muster von innen. Der Empfänger außen liest dieselben Lampen von seiner Seite aus, ebenfalls von links nach rechts. Oben bleibt oben. Erst wenn SOMA das passende Echo zurückschickt, hebt sich das Gitter.“ |

- [ ] **P0 - Zwei Richtungen eindeutig beschriften.** „← Hebel rechts“ ist geometrisch richtig, wirkt aber wie eine widersprüchliche Anweisung. Aus dem gewählten Entwurf zwei Angaben erzeugen, etwa „Hebel am Pult rechts“ und „Bewegung im Heckbild nach links ←“. Im Prüfentwurf daneben das selbst gewählte Bildzeichen sichtbar lassen. Der Pfeil zeigt die Folge der Eingabe, keine Bestätigung der Lösung. Die Beschriftung „Bildzeichen“ zu „Freie Seite im Heckbild (L/R)“, „Echo“ zu „Echo der Torleiste (Hex)“ erweitern.
- [ ] **P1 - Die Werftprobe eindeutig machen.** Bei „innen 0011 - außen 1100“ führen auch das Umkehren aller Lampenzustände und der Tausch der beiden Hälften zufällig zum selben Ergebnis. Ein kurzes Beispiel wie „innen 0100 - außen 0010“ trennt diese Deutungen. Das Originalmuster des Rätsels bleibt unverändert. In der Bildlegende „Die innere Lampe 1 ist von außen die achte“ schreiben. Die Zählung beginnt auf beiden Seiten links.
- [ ] **P1 - Hinweise nach Denkaufgabe gliedern.** Hinweis 1 „Welche Meldungen tragen eure Kennung? Welche Tiefe steht im Bordschreiber?“ Hinweis 2 „Neben welcher Zahl steht eine Einheit? Für welche braucht ihr ASCII?“ Hinweis 3 behält den Stift mit der Spitze zum Bug. „Zeigt zuerst mit dem Finger im Heckbild zum freien Durchlass. Dreht euch zum Bug. Auf welcher Seite liegt der Durchlass jetzt?“ Für den anderen Weg „Nehmt eine Hebelrichtung an. Welches Bildzeichen müsste dazu passen? Prüft, ob es dazu eine Meldung an eurer Adresse gibt.“ Den bisherigen letzten Satz zum Drehen des Lampenstreifens als Hilfe am Tor anbieten. Die vier abrufbaren Hinweise bleiben erhalten.
- [ ] **P0 - Wählen, prüfen und senden unterscheiden.** „Enter zeigt den Kursentwurf. Mit `ändern` geht ihr zurück. Erst `senden` übermittelt den Kurs an Jona.“ Die Überschrift „Kursentwurf“ und der unveränderte Funkspruch „Ich hab die Hand am Hebel. Gebt mir ein Zeichen“ passen zusammen. Erst nach erfolgreichem Senden „Echo empfangen“ und die Reaktion des Gitters. Weder beim Öffnen noch beim Fortsetzen des Entwurfs eine Freigabe behaupten.
- [ ] **P1 - Fehlermeldungen an die prüfbare Ursache binden.** Derzeit deckt „Keine Freigabe. SOMA hält die Position“ unter anderem eine falsche Adresse und ein falsches Bildzeichen ab. Die Positionsmeldung erhalten. Die nächste Prüfung kurz nennen, ohne die richtige Kombination vorzusagen.

| Eingabe oder Versuch | Zusätzliche Rückmeldung |
|---|---|
| Keine Zeile markiert | „Wählt zuerst eine Meldung aus dem Speicher. Die Adresse besteht aus Kennung und Tiefe.“ Schon vor der Vorschau anzeigen. |
| Fremde Kennung oder andere Tiefe | „Vergleicht die markierte Zeile mit der Leuchttafel und dem Bordschreiber.“ |
| Richtige Adresse, falsches Bildzeichen | „Prüft das letzte Feld der markierten Zeile mit der ASCII-Tafel.“ |
| `L links AC` bei richtiger Adresse | „Der Schubpfeil im Heckbild zeigt vom gewählten Durchlass weg. Schaut noch einmal in Richtung Bug.“ |
| `L rechts 35` | „Dieses Muster liest man von innen. Wo sitzt der Empfänger?“ |
| `L rechts CA` | „Ihr habt jeden Viererblock für sich gespiegelt. Wo liegt die erste Lampe, wenn ihr die ganze Leiste umdreht?“ |
| `L rechts B4` | „Das ist die gespiegelte Bojenkennung. Das Echo kommt von der Torleiste.“ |

## 8. Ausfahrt, Auftauchen und Idas Film

[inhalt.js](lehrkraft/inhalt.js), Zeilen 55–87 und 253–257, [app.js](src/app.js) bei `surface`, `frame`, `balance` und `advance`.

- [ ] **P1 - Bildseite und Hebel in der Bewegung auflösen.** „Das linke Gitter ruckt. Ein Büschel Tang fährt an der untersten Strebe mit nach oben. Jona drückt den Hebel nach rechts. Im Heckbild rückt die offene Durchfahrt in die Mitte. ‚Jetzt rückwärts.‘“ Das setzt die Kursvorschau sichtbar fort. Erst bei der Ausfahrt den Block zwischen den rechten Streben zeigen. Der Block erklärt Jonas abgebrochenen Satz vom Bildvergleich. Hier genügt der Anblick.
- [ ] **P1 - Den Sprung an die Oberfläche glätten.** Zwischen Tang und Morgenlicht „Hinter dem Rahmen wird das Wasser klar. Jona lässt SOMA aufsteigen.“ Den Pfiff an der Reling und die gelbe Nase als Gegenstück zur Funkprobe bewahren. „Riffaufnahme verfügbar“ erst zeigen, wenn das Team den Bordcomputer ausliest. Beim Auftauchen passt „SOMA an der Oberfläche“. Der Tauchgang gilt hier als geschafft, der Film bleibt frei zugänglich.
- [ ] **P1 - Erklären, warum der Kreis auch im Film auftaucht.** Ida hat ihn auf den Monitor gemalt. „Eine halbe Stunde später hängt SOMA im Kran. Jona schiebt das erste Bild der Nachtaufnahme genau unter Idas Kreis auf dem Schirm.“ Den rollenden Stift behalten. Das macht den Vergleich mit dem Foto möglich.
- [ ] **P1 - Idas Beobachtung erst im zweiten Bild neu deuten.** Der Text „Im zweiten leuchtet es ein Stück weiter rechts“ setzt die Bewegung kurz als Tatsache. In „Nur Instrumente“ verrät die Bildbeschreibung zuvor bereits beide Lichter. Vorschlag für die Szene „Ein Licht geht ein Stück weiter rechts an. ‚Da!‘ Jona beugt sich vor. ‚Wartet. Der erste Punkt ist ja noch da.‘“ Die genaue Beschreibung beider Punkte unmittelbar mit dieser Entdeckung ausgeben. Den einzelnen Punkt oben rechts in allen drei Beschreibungen an derselben Stelle belassen.
- [ ] **P2 - Den Schluss stehen lassen.** Die blaue Linie wächst über das Riff. Die Bilder belegen weder eine bestimmte Tierart noch die Ursache des festen Punkts am Bildrand. Jonas Anruf bei Ida und „Ich muss den Kreis größer machen“ sind der Schluss. Bilanz und Bericht erst auf Wunsch öffnen. In der Bilanz unter „Zweimal 76“ nur die Zeilen mit 76 m und ASCII 76 vergleichen. „Links im Heckbild - Hebel nach rechts“ separat darunter setzen. Der Pfeil ist kein dritter Messwert.

## 9. Übrige Ausgaben und Wiedereinstieg

[app.js](src/app.js) bei `warning`, `resume`, `help`, `navigation`, `exportText`, `edit` und `dispatch`, [game.js](src/game.js) bei `judge` und [README.md](README.md) unter „Bedienung“.

- [ ] **P0 - Beim Fortsetzen die entscheidenden Beobachtungen wiederherstellen.** Nach `1 → 3` und Neuladen enthält der Verlauf den erfolgreichen Augustfilm und die Erinnerung an die Flut. Der Verzeichniseintrag zur Nachtaufnahme fehlt. Auch nach späterem Neuladen am Hebel fehlt er. Bei gelöster Station 3 eine knappe Meldung „Riffaufnahme vollständig und geschützt“ wiederherstellen. Bei gelöster Station 2 die bestätigte Blickrichtung sichern. In der Kursvorschau nach einem Neustart die Torregel beim Plan erreichbar halten. Keine verworfenen Versuche oder privaten Notizen in den Verlauf übernehmen.
- [ ] **P1 - Die gerade erreichte Szene erhalten.** Nach dem ersten der beiden Funde nur den passenden Übergang rekonstruieren. Vor dem zweiten Blick die Wiederholung der Wolke aussparen. Nach einer erkannten Liveüberschrift beim Neuladen keine schon erfüllte Bitte aussprechen. Beim Öffnen gelöster Aufgaben bereits am Anfang „Probelauf - der erste Befund bleibt gespeichert“ anzeigen. Aktuell wirkt `open 3` nach der Bilanz wie ein Rücksprung in den laufenden Notfall. Die bisherige Bestätigung am Ende kürzen.
- [ ] **P1 - Befehle und Hilfe angleichen.** `help` öffnet die Bedienung, `hilfe` die Rätselhinweise. Die zwei Einstiege so benennen. „help zeigt alle Befehle“ ist zu weit gefasst. In der Liste fehlen unter anderem `neu`, `undo`, `funk`, `tools` und `resume`. Fehlende Einträge ergänzen und bei `help` mit unbekanntem Suchwort die verfügbare Liste anbieten. Bei `neu` in Station 4 „Ausgangsentwurf wiederherstellen“ schreiben. Der Befehl stellt die beiden Absätze wieder her. „Entwurf leeren“ verspricht dort leere Felder.
- [ ] **P1 - Gesperrte Aktionen erklären.** Bei einem verfrühten `open 4` „Für den Vergleich fehlen noch …“ mit den tatsächlich fehlenden Quellen. Im wartenden Kurs „Mit `ändern` zurück zum Entwurf oder mit `senden` an Jona.“ Während des Bildvergleichs „Erst beide Bilder vergleichen“ direkt bei „Funde“. Bei einer unbekannten Adresse „Zu dieser Kennung und Tiefe gibt es keine Zeile im Speicher.“ Bei falschem Format ein Beispiel mit anderen Werten zeigen. In der Webwerkstatt stattdessen das erste fehlende oder ungültige Feld benennen. „Eingabe nicht lesbar. Erwartet wird 8 Bits und 2 Hexziffern“ vermeiden.
- [ ] **P2 - Glossar auf die tatsächlichen Wörter abstimmen.** „Boot“, „Daten“, „ASCII“, „Speicher“, „HTML“, „CSS“, „Binär“ und „Hex“ tragen die Erklärungen. Den Sonarsatz von „Auflösung“ trennen. „Spur“ bei der Kamera, „Kufe“ beim Boot sowie „Adresse“ und „Echo“ im Lotsenfunk kurz erklären. Unter „Lotse“ die Funktion der automatischen Lotsenanlage beschreiben, damit die Pfeilbeschriftung keine zusätzliche Person in der Höhle nahelegt.
- [ ] **P1 - Bordbuch und Bericht sauber zuordnen.** `log 2` vor der Freigabe öffnet derzeit die Notiz der aktiven Station. Bei expliziter Nummer den ausgewählten Eintrag öffnen oder „Zu dieser Station liegt noch kein Befund vor“ melden. `log` ohne Nummer bleibt bei der aktuellen Station. „Bericht“ als Feldbezeichnung im Bericht verwenden. Den freiwilligen Schreibbereich frei von Aufgaben und Musterantworten lassen. Beim Export die Befunde nach Station nummerieren und die Quellenbezeichnungen mit den Rätselkarten abgleichen. Wer zuerst das Archiv löst, soll die nummerierte Liste als Stationsübersicht erkennen können.
- [ ] **P1 - Echte Systemmeldungen klar halten.** Bei gesperrtem Speicher „Dieser Tab kann euren Spielstand nicht dauerhaft speichern. Lasst ihn offen. Ladet das Bordbuch herunter, um eure Notizen zu sichern. Den Spielstand könnt ihr daraus nicht laden.“ Bei älteren Ständen „Notizen herunterladen“ statt „Bordbuch retten“, wenn nur Notizen und Bericht übernommen werden. Bei fehlenden Dateien den gesamten entpackten Spielordner einschließlich `daten` nennen. Die exakte Bestätigung `RESET JA`, den Abbruch mit Esc, den Datenschutztext beim Funkrufzeichen und den erneuten Ladeversuch beibehalten.

## 10. Lehrkrafttexte

[Karten.md](lehrkraft/Karten.md), [Handreichung](lehrkraft/README.md) und [KONZEPT.md](KONZEPT.md).

- [ ] **P1 - Die Übergänge nach Auslösern ordnen.** „Kamera zuerst“, „Archiv zuerst“ und „Beide Bilder liegen vor“ unterscheiden. Die zweite Beobachtung zur Wolke erst nach der Pause zeigen.
- [ ] **P2 - Auswertungsfragen auf Beobachtungen begrenzen.** „Woran erkennt man, dass der Lichtpunkt im Kreis zum Riff gehört?“ setzt eine Deutung voraus. Besser „Was bleibt auf allen drei Bildern an derselben Stelle? Woran merkt ihr, dass noch ein Licht dazugekommen ist?“ Den Transfer zwischen Bildseite, Blickrichtung und Hebel beibehalten. Die Begründungsaufgabe zum Bericht bleibt in der Handreichung.
- [ ] **P1 - Gemeinsame Quellen verwenden.** Texte in `lehrkraft/inhalt.js`, Ausgabezeitpunkte in `src/app.js`, Instrumentenbeschriftungen in `src/instruments.js` und Rückmeldungen in `src/game.js` ändern. Bei Änderungen die Rätselkarten und die Anleitungen abgleichen. Die Webversion neu bauen.

## 11. Prüfung und Abnahme

**Bereits geprüft.** Die Texte im ausgelieferten Spiel stimmen mit den Inhaltsquellen überein. `node --test tests/game.test.js` und `node tests/browser.js` liefen mit dem vorliegenden Stand erfolgreich. Zusätzlich habe ich in Chrome die lokale Datei bei 1366 und 390 Pixeln Breite geöffnet, beide Reihenfolgen mit Unterbrechungen durchlaufen und die Texte nach einem Neustart, beim Kursentwurf und beim Probelauf verglichen. Die Tests bestätigen die Lösungen und die technische Erreichbarkeit. Die Verständlichkeit für eine siebte Klasse bleibt in einer Unterrichtsprobe zu prüfen.

### Sollwerte nach der Überarbeitung

| Station | Kontrolle für die Redaktion |
|---|---|
| Funkprobe | Bild 1 `AN`, danach `AN AUS`. Vor `senden` darf noch korrigiert werden. |
| 1 | `C 76 m` bei Bild 18. Die ausgeblendete Kopie hat keinen Einfluss auf die Tiefenhaltung. |
| 2 | Bild 18 aus der Quelle Bord ergibt `HECK SW`. `HECK FB` aus Bild 17 und `HOCH TV` vom Prüfgerät bleiben unterscheidbare Fehlversuche. |
| 3 | 2 000 MB frei vor den Pflichtdateien, 1 000 MB danach. `C 40 MB`, `40 MB C`, `C 0,04 GB` und `C 40 000 kB` sind gleichwertig. D überschreitet den Platz um 6 632 960 B. |
| 4 | Beispielsweise `p licht h1 licht h1 color` oder `p licht h1 still .still color`. Je vier Typ- und zwei Klassenlösungen bei beiden Bildreihenfolgen. |
| 5 | Spiegelung und Spaltensummen ergeben `0010 1101`, dezimal 45, hexadezimal `2D`. Keine sichtbare Null überschreiben. |
| 6 | `boje 2D 76`. Das letzte Feld 76 bedeutet L. Die Torleiste `0011 0101` ergibt von außen `1010 1100`. `L rechts AC` oder `l steuerbord 0xac` bestätigen, dann senden. |
| Einzelauftrag | Bei Blick der Bugkamera zum Meer steht 82 für R. Der Hebel geht nach rechts. 82 entspricht `0101 0010` und `52` in Hex. |

### Nach den Änderungen erneut prüfen

- [ ] **Beide Wege** `1 → 2 → 3 → 4 → 5 → 6` und `1 → 3 → 2 → 4 → 5 → 6` mit und ohne Funkprobe, einmal mit vollständigem Einstieg und einmal mit „Direkt ans Pult“. Nach dem ersten Fund zur jeweils anderen Aufgabe wechseln und einen begonnenen Entwurf wieder aufnehmen.
- [ ] **Ohne Zusatzhilfe** bei jeder Station die Frage, benötigten früheren Quellen und Antwortform benennen können. Kleine Ansicht, 200 % Zoom, „Nur Instrumente“, hoher Kontrast, reine Tastatur und Textkopie separat prüfen.
- [ ] **Nach Unterbrechungen** bei der Tiefenkopie, nach jeweils einem Fund, vor und nach der wiederkehrenden Wolke, im fehlerhaften CSS-Entwurf, im Kursentwurf und zwischen den drei Riffbildern fortsetzen. Keine verfrühte Auflösung, keine doppelte Szene und kein selbsttätig versendeter Kurs.
- [ ] **Im Unterricht** an drei Stellen um eine kurze Erklärung bitten. Vor dem Griff zum Hebel „Welchem Bild traut ihr gerade und warum?“ Vor dem Funkspruch „Was bedeutet jede der beiden 76?“ Nach dem Telefonat „Was konnte Ida auf dem einzelnen Foto noch nicht erkennen?“ Die Antworten entscheiden, welche Sätze weiter gekürzt oder präzisiert werden müssen.
