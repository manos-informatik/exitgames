# SOMA · Konzept und Lösungsteil für die Lehrkraft

## Schluss und Ausgangslage

SOMA taucht mit dem Riffvideo auf. Die Gruppe identifiziert die richtige Boje auf der richtigen Tiefe, unterscheidet den Messwert 76 m vom ASCII-Code 76 und wechselt von der rückwärts blickenden Kamera an das nach vorn ausgerichtete Steuerpult. Erst die gespiegelte Kennung bestätigt den Funkkontakt. Das Gitter öffnet sich. Jona steuert nach rechts. Die Abschlussseite zeigt dasselbe Boot im Sonnenlicht und erlaubt sofort die Auswertung.

Ein Felssturz blockiert den ursprünglichen Rückweg des unbemannten Forschungsboots und beschädigt die Anzeige. Eine alte Bojenanlage sichert den Ausweichweg. Die wiederholte Zahl in der ersten Szene kann beim ersten Hören wie ein Tiefenwert wirken. Nach dem Kabeltest bleibt das Signal hörbar. Die Boje sendet unabhängig vom Tiefenmesser. Jona kennt die Fahrt und die Bedienung, das Team hat die Diagnosekopien am Ersatzpult. Die Teams benötigen weder Vorkenntnisse der Seefahrt noch echte Messgeräte. Der [Vorlesetext](material/Einstieg.html) und alle Daten sind fiktiv.

## Unterrichtsbezug

Reguläres sächsisches Gymnasium, Schuljahr 2026/27, Klasse 7. Grundlage ist die [amtliche Datenbank](https://www.schulportal.sachsen.de/lplandb/) mit dem [Lehrplan Gymnasium Informatik, Fassung 2022](https://www.schulportal.sachsen.de/lplandb/lehrplan/630), abgerufen am 18.12.2026. Laut Impressum gilt die Neufassung für Klasse 7 seit 01.08.2022. Die gestaffelte Einführung in höheren Jahrgängen berührt diese Klasse nicht. Für M.IT.-Gymnasien und vertiefte mathematisch-naturwissenschaftliche Ausbildung sind gesonderte Regelungen zu prüfen.

Fundstellen sind die Ziele der Klassenstufe 7 zum Darstellen, Interpretieren, Begründen und Kommunizieren sowie **Lernbereich 1 „Informationen und Daten“ (13 Unterrichtsstunden)**. Das Spiel übt einen Ausschnitt dieses Bereichs. Dezimale und binäre Präfixe, Binärdarstellung, Mediengestaltung und die Trennung von Inhalt und Gestaltung werden in einer gemeinsamen Handlung aufgegriffen. ASCII, Hexdarstellung und die konkrete HTML/CSS-Syntax dienen als angeleitete Beispiele und Vertiefungen. Sie werden hier auf Wunsch eingesetzt und sind in dieser Form keine vorausgesetzten Einzelvorgaben. Der Wahlbereich zur Binärarithmetik und Bildbearbeitungssoftware aus dem Wahlbereich Computergrafik werden nicht vorausgesetzt.

Alle Ziele sind auf beiden Routen verbindlich. Das Spiel prüft die Ergebnisse. Die Lehrkraft lässt die Begründungen zeigen oder beschreiben.

| Ziel und Fundstelle in LB 1 | Handlung | Einstieg und Vorwissen | Nachweis | Auswertungsfrage |
|---|---|---|---|---|
| Z1 · Daten und Bedeutung | Einem Messwert eine Größe zuordnen und eine zweite Deutung begründen | Tabellen, einfache Addition, Fahrtenbuch | 1 und 6, passende Zeile und beide Bedeutungen | Welche Angabe fehlt einer bloßen 76? |
| Z2 · Darstellung von Text | Zeichen aus einer Folge von Zahlen gewinnen | Alphabet, ASCII-Tafel mit Testpaar | 2 und 6, Wort und Bildseite | Was bliebe ohne Zeichentabelle oder Testpaar ungewiss? |
| Z3 · Einheiten | Kapazitäten vergleichen, SI und Binärpräfixe unterscheiden | Dezimalzahlen, Umrechnungsleiter im Material | 3, exakter Rest und größter nutzbarer Clip | Warum scheitert der Clip mit 1024 MiB? |
| Z4 · Inhalt und Gestaltung | Struktur und CSS-Treffer getrennt verändern | Elemente, Klassen und Eigenschaften am Beispiel | 4, passende Überschrift und isolierte Textfarbe | Woran erkennt man die Überschrift ohne Farbe? |
| Z5 · Binärdaten und Pixelgrafik | Ein Raster ergänzen, Bitfolge und Hexdarstellung ineinander überführen | Spiegelung, Stellenwerttafel und Beispiel | 5 und 6, Bildzeile und gespiegeltes Echo | Weshalb genügt es nicht, nur Hexziffern zu vertauschen? |

### Zeit und Routen

Schätzung für die Wiederholung am Ende der Einheit. 15 Minuten für Einstieg, Rollen und Probe, 55 für den Tauchgang und 20 für Puffer und Sicherung. Alle Schätzungen schließen Lesen, Besprechen und Rollenwechsel ein. Beide Routen brauchen bei jeweils langsamerem Ansatz 55 Minuten, auch am gemeinsam genutzten PC. Station 6 kann ab Minute 55 beginnen. Rund 39 Minuten entfallen auf die Kernhandlungen der ersten fünf Stationen, rund 10 auf das Wiederaufgreifen von Perspektive, Codierung und Größen und rund 6 auf den neuen Transfer im Finale. Diese Aufteilung beschreibt die Tätigkeit innerhalb der 55 Minuten.

| ID | Freigabe | Ziel | Tätigkeit und Einsicht | Weg A / Weg B | Spielwirkung | Stufe | min |
|---|---|---|---|---|---|---:|---:|
| 1 | Start | Z1 | Messreihen brauchen Kontext | Fahrt nachrechnen / Anschlüsse ausschließen | Tiefenhaltung und zwei Arbeitsplätze | 1 | 4 |
| 2 | 1 | Z2 | Zeichen stehen für Kameraposition | Tafel / Abstände | Blickrichtung | 2 | 6 |
| 3 | 1 | Z3 | Umrechnen macht Größen vergleichbar | Rest / Gesamtbelegung | Navigation geladen | 3 | 9 |
| 4 | 2 und 3 | Z4 | Elementwahl und Gestaltung trennen | Typ / Klassentrennung | Kamerabild beschriftet | 3 | 10 |
| 5 | 4 | Z5 | Raster und Byte tragen dieselbe Zeile | Symmetrie / Prüfsummen | Kennung | 3 | 11 |
| 6 | 5 | Z1, Z2, Z5 | Feld und Blickrichtung bestimmen die Deutung | Signal verfolgen / Gegenprobe vom Pult | Ausfahrt | 4 | 15 |

### Konsistenz der Spielwelt

| Zustand | Ursache und Wissen | Nachweis und Zugang | Bedeutung für den Schluss |
|---|---|---|---|
| Anzeige beschädigt | Jona kennt zwei Tauchschritte. Team hat das Werftprotokoll. | Prolog und vier Abtastungen in 1. Spalten sind eine Reihenfolge ohne Uhrzeiten. | Ein unabhängiger Funksender bleibt hörbar. |
| Tiefe stabil | Die Messleitung ist zugeordnet. | Ab 1 zeigt das Pult die Tiefe. 2 greift auf Textdaten zu, 3 auf Speicherangaben. | Zwei Stationen auf unterschiedlichen Tiefen senden unter derselben Kennung. |
| Kamera zugeordnet | Der Empfänger liefert Text, die Werft das Testbild. | Nach 2 kennt Jona den Blickwinkel. | Die scheinbar richtige Seite kann am Pult falsch sein. |
| Dateien an Bord | Erst mit den freien Bytes lassen sich Plan und Navigationsclip laden. | Nach 3 kennt Jona den Tunnel. 4 braucht zusätzlich die Kamerakennung. | Die Aufnahme des Riffs bleibt erhalten. |
| Aktives Bild klar | Das Team trennt Überschrift und Absatz. | Nach 4 wird das richtige Leuchtbild untersucht. | Der Blick gilt dem Ausweichweg. |
| Lichtbild lesbar | Die Werft kennt Achse und Spaltensummen. | Nach 5 gibt es eine Kennung und Empfangsdaten. | Das Gitter verlangt die gespiegelte Rückmeldung. |
| Freier Weg | Jona folgt der bestätigten Pultseite. | Nach 6 stehen Schluss, Bilanz und Bericht bereit. | Rückkehr und Auflösung sind ohne Bericht vollständig. |

### Auswahlprotokoll

Die folgenden 18 Entwürfe wurden fachlich und auf ihre Eignung für die Szene, einen erkennbaren Einstieg, eine zweite Methode, Leselast, Dauer und Zugänglichkeit verglichen. Jeweils die erste Variante wurde mit kleinen Daten durchgerechnet. Die Karte nennt die konkreten Proben. Keines der Bilder trägt eine exklusive Information.

| Station | Gewählt und Grund | Weitere Ideen und Hürde |
|---|---|---|
| 1 | Kabeltest und Fahrt ergänzen sich. Schnell mit vier Zeilen lösbar. | Nur eine Einheit wählen wäre erratbar. Ein Gezeitenkalender braucht zusätzliches Sachwissen. |
| 2 | Der Zeichenvergleich lässt sich auch als Änderung am Testwort lösen. | Tonfolge erfordert eine Höralternative. Eine reine ASCII-Abschrift bietet nur einen Weg. |
| 3 | Das erhaltene Video motiviert eine echte Grenze. | Einheiten nur sortieren prüft keine Kapazität. Übertragungszeiten würden Bitrate und Byte gleichzeitig einführen. |
| 4 | Zwei mögliche Selektorarten erzeugen sichtbar dieselbe Wirkung. | Ein freier Webseiteneditor ist zu umfangreich. Ein Farbrätsel allein lässt die HTML-Struktur aus. |
| 5 | Fehlende Pixel folgen aus zwei voneinander unabhängigen Regeln. | Ein verstecktes Symbol setzt Bilderkennung voraus. Eine Kompression würde eine weitere Notation brauchen. |
| 6 | Perspektivwechsel und Rückkanal verbinden frühe Befunde. | Eine PIN aus Teilantworten verlangt keine Deutung. Ein Labyrinth wäre durch Probieren ohne Informatik lösbar. |

Im Vergleich zum Nachbarspiel stehen Diagnose, Gestaltung und Konstruktion im Mittelpunkt. Es gibt keine externe Dateianalyse, keine chronologische Ermittlung und keinen nachgeschalteten Zusatzfall. Die beiden parallelen Aufgaben sind eine Textrekonstruktion und eine Kapazitätsentscheidung. In keiner Reihenfolge folgen zwei gleichartige Prüfungen aufeinander.

## Rätselkarten

Jede Karte besteht aus dem entsprechenden nummerierten Abschnitt in [Karten.md](lehrkraft/Karten.md) mit **vollständigem sichtbarem Wortlaut**, Material, Format, neutralem Beispiel, drei Hilfen, Alternativimpuls und Übergang sowie dem internen Teil unten. Lernziele, Voraussetzungen, Folgen und Zeit stehen in den obigen Tabellen. Das Terminal zeigt dieselben Daten wie die Textkopie. Hilfe, Vorlesen, Glossar, Status, freiwillige Notizen und wiederholte Versuche sind an jeder Station möglich. Auf Papier simuliert die Lehrkraft das Pult nach der [Lösungskarte](lehrkraft/README.md).

### 1 · Die fehlenden Etiketten · Stufe 1

**A, ca. 4 min.** Ablesungen aus dem Fahrtenbuch bilden. 72 → 74 → 76 → 76 passt nur zu C. A endet ebenfalls bei 76, zeigt anfangs aber das Gegenteil. **B, ca. 3 min.** Der Kabeltest lässt C und D übrig. D verändert sich beim Halt um 2. C bleibt bei 76. Die absoluten Startwerte werden für diesen Ausschluss nicht benötigt.

**Prüfung.** Kanal und letzter Wert, etwa `C 76 m`, `c76` oder `C 76 Meter`. Der Buchstabe allein wäre durch die Ausgangszahl zu leicht zu erraten. Bei `A 76` nach dem ersten Schritt fragen. Auf Papier zwei Zeilen streichen und den Halt markieren. Transfer bei gleichem Endwert durch Richtung und Stillstand begründen lassen. Eine richtige Zeile mit passendem Bewegungsargument belegt Z1.

### 2 · Ein stummes Bild · Stufe 2

**A, ca. 5 min.** Im Paket 72, 69, 67, 75 einzeln in der Tafel suchen. Das ergibt H, E, C, K. **B, ca. 6 min.** Vom Testbild HOCH ausgehen. Differenzen zum Empfang sind 0, −10, 0, +3. Zehn Buchstaben vor O liegt E, drei nach H liegt K. Diese Rekonstruktion nutzt die Abstände im Alphabet ohne Nachschlagen einzelner Zielwerte.

**Prüfung.** Vier Buchstaben in Reihenfolge, `HECK` oder etwa `h e c k`. Bei `HOCH` nach der Quelle der Zahlen fragen. Vermutungen zu Kameranamen sind willkommen, anschließend die Abweichung zum Testbild zeigen lassen. Auf Papier das Alphabet ausschreiben. Für Z2 zusätzlich erklären lassen, was aus 75 bei einer Erhöhung um eins würde.

### 3 · Platz für die Karte · Stufe 3

**A, ca. 8 min.** 1 TB sind 1000 GB. Nach 998 GB Belegung bleiben 2000 MB. Karte und Sonar benötigen 650 + 350 = 1000 MB. Rest 1000 MB. A nutzt nur 900 MB. B benötigt 1100 MB und D mehr als 1024 MB. C trifft den Rest genau.

**B, ca. 9 min.** Vom Kandidaten aus die beladene Platte in Byte prüfen. Grundlast mit Karte und Sonar 999 000 000 000 B. Mit B wären es 1 000 100 000 000 B, mit D 1 000 073 741 824 B. C liefert genau 1 000 000 000 000 B. Weil die Platte damit voll ist, entspricht die Größe von C dem zuvor freien Platz. A ließe 100 000 000 B ungenutzt. Das Grenzargument erlaubt, kleinere Kandidaten auszulassen.

**Prüfung.** Exakte Umrechnung per ganzzahligem Bruch, anschließend gemeinsamer Prüfwert für Bytezahl und Clip. Etwa `1 GB C`, `1000 MB C`, `0,001 TB C`, `1 000 000 kB C`. Großes B kennzeichnet Byte. Keine gerundeten Größen. Bei `1 GiB C` nach dem Faktor pro Schritt fragen. Auf Papier Gruppen aus drei Stellen einrahmen. Z3 zeigt sich in der passenden Größe und der begründeten Abgrenzung von D. Transfer bei 100 MB zusätzlicher Grundlast ergibt genau A.

### 4 · Zwei vertauschte Anzeigen · Stufe 3

**A, ca. 8 min.** Von der Struktur ausgehen. BUG wird p, HECK wird h1. Da nur h1 hervorgehoben werden soll, reicht der Typselektor h1 mit color. Beide Klassen dürfen identisch sein. Beispiel `p licht h1 licht h1 color`.

**B, ca. 10 min.** Von der CSS-Wirkung ausgehen. Die Zielmenge enthält nur HECK. Bei gleichen Klassen färbt ein passender Klassenselektor beide. Daher Klassen trennen, nur die Klasse von HECK anwählen und über color die Schrift färben. Zum Schluss die Überschrift unabhängig von der Farbe zuweisen. Beispiel `p licht h1 still .still color`. Der Gegenversuch mit vertauschten Klassen und .licht ist gleichwertig.

**Prüfung.** Zwei Tags, zwei Klassen, ein Selektor, eine Eigenschaft, insgesamt 128 Möglichkeiten. Vier Typvarianten und zwei Klassenvarianten erfüllen sämtliche Kriterien. Die Vorschau zeigt Folgen jedes Wechsels. „Versuch löschen“ setzt die Werkstatt zurück. Keine Ausführung eigener Skripte oder freier Styles. Bei background-color fragen, welcher Teil orange wurde. Auf Papier die betroffenen Zeilen markieren. Für Z4 die Klassen angleichen lassen und vorhersagen, welcher Entwurf weiterhin funktioniert. Reines Durchklicken ersetzt die Erklärung nicht.

### 5 · Die Lücke im Licht · Stufe 3

**A, ca. 8 min.** An der horizontalen Achse wird Zeile 2 zu Zeile 4. Die Spalten bleiben unverändert. 0010 und 1101 ergeben 2 und 8 + 4 + 1 = 13, also D. **B, ca. 11 min.** Von den Spaltensummen 1 1 3 3 5 3 1 3 die bekannten Anzahlen 1 1 2 3 4 2 1 2 abziehen. Das ergibt 00101101. Das ganze Byte hat den Wert 32 + 8 + 4 + 1 = 45. Zwei Sechzehner und Rest 13 ergeben 2D.

**Prüfung.** Die Werkstatt startet mit acht ausgeschalteten Feldern in Zeile 4. Jedes Feld lässt sich einzeln umschalten. Gefordert sind acht Bits mit führenden Nullen und der passende zweistellige Hexwert, z. B. `0010 1101 0x2d`. Eine kopierte Zeile allein reicht nicht. Bei D2 nach dem höherwertigen Block fragen. Alternative ohne Bild ist die Zahlentabelle, offline mit Papierstreifen. Für Z5 erklären lassen, warum eine Änderung am linken Rand den Wert um 128 verändern würde.

### 6 · Das Echo der 76 · Stufe 4

**A, ca. 13 min.** Aus 1 und 5 folgen Tiefe 76 und Kennung 2D. In der dritten Funkzeile steht rechts die Zahl 76. Die Tafel aus 2 liefert L. Das Bild schaut nach hinten, die Pultseite ist rechts. Die Bytefolge aus 5 rückwärts lesen, also 1011 0100. Damit ergibt sich B4.

**B, ca. 15 min.** Vom Werfttest ausgehen. Bei Pult links wäre R mit 82 nötig. Die beiden 82er-Zeilen widersprechen entweder der Tiefe oder der Kennung. Für Pult rechts bleibt L mit 76 und passender Kombination. Den Rückkanal blockweise konstruieren. D spiegelt sich zu B, 2 zu 4. Der letzte Block muss vor den ersten. Gegenprobe durch erneutes Spiegeln ergibt 2D. Dafür braucht man weder eine ausgeschriebene Bitumkehr noch die vorwärts gelesene ASCII-Tafel.

**Prüfung.** `L rechts B4`, auch `l r 0xb4` oder Steuerbord. Bei `L links B4` zwei Personen Rücken an Rücken zeigen lassen. Bei `L rechts 4B` die Reihenfolge der Gruppen prüfen. Das Formatbeispiel benutzt eine andere Kennung. Eine Schablone auf Papier ersetzt die Vorschau. Z1, Z2 und Z5 sind im Gespräch sichtbar, wenn das Team die unterschiedliche Bedeutung derselben Zahl, den Wechsel der Perspektive und die Spiegelung erklärt.

## Prüfung und Grenzen

Die Zeiten beider Wege sind didaktische Schätzungen für die beschriebenen Papierdurchläufe. Die konkreten Prüfbeispiele stehen in [tests/game.test.js](tests/game.test.js) und [tests/material.py](tests/material.py), Zustandswechsel und Browserbedienung in [tests/browser.js](tests/browser.js). Ergebnisse, Nachbesserungen und offene Prüfungen dokumentiert [ToDo.md](ToDo.md). Der [Unterrichtsplan](lehrkraft/README.md) enthält den Beobachtungsbogen, die Freigabetabelle und den individuellen Transfer.
