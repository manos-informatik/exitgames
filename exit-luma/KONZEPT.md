# Die letzte Nachricht von LUMA

**Unterrichtskonzept mit Lösungen · Informatik 9 · 90 Minuten · Teams aus 2–3 Personen**

Die Klasse übernimmt die digitale Spurensicherung für die Stadt Falkenbrück. Die Teams bewegen sich in einem simulierten Linux-Terminal und untersuchen heruntergeladene Beweiskopien mit frei verfügbaren Werkzeugen. Sie arbeiten ausschließlich im fiktiven Archiv.

[Zum Umsetzungsauftrag](#umsetzungsauftrag) · [Zum Unterrichtsverlauf](#unterrichtsverlauf) · [Zum Artstyle](#artstyle) · [Zum Drehbuch](#drehbuch-und-fallakte) · [Zum Logbuch](#ermittlungslogbuch)

## Umsetzungsauftrag

Erstelle die vollständige deutschsprachige Webanwendung **Die letzte Nachricht von LUMA** mit Prolog, Übungsmodus, sieben Kernrätseln, drei freiwilligen Zusatzrätseln und beiden Schlussszenen. Ein Team spielt gemeinsam an einem Windows-PC. Die Schule stellt die Anwendung per Link auf einem statischen Webserver bereit. Die KI entwickelt das Spiel. Im laufenden Spiel gibt es weder einen KI-Dienst noch generierte Antworten.

**Verbindlich für die Umsetzung**

- Im Spiel laufen alle Eingaben über die Tastatur im Terminal. Die Seitenleiste dient als Lesehilfe. Externe Analyseprogramme und der Browser behalten ihre normale Bedienung.
- Nur die richtige Lösung der aktuellen Spur zählt als Ermittlungserfolg. Keine Sprünge über ungelöste Rätsel, keine Freigabecodes, keine Pflichtfelder. Logbuch, Teamkürzel und Radiobericht sind freiwillig. Bei Zeitknappheit erfolgt die Auflösung mündlich im Plenum.
- Die Abschnitte [Terminal und Spielfluss](#terminal-und-spielfluss) und [Umsetzung und Betrieb](#umsetzung-und-betrieb) bestimmen Verhalten und Abnahme. Das [Drehbuch](#drehbuch-und-fallakte) liefert die Geschichte. Die Dateien in `fall/` sind die Originale für alle Downloads. `design/leitstelle.svg` ist eine Gestaltungsvorlage. Terminal, Text, Eingabe und Seitenleiste als echte, zugängliche HTML-Elemente umsetzen.
- Die [Lehrerhandreichung](lehrkraft/README.md) und die ZIP-Fallakte beschreiben den separaten Probelauf ohne Spiel. Sie ersetzen weder die Webanwendung noch die Regeln für ihre Freischaltung.

## Prolog · Falkenbrück, Donnerstag, 12. November 2026

*Zum Vorlesen. Die Klasse sieht währenddessen die dunkle Konsole der Leitstelle.*

Kurz nach Viertel nach acht hängt der Nebel so tief über der Brücke, dass Nele vom Fenster der Leitstelle aus gerade noch die dritte Laterne sieht. Unter der ersten steht ein Mann mit einem roten Schirm. Jeden Morgen zieht er dort die Leine seines Dackels kurz, und jeden Morgen schafft es der Hund, sich einmal um den Laternenpfahl zu wickeln.

Nele hat den Hörer zwischen Schulter und Ohr geklemmt. Ben vom Lokalradio will wissen, wann die Baustelle am Westufer endlich verschwindet. Er ist gleich auf Sendung.

„Donnerstag“, sagt sie.

„Nele, heute ist Donnerstag.“

Da piept es hinter ihr.

Auf dem Stadtplan läuft ein gelber Balken nach rechts. LUMA, die Stadt-KI, berechnet aus Messwerten, wie stark das Netz gleich belastet sein wird. Bei Gefahr trennt eine feste Schutzschaltung zuerst die Straßenbeleuchtung. Nele greift nach der Maus. Das Spiralkabel des Hörers spannt sich quer über den Schreibtisch.

Im selben Moment fährt ein Bus durchs Bild. Der rote Schirm leuchtet kurz auf. Als der Bus weg ist, sind die Laternen dunkel. Im Fenster spiegelt sich der helle Schriftzug über Neles Kopf.

**LUMA · STADTWERKE FALKENBRÜCK**

Etwas fällt mit einem dumpfen Klack unter den Tisch.

„Bist du noch dran?“, fragt Ben.

Nele schaut zum Meldungsfenster. Seit LUMA im Einsatz ist, liest sie dort jeden Morgen die Meldungen der Stadt-KI. Früher kamen über dasselbe Fenster auch Nachrichten von den Einsatzkräften und der Übungsleitung. Jetzt steht da eine einzige Zeile.

```text
08:17       Nele, du hast die Küche mitgezählt.
```

Wie lange steht das da schon? Die Textuhr zeigt nur Minuten. Bevor Nele die Zeile markieren kann, springt die Anzeige um.

```text
08:17:07    VERBINDUNG ZU LUMA GETRENNT
```

„Woher weiß die denn, wie ich heiße?“, sagt sie.

Am anderen Ende der Leitung hört sie die ersten Takte der Morgennachrichten.

---

**08:31 Uhr · Radio Falkenbrück, Sondermeldung**

> „In weiten Teilen von Falkenbrück ist heute Morgen die Straßenbeleuchtung ausgefallen. Nach ersten Informationen unserer Redaktion hat die städtische KI LUMA unmittelbar davor eine persönliche Nachricht an eine Mitarbeiterin der Leitstelle gerichtet. Ob LUMA gezielt in die Stromversorgung eingegriffen hat, ist noch unklar.“

**08:33 Uhr · Eingang im Stadtarchiv**

```text
Absender    Nele Vogt, Leitstelle West
An          Digitale Spurensicherung
Betreff     Was kam zuerst?
Anlage      Sicherung der Frühschicht [schreibgeschützt]
```

> Ich hätte schwören können, dass die Laternen schon aus waren, als der Satz kam. Aber ich hab erst zum Fenster geguckt und dann zum Bildschirm. Ben hat am Telefon nur den Schlag und meine Stimme gehört. Die ersten Anrufe über das Licht kamen danach. Seine Redaktion hat daraus die Reihenfolge gemacht.
>
> Für die nächste Sendung braucht er zwei Belege. Was kam wirklich zuerst? Und woher hatte jemand meinen Namen?
>
> Bei uns läuft inzwischen alles über den Ersatzplatz. Da kann ich euch die alten Aufzeichnungen raussuchen. Könnt ihr sie für mich durchgehen? Mir geht dieser blöde Satz nicht mehr aus dem Kopf.

*Hier übernehmen die Teams. Mit `cat auftrag.txt` lesen sie Neles erste Nachricht im Archiv.*

## Was in dieser Frühschicht passiert ist

**Nur für die Lehrkraft.** Die folgenden Abschnitte enthalten die Auflösung und das Drehbuch für die Webanwendung. Die [Beweisdateien](fall/) liegen nach Spuren sortiert vor. Für den Probelauf die [sieben Etappen](lehrkraft/etappen/) nacheinander ausgeben. Die [Gesamtakte](LUMA-Fallakte.zip) enthält alle Spuren, das Logbuch, eine Beispieldatei und ein aufklappbares Hilfenblatt. Die Webanwendung liegt in `dist/`. Für einen Probelauf ohne Terminal gibt es [eine kurze Anleitung](lehrkraft/README.md). Bei der Veröffentlichung bleibt diese Datei außerhalb des Spielverzeichnisses.

In Falkenbrück sagt LUMA die Netzlast voraus. Der Netzwächter prüft Messwert und Prognose. Meldet er eine Überlast, kann die Schutzsteuerung vorübergehend die Straßenbeleuchtung abschalten, um Strom für die Klinik am Westufer freizuhalten. Die Klinik liegt gleich hinter der Brücke. Im dritten Stock gehen sechs Fenster des Aufwachraums zum Fluss hinaus. Daneben sitzt ein einzelnes, kleineres Fenster. Dahinter kocht die Frühschicht Kaffee.

An Neles erstem Ausbildungstag fiel die Anzeige für die Klinik aus. Ruth Hansen, ihre Ausbilderin, ließ sie die hellen Fenster des Aufwachraums zählen. Nele zählte auf dem Kamerabild nach und meldete sieben. Ruths Antwort landete zusammen mit dem übrigen Funkverkehr in der Aufzeichnung. Später verwendeten die Stadtwerke die Aufzeichnung für weitere Jahrgänge. Auch der alte Textkanal lief beim Abspielen mit.

Die zwanzigminütige Übung von 2018 blieb auf Band. Für Schulungsgeräte wurde ihr Schluss als 13-sekündiger Systemtest digitalisiert, einschließlich Funkverkehr und letzter Textzeile. Die alten Ausbildungsrätsel liefen dabei als Test des Bild- und Textempfangs mit. Die Abschrift auf dem Original nennt die Beteiligten.

2026 ersetzt die Werkstatt den defekten Steuerrechner durch ein Gerät aus dem Schulungsraum. Die Werkstatt spielt eine Sicherung mit sechs Profilen in denselben Ordner ein. Die Dateinamen lassen offen, welche davon zum Schulungsbetrieb gehören. Der Schulungsplatz war physisch getrennt. Das Profil ersetzt nur die Eingaben, die Schutzschaltung bleibt am neuen Standort mit dem Stadtnetz verbunden. Eine separate Messung des Netzbetreibers erreicht die Leitstelle erst später. Um 08:16:40 wird versehentlich das Übungsprofil geladen. Um 08:16:54 löst der eingespielte Messwert den Alarm aus. Die feste Schutzschaltung trennt die Laternen. Erst bei +00:12 öffnet sich die Anzeige mit der jüngsten Zeile. Der folgende Ruhemodus trennt die Verbindung. Der Ersatzplatz übernimmt per Hand.

Die Teams klären im **Hauptfall**, warum die Stadt im Dunkeln lag. Am Ende können sie auch erklären, wie eine alte Textzeile auf den Bildschirm gelangt sein könnte. Im **Epilog** finden sie die Originalaufzeichnung mit dem Namen der Absenderin. Erst jetzt lässt sich die Vermutung belegen.

### Die entscheidenden Sekunden

| Ortszeit | Vorgang | Woher die Teams davon erfahren |
|---|---|---|
| 08:16:40 | Wartungsende und Übernahme des Profils | Einsatzprotokoll, Foto und Prüfsumme |
| 08:16:54 | Beginn der Übung, erste Lastwarnung | Einsatzprotokoll und Speicher |
| 08:17:03 | Straßenlicht aus, Klinik bleibt versorgt | Protokoll, Kontrollbild, Speicher und versorgung.csv |
| 08:17:04 | Verbindung instabil | Einsatzprotokoll |
| 08:17:06 | Textzeile aus der alten Übung | Rechnung aus Profil und Handbuch, später die Abschrift |
| 08:17:07 | Ruhemodus, Ende der Verbindung | Speicher und Einsatzprotokoll |

Alle Zeiten im aktuellen Einsatz stammen von derselben Stationsuhr. Die zweite Uhr zählt ab Beginn des digitalisierten Schlussausschnitts. Negative Zeiten in der Abschrift liegen davor. Beim Abspielen zeigt die Leitstelle nur die jeweils jüngste Zeile an. Erst bei +00:12 wird das Textfenster sichtbar. Bei der Auswertung zunächst die Spalte mit den Quellen verdecken und die Teams die passenden Funde zuordnen lassen.

## Was die Klasse am Ende können soll

Vorausgesetzt sind Dateiendungen, ZIP, Binär- und Hexadezimalzahlen. Analysewerkzeuge und Terminalbefehle werden eingeführt.

- An einer Datei erklären, welche Informationen im sichtbaren Inhalt, in Metadaten und in den Rohdaten stecken.
- Einen Dateityp anhand seiner Anfangsbytes prüfen und eine Kopie mit einer vertrauenswürdigen Prüfsumme vergleichen.
- Den Unterschied zwischen Codierung, Verschlüsselung und Verstecken an je einem Fund erläutern.
- Eine verborgene Nachricht mit einer geeigneten Darstellung sichtbar machen. Bei der Steganalyse zuerst eine Auffälligkeit suchen, dann die Vermutung an den Daten prüfen.
- Aus mindestens zwei unabhängigen Spuren eine Schlussfolgerung ziehen und eine offene Frage benennen.

## Wie schwierig sind die Spuren?

Die ersten drei Aufgaben führen jeweils ein Werkzeug ein. Bei der vierten Spur machen die Teams zwei aufeinanderfolgende Schritte rückgängig. Ab Spur 6 wird eine Antwort erst plausibel, wenn mehrere Funde zusammenpassen.

| Spur | Was die Teams selbst herausfinden | Woran die Lehrkraft erkennt, dass der Weg verstanden wurde |
|---|---|---|
| 1 · Einstieg | Lastalarm von anderen Warnungen trennen | Das Team zeigt die richtige Zeile und zählt neun Sekunden bis zum Ausfall. |
| 2 · Einstieg | Aufnahme und späteren Export unterscheiden | Es ordnet die Aufnahme dem Wartungsende zu. |
| 3 · Einstieg | Den Dateityp unabhängig vom Namen erkennen | Es belegt den Fund anhand der ersten acht Bytes, auch wenn ein Bildbetrachter die Datei sofort erkennt. |
| 4 · Aufbau | Zwei Schritte rückgängig machen | Es kann das Zwischenergebnis vor der Caesar-Entschlüsselung nennen. |
| 5 · Aufbau | Dunkle Grautöne trennen und die Fenster vergleichen | Es beschreibt, weshalb zwei Personen auf sechs bzw. sieben kommen könnten. |
| 6 · Vertiefung | Einen Vorgang über mehrere Speicherstellen verfolgen | Es begründet die Wahl der ID mit Funkwort und Ziel und ordnet die Einträge zeitlich. |
| 7 · Fallabschluss | Prüfsumme, Profil und Zeitverlauf abgleichen | Es erklärt, warum der Zeitvergleich allein zwei Kandidaten übrig lässt. |
| 8 · Zusatz | Die passende Darstellung eines Tons finden | Es zeigt, wie die Frequenzen eine Kennung bilden. |
| 9 · Zusatz | Eine Dateigrenze finden und den richtigen Beleg auswählen | Es nennt die passende Vorgangsnummer und Bandnummer. |
| 10 · Zusatz | Aus zwei Funden den richtigen Farbkanal und die Zeile bestimmen | Es zeigt, wie aus 24 Farbwerten drei Buchstaben werden. |

**Wenn ein Team festhängt.** Erst nach der bisherigen Beobachtung fragen. Fehlt nur ein Menü oder ein passender Dateifilter, direkt beim Bedienen helfen. Für die Denkaufgabe bleiben die zwei freiwilligen Hilfen. Wenn die Gruppe eine Antwort errät, kann sie die Fundstelle in der Datei zeigen oder ihren Weg mündlich erklären. Eine falsche Spur ist ein guter Eintrag, wenn klar wird, woran sie scheitert.

## Unterrichtsverlauf

| Minute | Ablauf |
|---|---|
| 0–10 | Prolog, Auftrag und zwei erste Hypothesen sammeln. |
| 10–20 | Im `tutorial` Ordner wechseln, suchen, eine falsche Antwort testen und Download sowie Werkzeugwechsel üben. `hint 1`, `hilfe 2` und ein Beispiel für `log` zeigen. |
| 20–70 | Sieben Hauptspuren. Planwert 50 Minuten, inklusive Werkzeugwechsel im Probelauf überprüfen. |
| 70–80 | Für Ben schreiben oder mündlich rekonstruieren, mit `sendung` vergleichen. Schnellere Teams können den Nachtrag beginnen. |
| 80–90 | Zwei Belege besprechen, über KI und Verantwortung diskutieren, exportieren und zurücksetzen. |

Der Nachtrag ist für eine weitere Stunde geeignet. Bei zwei Doppelstunden zuerst den Hauptfall und die Grundlagen bearbeiten, dann die drei Zusatzspuren vertiefen, Radiotexte vergleichen und die Verantwortung diskutieren.

Eine Person bedient das Terminal, eine prüft die Befunde und kann sie im Logbuch festhalten. Im Dreierteam übernimmt eine Person die Werkzeuge. Nach jeder abgeschlossenen Spur wechseln. Alle Zeitangaben sind Planwerte für die Lehrkraft. Kein Countdown, keine Punkte, keine Abzüge.

**Wenn die Zeit knapp wird.** Falls ab Minute 75 absehbar ist, dass Teams den Hauptfall nicht mehr abschließen, sammelt die Lehrkraft die Funde im Plenum. Die [Befundkarte](#befundkarte) hilft beim Moderieren. Gemeinsam die Messwerte und das aktive Profil vergleichen und Bens Korrektur vorlesen. Die Spielstände bleiben unverändert. Kein automatischer Zeitablauf und keine vorzeitige Freischaltung.

## Artstyle

**Nordic Noir am Fluss.** Falkenbrück soll sich anfühlen wie eine Stadt, durch die man selbst schon mal morgens zur Schule gefahren ist. Feuchter Asphalt, eine viel zu lange rote Ampel, die Lichter der Frühschicht am anderen Ufer. Dann gehen auf der Brücke die Laternen aus. Wer eben noch auf den Mann mit dem roten Schirm geachtet hat, schaut jetzt unwillkürlich nach, wo er geblieben ist.

![Gestaltungsentwurf für die erste Spur. Über der Konsole liegt die Brücke im Nebel, rechts stehen Auftrag und Hilfen.](design/leitstelle.svg)

*Entwurf für Spur 1 nach dem Ausfall. Die Illustration erzählt, was Nele vom Fenster aus sieht. Für die Ermittlungen zählt, was die Teams in den Dateien nachweisen können.*

### Ein Blick aus der Leitstelle

Der Blickwinkel bleibt die ganze Geschichte über derselbe. Im Vordergrund zeichnen sich die Laterne, der Schirm und die dünne Hundeleine scharf ab. Dahinter verlieren die Brückenbögen im Nebel nach und nach ihre Konturen. Die Stadt am gegenüberliegenden Ufer besteht aus wenigen, übereinanderliegenden Farbflächen. Eine feine Zeichnung genügt. Die Figuren bleiben klein genug, dass man sie beim ersten Hinsehen fast übersieht.

- **Im Prolog** brennen drei Laternen. Während Nele mit Ben telefoniert, erlischt eine nach der anderen. Der rote Schirm ist im Licht des vorbeifahrenden Busses noch einmal kurz zu sehen. Die Lehrkraft löst den Wechsel beim Vorlesen aus.
- **Beim Verbindungsabbruch** bleibt der Text der Küchenzeile für einen Moment allein auf dem dunklen Bildschirm stehen. Erst beim Weiterblättern erscheint die Meldung von 08:17:07. Beide Zeilen bleiben im Prolog nachlesbar.
- **Während der Ermittlungen** zieht sich das Panorama zu einem schmalen Streifen zusammen. Wer mehr Platz für lange Protokolle braucht, kann es ganz einklappen. Das andere Ufer bleibt diesig. Das Panorama zeigt bis zum Abschluss der siebten Spur weder den Namen des Gebäudes noch die Zahl der Fenster.
- **Nach der Radiomeldung** öffnet sich die Ansicht wieder. Zum ersten Mal sieht man die sechs hohen Fenster und das kleine daneben. Beim letzten Telefonat im Epilog kippt dort der obere Fensterflügel nach innen.

### Farben und Schrift

Die Konsole übernimmt die Grundfarben des [Hilfenblatts](fall/Hilfen.html). Das wenige warme Licht wirkt dadurch schon aus der letzten Reihe im Klassenraum deutlich.

| Farbe | Hexwert | Einsatz |
|---|---|---|
| Nachtblau | `#101B22` | Konsolenhintergrund |
| Schieferblau | `#192B34` | Seitenleiste und Logbuch |
| Nebelweiß | `#E1EEE9` | Lesetext und Dateiinhalte |
| Blaugrau | `#B0C5CC` | Zeitstempel und ergänzende Angaben |
| Mint | `#7EE5C9` | Eingabeaufforderung, Tastaturfokus und Absender |
| Bernstein | `#FFC477` | Laternenlicht, Warnungen und Verbindungsstatus |
| Schirmrot | `#DD5845` | Einzelnes Motiv im Stadtbild, keine Bewertung von Antworten |

Befehle, Zeitstempel und Messwerte stehen in **Consolas** oder **DejaVu Sans Mono**. Für Neles Nachrichten und längere Lesetexte eignet sich **Segoe UI** oder die jeweilige Systemschrift. Mit 18 Pixeln und etwa anderthalbfachem Zeilenabstand beginnen. Die Schrift lässt sich vergrößern. Bei wenig Platz wandert die Seitenleiste unter die Konsole. Die Eingabe bleibt sichtbar.

### Wie sich die Spuren anfühlen

Die Stadtwerke haben ihre Geräte über Jahre einzeln ausgetauscht. Das erklärt, warum das Schrankenfoto wie eine gewöhnliche Kameraaufnahme aussieht, das alte Funkgerät ein grünes Rasterdisplay hat und auf der Bandhülle gerade einmal Platz für eine winzige Pixelbrücke ist. Dieses Brückenmotiv taucht schon im Zeichen der Stadtwerke oben links auf.

**Die Beweiskopien bleiben unverändert.** Der Nebel gehört ins Panorama. Bilder, Ton und Binärdateien werden außerhalb des Terminals untersucht. Es gibt keine automatische Vorschau oder Dateityperkennung. So verrät auch der Browser im Spiel nicht vorzeitig, was sich in `funk.wav` verbirgt. Auch Downloads behalten ihre ursprünglichen Bytes. So bleibt der erste Blick auf die Fassade in Spur 5 den Teams vorbehalten.

Neles Antworten tragen ihren Namen und eine schmale Linie am linken Rand. Systemmeldungen beginnen mit Uhrzeit und Quelle. Warnungen sind am Wort `WARN` erkennbar. Wenn eine Eingabe scheitert, bleibt die bisherige Ausgabe stehen. Auf Flackern, Sirenen und rote Fehlerblitze verzichten. Bei reduzierter Bewegung wechseln die Szenen als Standbilder. Sämtliche Hinweise sind auch ohne Ton verständlich.

## Terminal und Spielfluss

### Start am Beamer und im Team

Beim Öffnen des Links steht der Cursor in der Eingabezeile. Die Startansicht empfiehlt das Tutorial. Bei vorhandenem Spielstand bietet sie `weiter` und `reset` an. Keine Anmeldung, keine automatische Wiedergabe. Die Lehrkraft steuert nur ihren eigenen Bildschirm.

| Befehl | Wirkung |
|---|---|
| `prolog` | Vorlesemodus. Mit Enter abschnittsweise durch die Eröffnung bis zur Nachricht um 08:33 gehen, mit Esc zur vorherigen Ansicht. Eigene Schritte für Laternenausfall, Küchenzeile, Verbindungsabbruch und Radiomeldung. |
| `tutorial` | Abgetrennter Übungsbereich mit `cd probe`, `ls`, `cat tutorial.txt`, `grep steht tutorial.txt`, `get tutorial.txt`, `tools`, `solve bereit` und `solve steht`. Esc beendet die Übung, `start` öffnet den Fall. |
| `start` | Ohne bestehenden Spielstand Spur 1 starten und `ls`, `cat auftrag.txt` und `help` vorschlagen. Bei vorhandenem Spielstand wie `weiter` fortsetzen. |
| `weiter` | Den gespeicherten Stand einschließlich noch ungelesener Szenen öffnen. Nur anbieten, wenn ein Spielstand existiert. |

Der Prolog kann gemeinsam vorgelesen oder am eigenen PC nachgelesen werden. Der Einstieg ins Spiel führt immer zu Spur 1 oder zum gespeicherten Stand. Die Klasse kann den Prolog unabhängig vom eigenen Fortschritt erneut lesen.

### Die Konsole

Der linke Bereich enthält Verlauf und Eingabe. Rechts stehen die aktuelle Spur, die kurze Frage, das erwartete Eingabeformat und die wichtigsten Befehle. Bei zwei offenen Spuren beide Ordnernamen mit passendem `cd`-Befehl angeben. Auf der Seite stehen keine anklickbaren Spielaktionen. Die Darstellung in der SVG-Datei ist ein Ausschnitt. Im Spiel liefert `cat` den vollständigen Text.

```text
archiv@falkenbrueck:~$ ls
einsatz.log   systeminfo.txt   auftrag.txt
archiv@falkenbrueck:~$ grep WARN einsatz.log
08:15:18 WARN PARK BATTERIE SCHWACH
08:15:54 WARN HAFEN FUNKPAKET UNVOLLSTAENDIG
08:16:54 WARN NETZ LASTGRENZE
08:17:04 WARN VERBINDUNG INSTABIL
```

| Eingabe | Verbindliches Verhalten |
|---|---|
| `pwd`, `ls` | Aktuellen virtuellen Pfad und Inhalt des aktuellen Ordners anzeigen. Freigeschaltete Ordner im Stammverzeichnis mit Status „offen“ oder „gelöst“ markieren. |
| `cd kamera`, `cd kamera/`, `cd ..`, `cd ~` | In einen freigeschalteten Ordner bzw. zur Wurzel wechseln. Die flachen Ordner sind von überall mit ihrem Namen erreichbar. In der Wurzel bleibt `cd ..` dort. |
| `cat DATEI`, `grep WORT DATEI` | UTF-8-Text mit Zeilenumbrüchen anzeigen bzw. alle passenden Zeilen in Dateireihenfolge suchen. Suche als einfache Zeichenfolge ohne Unterscheidung der Großschreibung. Null Treffer ausdrücklich melden. |
| `get DATEI` | Eine unveränderte Kopie aus dem aktuellen Ordner mit Spurnummer vor mehrfach vorkommenden Namen herunterladen. Bei Fehlschlag Wiederholung anbieten. |
| `clear`, `help`, `help BEFEHL` | Sichtbaren Verlauf leeren bzw. Bedienhilfe und neutrale Beispiele zeigen. Linux-Befehle und Spielbefehle getrennt auflisten. |
| `status`, `prolog` | Aktuelle Aufgabe, offene und gelöste Spuren sowie bereits erschienene Funksprüche und Szenen nachlesen bzw. den Prolog erneut öffnen. Keine künftigen Titel oder Lösungen anzeigen. |
| `hint 1`, `hint 2` | Nur den gewünschten Hinweis der aktuellen Spur zeigen, unabhängig voneinander und beliebig oft. |
| `solve ANTWORT` | Den gesamten Rest der Zeile gegen die aktuelle Spur prüfen. Ohne Antwort das erwartete Format nennen. |
| `tools`, `tools NAME` | Werkzeugverzeichnis anzeigen bzw. das gewählte Webwerkzeug in einem neuen Tab öffnen. Wenn der Browser dies blockiert, die URL zum Kopieren ausgeben. |
| `bedienung` | Tastatur, Downloads und Programmwechsel erklären. |
| `akte`, `log NUMMER` | Eigene Einträge und Erkenntnisse lesen oder die Notizen einer freigeschalteten Spur bearbeiten, ohne den Ordner zu wechseln. |
| `bilanz` | Nach Abschluss die Methoden und Reflexionsfragen erneut anzeigen. |
| `schrift`, `kontrast`, `fokus`, `ton` | Große Schrift, hohen Kontrast, Konzentrationsmodus und optionalen Bestätigungston umschalten. |
| `log`, `bericht`, `export` | Freiwillige Notizen öffnen, nach Spur 7 den Radiotext bearbeiten oder den aktuellen Stand als Textdatei herunterladen. |
| `nachtrag` | Nach dem Hauptfall die Zusatzgeschichte einmalig starten. Bei weiterer Eingabe zum bereits erreichten Stand zurückführen. |
| `bild`, `effekte` | Panorama ein- oder ausklappen bzw. dezente Übergänge und Schreibeffekt umschalten. Keine künstliche Wartezeit. |
| `reset` | Um Bestätigung bitten und den Bestätigungstext vorgeben. Erst die nächste exakte Eingabe `RESET JA` löscht den lokalen Spielstand. Esc oder jede andere Eingabe bricht ab. |

**Tastatur.** Enter sendet einen Befehl. Pfeil hoch und runter blättern durch die Eingaben der laufenden Sitzung. Tab ergänzt passende Befehle, bereits sichtbare Ordner oder Dateien. Bei mehreren Treffern die Auswahl anzeigen. Niemals Lösungen oder gesperrte Namen ergänzen. Tab ohne Ergänzung lässt den Fokus weiterwandern. F2 wechselt zwischen Lesehilfe und Eingabe, auch im Editor. Esc beendet im Tutorial immer die Übung. Längere Ausgaben bleiben per Tastatur scrollbar und kopierbar. Texteingabefelder im Logbuch haben ihre eigene Tastenbelegung. Browserkürzel bleiben erhalten.

**Dateien.** Das Stammverzeichnis `~` enthält die Dateien aus `fall/01_einsatz/` und gehört zu Spur 1. Für alle weiteren Spuren entfällt das nummerierte Präfix des jeweiligen Ordners. Ein Ordner enthält exakt die dort vorhandenen Dateien einschließlich `auftrag.txt`. Dateinamen werden im aktuellen Ordner aufgelöst. `solve` und `hint` beziehen sich immer auf dessen Spur. So bleiben die zwei verschiedenen `formate.txt` und die zwei `vorgang.txt` getrennt. Nur `.txt`, `.log`, `.cfg` und `.csv` sind im Terminal lesbar. Bei allen anderen Typen verweisen `cat` und `grep` auf `get DATEI`. Unbekannte oder gesperrte Pfade liefern dieselbe neutrale Fehlermeldung. Das Terminal kennt nur die aufgeführten Befehle und Daten. Es greift weder auf eine echte Shell noch auf Verzeichnisse des PCs zu.

**Werkzeuge.** `tools` listet unabhängig von der Spur [HexEd.it](https://hexed.it/) für Bytes, [CyberChef](https://gchq.github.io/CyberChef/) für Datenanalyse und [Jimpl](https://jimpl.com/) für EXIF mit den Aufrufnamen `hexedit`, `cyberchef` und `jimpl`. Zusätzlich GIMP, Audacity, Windows-Explorer und optional 7-Zip als lokal zu öffnende Programme nennen. Webwerkzeuge erst nach Eingabe aufrufen. Keine Dateien oder Logbucheinträge automatisch übertragen. Bei Jimpl ausdrücklich darauf hinweisen, dass nur die fiktive Aufnahme hochgeladen werden soll.

### Antwortformate und Prüfung

Die Formate der dritten Spalte stehen im Spiel neben `solve`. Die letzten beiden Spalten sind ausschließlich für Entwicklung und Tests bestimmt. Zusätzliche Fragen in `auftrag.txt` dienen dem Gespräch oder dem freiwilligen Logbuch.

| Spur | Ort | Angezeigtes Format | Richtige Eingabe nach `solve` | Ebenfalls gültig |
|---|---|---|---|---|
| 1 | `~` | HH:MM:SS SEKUNDEN | `08:16:54 9` | `8:16:54 9` |
| 2 | `kamera` | KENNUNG AUFNAHME EXPORT | `WEST-04 08:16:40 08:31:22` | auch WEST04 |
| 3 | `funk` | TYP HEX WORT | `PNG C7C0 DREI` | auch 3 |
| 4 | `telegramm` | PLAN GRUPPE | `NOTSTROM FALKE` | — |
| 5 | `westufer` | GEBÄUDE ANZAHL FELD | `KLINIK 6 R42` | auch KRANKENHAUS und sechs |
| 6 | `speicher` | ID STATUS HH:MM:SS | `K8 RUHEMODUS 08:17:07` | — |
| 7 | `empfang` | DATEI HASHENDE HH:MM:SS | `sued.cfg 8cea220b 08:17:06` | auch süd.cfg |
| 8 | `rueckkanal` | FUNKKENNUNG | `M7` | — |
| 9 | `belege` | ADRESSE FEHLER BAND | `173068 PROFIL VERWECHSELT 17` | auch 0x2A40C und BAND 17 |
| 10 | `huelle` | KÜRZEL KONTROLLE | `RH Q` | — |

Großschreibung ignorieren, äußere Leerzeichen entfernen und mehrere Leerzeichen zusammenfassen. Die Stunde darf überall ein- oder zweistellig sein. Reihenfolge und übrige Bestandteile vollständig prüfen. Keine Teiltreffer. Bei Formatfehlern das Schema wiederholen, bei inhaltlich falschen Antworten zum Prüfen der Belege ermutigen. Keine automatische Auflösung und keine Strafe. Bei unbekannten Befehlen `help` vorschlagen.

### Freischaltung und Erzählfolge

1. Nach `solve` für Spur 1 erscheinen Neles Antwort und zwei Ordner, `kamera` und `funk`. Mit `cd` entscheidet das Team, wo es beginnt.
2. Nach dem ersten Treffer eines Paares nur die zugehörige Einzelantwort ausgeben und auf den offenen Partnerordner hinweisen. Nach dem zweiten Treffer zuerst die Einzelantwort, dann die gemeinsame Szene zeigen. Die Spielreihenfolge darf die Texte der anderen Spur nicht verändern.
3. Nach 2 und 3 folgt die Szene mit der Keksdose und die Freigabe von `telegramm` und `westufer`. Nach 4 und 5 folgen Neles Erinnerung, die Sicherungsmeldung und `speicher`. Nach 6 folgen die Messkurve, Neles Rückfrage und `empfang`.
4. Nach Spur 7 ist eine Redaktionspause vorgesehen. Mit `bericht` schreiben oder gleich `sendung` aufrufen. Erst danach erscheinen Rechnung, Korrektur und Fensterszene. Jetzt sind `bilanz` und `nachtrag` verfügbar. `zeitlinie` zeigt nur gesicherte Funde. `hilfe 1` und `hilfe 2` sind gleichwertig mit `hint`.
5. Erst `nachtrag` zeigt die Rückkehr des Wagens und öffnet `rueckkanal` und `belege`. Nach 8 und 9 folgen die gemeinsame Kellerszene und `huelle`. Nach 10 folgen die Abschrift und der vollständige Abspann. Das Archiv bleibt zugänglich.

Nach einem Treffer den aktuellen Ordner beibehalten und die nächsten zulässigen `cd`-Befehle anzeigen. Höchstens zwei ungelöste Spuren sind gleichzeitig zugänglich. Bereits gelöste Spuren bleiben lesbar. Erneutes `solve` dort meldet „Bereits gelöst“ und löst keine Szene aus. Mehrteilige Szenen mit Enter weiterblättern. Lösungsstand und noch ausstehende Szenen gemeinsam speichern, damit ein Neuladen weder einen Text verliert noch Freischaltungen verdoppelt.

## Drehbuch und Fallakte

Für jede Spur den vollständigen Auftrag aus der jeweiligen `auftrag.txt` verwenden. Den gleichlautenden Einstieg im Drehbuch nicht doppelt anzeigen. Für die Spieloberfläche außerdem die jeweiligen Antworten, gemeinsamen Szenen, Messwerte und Schlusspassagen übernehmen. Materialnotizen, Lösungen, Musterbericht, Lehrkrafttexte und Regieanweisungen bleiben außerhalb der Spielausgabe. Der letzte Absatz jeder Auftragsdatei erläutert das Antwortformat und enthält gegebenenfalls Anregungen fürs Logbuch. Das Terminal zeigt Rückmeldungen mit dem Absender `NELE` an. Bereits gelesene Nachrichten bleiben über `status` erreichbar. Der Prolog lässt sich dort ebenfalls nachlesen.

Bei `hint 1` gibt Nele einen Denkanstoß. Mit `hint 2` öffnet sich die passende Seite eines kleinen Handbuchs der Spurensicherung. Die Werkzeugleiste nennt alle Werkzeuge mit knapper Funktion. Die Musterlösungen und die Prüfbilder bleiben bei der Lehrkraft. Die unten genannten Dateien liegen in den nummerierten Unterordnern von `fall/`. Die genauen Terminalnamen stehen in der Tabelle der Antwortformate.

## Erster Akt · Was Ben gehört hat

### 1 · Der Anruf · 3 min

> Ben braucht die erste Lastwarnung auf die Sekunde genau. Im Protokoll stehen auch Warnungen von anderen Stationen. Wann kam der Alarm fürs Stromnetz und wie viele Sekunden später ging das Licht aus?
>
> In systeminfo.txt steht, was LUMA bei uns macht.

**Material.** `einsatz.log` enthält 423 Ereignisse einschließlich vier Warnungen. Alle Zeiten gehören zum selben Tag und derselben Stationsuhr.

- **Denkanstoß** – Welcher Eintrag warnt vor zu viel Last? Eine schwache Batterie am Park ist ein anderes Problem.
- **Methodenhinweis** – Sucht mit grep WARN einsatz.log und grep LICHT einsatz.log. Vergleicht beide Uhrzeiten. Denkt beim Minutenwechsel an die 60 Sekunden.

**Lösung.** `08:16:54 9`. Das Licht ging um 08:17:03 aus. Der Textkanal speichert in diesem Auszug keine sekundengenaue Meldung.

**Nele**

> Neun Sekunden. So lange hab ich gebraucht, um zu kapieren, was dieser gelbe Balken bedeutet. Mir kam das eben viel kürzer vor.
>
> Wartet mal. Ein Stück weiter oben steht „Wartung Ende“. Da war doch heute früh der Wagen mit der kaputten Hecktür. Den hab ich auf dem Weg zur Arbeit gesehen.

**Im Archiv öffnen sich `kamera/` und `funk/`.**

### 2 · Der Wagen an der Schranke · 5 min

> Zwei weiße Wagen sind kurz hintereinander raus. Bei unserem hält ein orangefarbener Spanngurt die Hecktüren zusammen. Die Schranken fotografieren jede Ausfahrt. Ich hab beide Aufnahmen und die Liste der Standorte.
>
> Welche Kamera hat unseren Wagen gesehen? Schickt mir die ursprüngliche Aufnahmezeit und die spätere Exportzeit, beide mit Sekunden. Welche Aufnahme passt zum Wartungsende?

**Material.** `zufahrt_147.jpg` und `zufahrt_148.jpg` tragen verschiedene EXIF-Zeiten. `standorte.txt` ordnet jeder Schranke eine zweite Kamera zu.

- **Denkanstoß** – Auf meinem Handy sehe ich sogar, womit ein Foto aufgenommen wurde. Welcher Wagen hat den Gurt?
- **Methodenhinweis** – Vergleicht in den EXIF-Daten Kameramodell, DateTimeOriginal und ModifyDate. Bei fehlenden Sekunden in Windows mit tools jimpl nur das fiktive Foto hochladen. Das Download-Datum zählt nicht.

**Lösung.** Bild 148, `WEST-04 08:16:40 08:31:22`. Die Aufnahme passt zum Wartungsende. Der andere Wagen verlässt WEST-03 um 08:15:49. Änderbare Metadaten allein beweisen weder Ort noch Urheberschaft.

**Nele**

> WEST-04, alles klar. Ich hol euch die Kontrollbilder von beiden Standorten. In standorte.txt seht ihr, welche Kamera zu eurer Schranke gehört. Merkt euch das Paar.

### 3 · Die Aufnahme, die sich nicht abspielen lässt · 5 min

> Gleich nach der Wartung kam auf dem alten Funkkanal eine zweiteilige Übertragung an. Das Archiv hat früher jeden Eingang als Tonaufnahme abgelegt, sogar die Bilder vom grünen Display.
>
> Der erste Teil lässt sich nicht abspielen. Welcher Dateityp steckt drin? Zum Abgleich brauche ich den Kontrollwert aus dem Dateikopf laut formate.txt und das Wort auf dem Display. Merkt euch auch RX und Kanal.

**Material.** `funk.wav` ist ein PNG. Die vier Hexziffern entstammen dem Prüffeld des IHDR-Blocks und sind nicht aus der Signaturtabelle ablesbar.

- **Denkanstoß** – Selbst wenn ihr das Bild schon sehen könnt, fehlt noch der Kontrollwert. Wo steht der?
- **Methodenhinweis** – Öffnet die Kopie in HexEd.it. Vergleicht die ersten Bytes mit formate.txt und lest dort nach, welche zwei Bytes ihr zusätzlich braucht. Benennt die Kopie passend um und öffnet sie als Bild.

**Lösung.** `PNG C7C0 DREI`. Offset 0x1D und 0x1E. Kanal B, RX 41, Teil 01/02.

**Nele**

> DREI, ausgeschrieben. Kanal B und RX 41 hab ich notiert. So fingen früher die Rätsel auf unseren Funkkarten an. Die mussten wir in der Ausbildung lösen, wenn wir Frühdienst hatten und noch nichts los war.

**Sobald Foto und Funkeingang untersucht sind**

> Ich hab beide Kontrollbilder und den Rest der Funkübertragung. Alles heute Morgen eingegangen. Ich geh kurz rüber in den Schulungsraum. Wenn ich mich recht erinnere, liegen die Karten da noch in einer alten Keksdose.

Im Archiv erscheinen `telegramm/` und `westufer/`.

## Zweiter Akt · Die Fenster am Fluss

### 4 · Die Blechdose · 8 min

> Ich hab die Funkkarte gefunden. Der Kaffeefleck von damals ist immer noch da.
>
> Auf der Rückseite steht, wie wir früher die Sprüche verschickt haben. Im Funkprotokoll stehen zwanzig Textteile. Welcher gehört zum Display? Nutzt Empfangszeit, Kanal und RX-Nummer. Entschlüsselt den Plan und den Namen der Gruppe. Die Zahl vom Display braucht ihr dafür.

**Material.** `telegramm.txt` und `funkkarte.txt`. Der Funkspruch ist Teil des alten Empfangstests.

- **Denkanstoß** – Welcher Schritt kam beim Senden ganz zuletzt? Beginnt beim Empfang damit.
- **Methodenhinweis** – Sucht mit grep nach der Empfangszeit in telegramm.txt. Vergleicht RX und Kanal. Nur die letzte Spalte in CyberChef mit „From Base64“ decodieren. Verschiebt danach jeden Buchstaben um die Displayzahl zurück. Leerzeichen bleiben stehen.

**Lösung.** Kanal B, RX 41, 02/02. `UVJXVldVUlAgSURPTkg=` ergibt `QRWVWURP IDONH`. Drei zurück ergibt `NOTSTROM FALKE`. Base64 ist eine Codierung, Caesar eine einfache Verschlüsselung.

**Nele**

> Falke! So hieß meine Gruppe. NOTSTROM war bei uns das Stichwort für die große Übung am Westufer. Da musste jeder Handgriff sitzen. Ich hatte mir vor lauter Aufregung alle Durchwahlen auf die Hand geschrieben. Nach dem Händewaschen waren sie weg.

### 5 · Am anderen Ufer · 7 min

> Zwei Kontrollbilder von 08:17:03. Findet in standorte.txt bei der Schranke die Partnerkamera und hier in kameraring.txt die zugehörige Datei. Das sind schematische Nachtbilder. Der weiße Punkt heißt, dass die Kamera noch Daten liefert.
>
> Welches Gebäude hat Vorrang? Wie viele große, helle Fenster sind in der obersten Reihe? Gebt auch die Feldkennung oben im Bild an. Was fällt euch an der Reihe auf?

**Material.** `monitor.png` und `display.png` sind 16-Bit-Graustufenbilder. Die Szene belegt nur Werte von 0 bis 28, die Kontrolllampe 65535. Screenshots zerstören die Information. [Kontrollansicht](lehrkraft/tonwerte.png).

- **Denkanstoß** – Der Punkt rechts oben ist weiß. Ist der Rest wirklich überall gleich schwarz? Holt das Original.
- **Methodenhinweis** – Öffnet die PNG in GIMP, behaltet 16 Bit. Farben → Werte, nichtlinear, Gamma 1. Auf der Skala 0–255 den weißen Eingabewert von 255 auf 1 setzen, OK. Erneut öffnen und jetzt auf 28 setzen. Bei einer anderen Skala die Hilfekarte holen.

**Lösung.** WEST-04 gehört zu WEST-02. `monitor.png` zeigt `KLINIK 6 R42` und ein kleines Fenster. Das Licht belegt keine bestimmte Stromquelle.

**Nele**

> Die Klinik. Sechs große Fenster und das kleine rechts daneben. Hinter dem kleinen ist die Stationsküche. Da hab ich schon mal gestanden. Von da aus kann man uns hier oben am Schreibtisch sitzen sehen.

**Sobald Funkwort und Kontrollbild vorliegen**

> Ich glaub, ich weiß wieder, wo ich den Satz schon mal gehört hab.
>
> In meiner ersten Woche saß ich drüben im Schulungsraum. Auf dem Monitor genau dieser Blick über den Fluss. Ich sollte durchgeben, wie viele Fenster im Aufwachraum hell waren. Ich hab sieben gemeldet.
>
> Es sind sechs.
>
> Die Sache war mir damals so peinlich, dass ich auf dem Heimweg extra noch mal über die Brücke gelaufen bin und nachgezählt hab. Das war vor acht Jahren. LUMA gibt's bei uns seit letztem Herbst.

*Im Terminal bleibt die letzte Zeile stehen. Sobald das Team weiterliest, erscheint eine neue Meldung.*

```text
STADTARCHIV    Sicherung abgeschlossen
               speicher.bin    131 072 Byte
```

### 6 · Was nach dem Abschalten blieb · 8 min

> In der Nachbarschaftsgruppe behauptet jemand, LUMA hätte nach der Nachricht ihren Speicher gelöscht. Ben will wissen, ob da was dran ist.
>
> Zum Glück hat der Ersatzrechner noch eine Kopie gesichert. Ich hab mir speicher.bin als Hexdump angesehen. Erst dachte ich, da stehen nur Zahlen. Dann hab ich mitten zwischen den Punkten ein paar Buchstaben entdeckt. Die IT hat mir noch handbuch.txt dazugelegt.
>
> Welche ID verbindet den Plan aus dem Funkspruch mit dem Ziel auf dem Kontrollbild? Schickt mir den letzten belegten Status dieser ID samt Uhrzeit. Was können wir Ben über eine spätere Löschung sagen?

**Material.** `speicher.bin` hat 128 KiB mit 89 lesbaren Blöcken aus zwölf Vorgängen und Systemmeldungen. `handbuch.txt` erklärt Hexdump und die Herkunft der Daten.

- **Denkanstoß** – Wie nennt man eine Zeichenfolge auf Englisch? Sucht die IDs zu euren beiden Funden getrennt. Wo überschneiden sich die Listen?
- **Methodenhinweis** – Holt mit get speicher.bin die Kopie und öffnet tools cyberchef. Datei in Input ziehen, „Strings“ ins Rezept ziehen. Sucht nach PLAN und ZIEL und dann nach der gemeinsamen ID. Vergleicht die Uhrzeiten aller STATUS-Zeilen dieser ID.

**Lösung.** Nur K8 hat um 08:16:55 den Plan NOTSTROM und um 08:16:58 das Ziel KLINIK. Nach BEREIT und AKTIV lautet der letzte Eintrag `K8 RUHEMODUS 08:17:07`. Die Kopie belegt weder Vollständigkeit noch spätere Vorgänge.

**Nele**

> Ruhemodus. Das ist der letzte Eintrag für K8. Was danach mit dem Speicher passiert ist, können wir Ben damit noch nicht sagen.
>
> Die Haustechnik der Klinik fragt, wie knapp es war. Jetzt kommt die Messung des Netzbetreibers. Die hatte die Steuerung heute Morgen nicht. Was fällt euch auf?

```text
NETZBETREIBER FALKENBRÜCK   Messstelle West / eigener Messkreis
08:16:53   61 %
08:16:54   61 %
08:16:55   60 %
Grenzwert  95 %
```

> Welchen Wert hat der Netzbetreiber um 08:16:54 gemessen? Schaut im Speicher nach QUELLE. Kam die Warnung von einem Messwert oder von der Vorhersage?
>
> Auf eurem Foto fährt kurz davor der Wartungswagen vom Hof. Ich frag die Werkstatt. Ben hat schon den Stift in der Hand.

## Dritter Akt · Die zweite Uhr

### 7 · Alarm bei 61 Prozent · 14 min

> Die Werkstatt hat angerufen. Bei der Wartung hat LUMA eine Konfigurationsdatei (.cfg) geladen. Sie legt fest, woher LUMA die Messwerte bekommt.
>
> Der Steuerrechner war hin. Die Werkstatt hat einen Rechner aus dem Schulungsraum eingebaut. Dort waren die Ausgänge vom Netz getrennt. Hier hängen sie am Stadtnetz! Die Sicherung hat alle sechs Profile in denselben Ordner gepackt. Auf dem Empfangsbeleg in leitstelle.txt fehlt das Ende der Prüfsumme.
>
> WESTUFER, so hieß unsere Übung. Über den Textkanal der Übung schrieben uns die Ausbilder ins selbe Meldungsfenster, in dem heute „Nele, du hast die Küche mitgezählt.“ stand. Für spätere Kurse haben sie den Schluss als kurzen Systemtest digitalisiert, mit Funkrätseln und Text.
>
> Welche Datei wurde geladen? Ergänzt die acht fehlenden Hexziffern und berechnet die Uhrzeit des Satzes mit Sekunden. In handbuch.txt steht der Ablauf. Die Klinik hat versorgung.csv geschickt. Was können wir davon auf Sendung sagen?

**Material.** `leitstelle.txt`, `versorgung.csv`, `handbuch.txt` und sechs Profile. Nur Kopien mit unveränderten Zeilenenden verwenden. Die 56 sichtbaren Stellen reichen zur eindeutigen Zuordnung innerhalb dieser sechs Kandidaten. Das ist kein vollständiger Integritätsnachweis.

| Datei | TEST | Wartezeit | Bedeutung |
|---|---:|---:|---|
| `nord.cfg` und `park.cfg` | 0 | 14 bzw. 30 s | Livebetrieb, Wartezeit ohne Wirkung |
| `sued.cfg` und `ost.cfg` | 1 | 14 s | Beide würden um 08:16:54 starten |
| `hafen.cfg` | 1 | 20 s | Beginn um 08:17:00 |
| `reserve.cfg` | 1 | 30 s | Beginn um 08:17:10 |

- **Denkanstoß** – Welche Profile passen zeitlich? Wie erkennt ihr bei gleicher Startzeit die tatsächlich empfangene Datei? Die zweite Uhr zählt erst ab Beginn des Ausschnitts.
- **Methodenhinweis** – Mit get DATEINAME die passenden .cfg-Dateien einzeln holen. In tools cyberchef jede Originaldatei in Input ziehen, „SHA2“ mit 256 Bit. Vergleicht alle 56 lesbaren Zeichen und übernehmt die letzten acht vom passenden Ergebnis. Rechnet Empfang plus Wartezeit plus Zeit bis zum Öffnen des Textkanals.

**Lösung in drei Schritten**

1. `sued.cfg` passt als einzige Datei zum lesbaren Teil. SHA-256 ergibt `f32e9174e9fe85edf8613e5ed6b539865fbacd3fe83624773b8de3ed8cea220b`.
2. 08:16:40 + 14 s + 12 s ergibt `sued.cfg 8cea220b 08:17:06`. Für die Reserve ergäbe sich 08:17:22.
3. Der Netzbetreiber meldet 61 Prozent statt 95. Der Netzwächter nennt als Quelle den Messwert. Die Übung ersetzte die Messdaten. Die feste Schutzschaltung reagierte auf die eingespielte Last. Die Prüfsumme allein verrät nicht, wer die Datei ausgewählt hat.

**Nele**

> Der Beleg ist wieder vollständig. Ben wartet. Was erklärt den Alarm und welche Meldung kam zuerst? Sammelt zwei Belege und eine offene Frage. Mit bericht könnt ihr schreiben. Mit sendung hört ihr anschließend Bens Fassung, auch ohne Entwurf.

*Auf dem Bildschirm stehen die beiden Zeitreihen nebeneinander.*

```text
ÜBUNG      HEUTE       BEOBACHTUNG
+00:00     08:16:54    K8 meldet die Lastgrenze
+00:09     08:17:03    Die Laternen gehen aus
+00:12     08:17:06    „Nele, du hast die Küche mitgezählt.“
+00:13     08:17:07    K8 wechselt in den Ruhemodus
```

> Ich habe die Uhrzeiten verglichen. Das Übungsprofil lief auf dem Ersatzgerät am echten Netz. Es lieferte dem Netzwächter die alte Lastwarnung. Die Schutzschaltung reagierte darauf und trennte die Laternen.
>
> Mit dem Textkanal passt es auf die Sekunde. Aber wer hat den Satz geschrieben? Ich würd zu gern wissen, ob die meinen ersten Dienst noch irgendwo auf Band haben.

#### Die Meldung für Radio Falkenbrück

Vor Bens Korrektur können die Teams mit `bericht` drei bis vier Sätze mit zwei Belegen und einer offenen Frage entwerfen. Mit Esc zurück, dann `sendung`. Auch ohne Entwurf geht es mit `sendung` direkt weiter. Der Text bleibt lokal und lässt sich später ändern.

**Mögliche Fassung für die Lehrkraft**

> „In Falkenbrück ist heute Morgen eine Übung im laufenden Stromnetz gestartet. Zum lesbaren Teil der Prüfsumme passt von den sechs Dateien nur ein Übungsprofil. Obwohl der Netzbetreiber nur 61 Prozent Last maß, löste der eingespielte Messwert die Schutzschaltung aus. Die Küchenzeile erschien drei Sekunden nach dem Lichtausfall. Wer sie schrieb, ist noch offen.“

**Zurück in der Leitstelle**

> **Ben, auf Sendung** — „Und noch eine Korrektur in eigener Sache. Wir haben vorhin berichtet, LUMA habe sich vor dem Ausfall an eine Mitarbeiterin gewandt. Die Nachricht erschien drei Sekunden danach. Die Schutzschaltung reagierte auf einen Messwert aus einer Übung. Für eine persönliche Nachricht der KI haben wir keinen Beleg. Wer den Satz geschrieben hat, wissen wir bisher nicht.“
>
> **Nele** — „Wir haben am Ersatzplatz die Laternen von Hand wieder eingeschaltet. Die Klinik hatte durchgehend Strom. LUMA bleibt offline, das Profil ist gesperrt. Vor dem Neustart prüfen zwei Leute gemeinsam die Datenquelle und die Ausgänge. Und wisst ihr, was Ben noch gehört hat? Diesen dumpfen Schlag, kurz bevor ich was gesagt hab. Ich hab eben unter den Tisch geschaut. Da liegt meine Maus.“

Nele öffnet das Fenster einen Spalt. Der Nebel hat sich vom Fluss zurückgezogen. Auf der anderen Seite der Brücke erkennt sie jetzt mit bloßem Auge die sechs hohen Fenster der Klinik. Am kleinen Fenster daneben steht jemand mit einer Tasse in der Hand.

```text
HAUPTFALL GELÖST    ✓ 7 von 7 Hauptspuren
„Wer hat den Satz mit der Küche geschrieben?“, fragt Nele.
Lust auf drei weitere Rätsel im Archiv? Tippt nachtrag und drückt Enter.
```

Hier endet der gemeinsame Fall. Die Klasse kann mit der Radiomeldung in die Auswertung gehen. Wer noch Zeit hat, ruft mit `nachtrag` den „Nachtrag der Frühschicht“ auf.

## Nachspiel · Die Unterschrift

> **Nele** — „Die Leute vom Wagen sind wieder auf dem Hof. Die Hecktür geht übrigens immer noch nicht auf. Einer von denen hat mir durch die Seitentür die Speicherkarte aus dem Funkgerät gereicht. Da sind die Anmeldung und die Belege von heute früh drauf.“
>
> „Im Keller gibt's ein Regal mit den alten Übungen. Für jeden Funkplatz steht da eine Schachtel mit 24 Bändern. Ich brauch die Funkkennung und die Bandnummer vom Beleg, sonst sitz ich morgen noch hier unten.“

Die Teams erhalten `rueckkanal/` und `belege/`. In beiden Ordnern steht auf dem Deckblatt dieselbe Vorgangsnummer `FB-1211-0640`.

### 8 · Die Spur im Pfeifen · 5 min, optional

> Hört sich an, als würde jemand mit einer Gabel über einen Teller fahren. Lasst die Lautsprecher ruhig aus. Die alten Geräte zeigten die Töne auf einem kleinen Bildschirm.
>
> Auf der Karte sind drei Anmeldungen hintereinander. Welche Funkkennung gehört laut vorgang.txt zu unserem Wartungswagen? Ein Buchstabe und eine Ziffer.

**Material.** `rueckkanal.wav` enthält 20 Sekunden Mono-PCM mit 44,1 kHz. Die Positionen in `vorgang.txt` zählen ab Dateibeginn. [Kontrollansicht](lehrkraft/spektrum.png).

- **Denkanstoß** – Auf dem Bildschirm liefen hohe Töne oben, tiefe unten. Wo müsste die Anmeldung unseres Wagens stehen?
- **Methodenhinweis** – In Audacity im Spurmenü Spektrogramm wählen. Lineare Frequenzskala bis 4000 Hz. Die Spur höher ziehen. Den Abschnitt aus vorgang.txt markieren und auf die Auswahl zoomen.

**Lösung.** M9, M7, M2. Für FB-1211-0640 ist nur der Abschnitt 8,50 bis 11,75 s relevant, also `M7`. Waagerecht läuft die Zeit, senkrecht die Frequenz.

**Nele**

> M7. Das ist der Funkplatz aus dem alten Schulungswagen. An der Schranktür klebt immer noch der Aufkleber „Bitte fest drücken“. Man muss unten links drücken und gleichzeitig am Griff ziehen.

### 9 · Die Rückseite der Quittung · 7 min, optional

> Auf der Werkstattkarte geht bei mir bloß ein Schraubenschlüssel auf. Das alte Programm hat die Belege direkt ans Vorschaubild gehängt. Laut Werkstatt steht unser Fehler schon seit heute früh auf einer der fünf Quittungen.
>
> Für den Import brauche ich die Startadresse des ZIP-Archivs, gezählt ab null. Gebt sie dezimal oder als Hexzahl mit 0x an. Welcher Fehler und welche Bandnummer gehören zum Vorgang auf dem Deckblatt vorgang.txt?

**Material.** `beleg.png` enthält eine 512 × 512 Pixel große Vorschau und ein ZIP mit fünf komprimierten Belegen. `formate.txt` ergänzt die Signaturen um PNG-Ende und ZIP-Anfang.

- **Denkanstoß** – Woran erkennt ihr, wo ein Bild aufhört? Zwei Belege können denselben Fehler haben.
- **Methodenhinweis** – In HexEd.it nach den letzten acht PNG-Bytes aus formate.txt suchen. Adresse des direkt folgenden ersten ZIP-Bytes ablesen, etwa 0x1F für 31. Ab diesem Byte bis zum Dateiende als fund.zip speichern und entpacken. Vergleicht die vollständige Vorgangsnummer.

**Lösung.** Bei 173068 (0x2A40C) beginnt `50 4B 03 04`. Falls der Zuschnitt stockt, eine Kopie als ZIP mit 7-Zip öffnen. Die Adresse bleibt erforderlich. Nur Beleg 52 gehört zu FB-1211-0640. Übernahme 08:16:40, Fehlervermerk 08:23:11. Antwort `173068 PROFIL VERWECHSELT 17`.

**Nele**

> „Profil verwechselt.“ Das war also der Nachtrag. Ich leg ihn zum Bericht. Und die 17 hab ich mir auch aufgeschrieben.

**Sobald Kennung und Beleg vorliegen**

> M7, Band 17. Gefunden. Das ist das Original der zwanzigminütigen Übung. Auf dem Rechner sind nur die letzten dreizehn Sekunden als Test gelandet. Hier auf dem Band steht auch, wer damals geschrieben hat. Da steht der 12. November 2018 drauf. Mein erster Montag in der Leitstelle.
>
> An dem Morgen hat's in Strömen geregnet. Ich hatte die Schuhe auf die Heizung gestellt und bin auf Socken in den Schulungsraum. Auf einem von den Stühlen lag schon ein trockenes Paar. Meine Ausbilderin kam bei jedem Wetter mit dem Fahrrad. Die hatte für alles Ersatz dabei.
>
> Ich glaube, ich weiß, von wem der Satz ist. Ich würd's gern nachprüfen, bevor ich Ben wieder irgendwas erzähle.

### 10 · Mit zwei Buchstaben unterschrieben · 8 min, optional

> Ich muss das Band erst zurückspulen. Wisst ihr, was ich in der Hülle gefunden hab? Die Archivkarte und eine Seite aus meinem alten Kursheft!
>
> Wir hatten damals ein Spiel. Nach jeder Übung hat die Kursleitung ihr Kürzel im Brückenbild auf dem Archivcomputer versteckt. Wer es vor dem Abspielen fand, durfte die nächste Übung leiten.
>
> Ich schick euch brueckenbild.png und die Farbwerte der Bildpunkte in farbwerte.csv. In archivkarte.txt steht, wo ihr suchen müsst. In kursheft.txt erkennt ihr sogar noch meine Randnotiz.
>
> Welches Kürzel und welcher Kontrollbuchstabe gehören zu unserer Aufnahme? Schickt sie mit einem Leerzeichen dazwischen.

**Material.** `brueckenbild.png` hat 24 × 24 Pixel. Die CSV enthält alle Kanäle als barrierearme Alternative. Jeder der acht Kursleitercodes steht neunmal im Bild. Mit der Pipette ohne Mittelung kann das Team einzelne Werte nachprüfen.

- **Denkanstoß** – Schaut in archivkarte.txt. Was verrät die Funkkennung aus Spur 08 und was die Bandnummer aus Spur 09?
- **Methodenhinweis** – Sucht in farbwerte.csv die Zeile für Band und Farbe. Gerade Werte ergeben 0, ungerade 1. Lest von links nach rechts und übersetzt drei Achtergruppen mit der ASCII-Tabelle in kursheft.txt.

**Lösung.** M7 → Rot. Band 17 → Bildzeile 17 (y = 16 ab null). `grep 17;Rot farbwerte.csv` ergibt für die letzten Bits `01010010 01001000 01010001`. Antwort `RH Q`. Das Kürzel reicht nicht als Beleg. Erst Wortlaut und Zeitpunkt in der Abschrift bestätigen die Herkunft.

**Nach der Eingabe von `RH Q`**

> **Nele** — „Ruth Hansen. Ich hab ihre Nummer noch im Telefon. Einen Moment, das Band läuft.“

```text
STADTWERKE FALKENBRÜCK      FUNKPLATZ M7    BAND 17
12.11.2018                  Übung Westufer
Leitung                     RH / Ruth Hansen
Textkanal                   Abschrift / Schlussausschnitt

−00:35   RH        Nele, wie viele Fenster im Aufwachraum sind hell?
−00:09   NV        Sieben.
+00:00   SYSTEM    LASTGRENZE / Beginn Systemtest
+00:09   SYSTEM    STRASSENLICHT AUS
+00:12   RH        Nele, du hast die Küche mitgezählt.
+00:13   SYSTEM    RUHEMODUS
```

> **Nele** — „Sogar den Punkt hat sie gesetzt. Ruth hat beim Funken immer ganze Sätze geschrieben. Einmal hat sie mir eine Nachricht hinterhergeschickt, weil sie ein Komma vergessen hatte.“

Die Teams können im Logbuch die beiden Zeilen zitieren, die zusammen die Herkunft der Nachricht belegen. Das Kürzel allein reicht dafür nicht aus. Entscheidend sind der Wortlaut in der Abschrift und der Zeitpunkt, zu dem das Übungsprofil den Textkanal einblendet.

#### Abspann · Ein Anruf nach acht Jahren

Als Ruth ans Telefon geht, hört Nele im Hintergrund Geschirr klappern.

„Ruth? Hier ist Nele Vogt. Ich weiß nicht, ob du dich noch an mich erinnerst. Damals, in der Leitstelle …“

„Du hast noch ein Paar Socken von mir.“

Nele lacht so laut, dass sich am Nachbartisch jemand umdreht.

„Ich hab gerade unsere erste Übung vor mir. Die mit den Fenstern. Weißt du noch, wieso wir die damals überhaupt zählen mussten?“

„Weil die Anzeige hin war. Ich dachte, eine von euch steht auf und guckt aus dem Fenster. Aber ihr habt zu dritt vor diesem winzigen Monitor gehockt.“

Nele schaut über den Fluss. In der Scheibe der Stationsküche kippt gerade der obere Flügel nach innen.

„Ruth, ich muss dir erzählen, was heute Morgen passiert ist.“

*Die Verbindung zum Archiv bleibt offen. Unter dem letzten Eintrag stehen `log` und `export`.*

## Ermittlungslogbuch

> **Nele** — „Wenn Ben mich nachher fragt, woher wir das wissen, muss ich die Stelle wiederfinden. Schreibt mir bitte die Datei dazu. Und wenn ihr bei etwas nur eine Vermutung habt, schreibt das ruhig genau so hin.“

Alle Einträge sind freiwillig. `log` öffnet im Terminal die Notizen zur aktuellen Spur. Spurnummer und die zugehörigen Beweisdateien ohne `auftrag.txt` stehen bereits darüber. Ein optionales Teamkürzel ersetzt Klarnamen. Drei freie Textfelder nehmen Methode, Beobachtung und Deutung auf. Mit Tab und Umschalt+Tab zwischen Feldern wechseln. Enter fügt einen Zeilenumbruch ein. Änderungen laufend zwischenspeichern. Esc kehrt zur Befehlszeile zurück. Die Leseansicht bleibt nach Esc in der Seitenleiste sichtbar und wechselt beim Ordnerwechsel zur aktuellen Spur. Alle bisherigen Einträge bleiben über den betreffenden Ordner erreichbar.

`bericht` öffnet ab der Redaktionspause ein eigenes Textfeld mit Bens Notizzettel und denselben Tasten. Keine automatische Bewertung, keine Übermittlung. `export` lädt jederzeit eine UTF-8-Textdatei `LUMA-Logbuch.txt` mit optionalem Kürzel, den schon zugänglichen Spuren und ihrem Status, eigenen Notizen und einem gegebenenfalls vorhandenen Radiotext herunter. Keine Musterlösungen, Befehlsverläufe oder noch gesperrten Spuren exportieren.

| Spur / Datei | Methode | Beobachtung | Schlussfolgerung oder offene Frage |
|---|---|---|---|
| Tutorial / tutorial.txt | cat | „Verbindung steht“ | Der Test meldet eine Verbindung. Zu wem? |
| … | … | … | … |

### Bens Notizzettel für die Sendung

> Was ist heute Morgen auf der Brücke passiert?  
> Welche beiden Funde überzeugen euch davon?  
> Was würdet ihr noch nicht auf Sendung sagen?

### Die letzten zehn Minuten

- Drei Minuten für zwei Radiotexte und den Vergleich mit Bens Korrektur. Was war zu welchem Zeitpunkt belegbar?
- Zwei Minuten für Codierung, Verschlüsselung, Dateisignatur, Metadaten und versteckte Informationen. Als Gesprächskarten dienen die Beispiele in der [Lehrkraftanleitung](lehrkraft/README.md).
- Vier Minuten für die Verantwortung. Wo liegt der Unterschied zwischen KI-Prognose, Messwert und fester Regel? Was belegt die Prüfsumme über die handelnde Person? Welche Prüfung hätte den Fehler verhindert? Welche Absicht hat das Radio unterstellt?
- Eine Minute für `export` und auf geteilten Rechnern `reset`.

### Befundkarte

**Nur für die gemeinsame Auflösung.** Ab Minute 75 bei Bedarf die bis dahin bekannten Spuren im Plenum zusammentragen. Fehlende Informationen anhand der Karte ergänzen. Die Lehrkraft kann die Messkurve aus `fall/07_empfang/leitstelle.txt` und den Ablauf aus `fall/07_empfang/handbuch.txt` zeigen und die Lösung von Spur 7 mit der Klasse besprechen. Der Nachtrag bleibt eine freiwillige Vertiefung. Die Karte ist keine Spielfunktion.

> **Schichtübergabe West**  
> 08:16:40 · Wartung beendet. Auf dem Foto von WEST-04 ist der Wagen an der Schranke zu sehen.  
> 08:16:54 · Erste Lastwarnung. Der Funkspruch ergibt nach dem Decodieren und Verschieben um DREI das Wort NOTSTROM.  
> 08:17:03 · Straßenlicht aus. Das Kontrollbild zeigt die KLINIK mit sechs großen Fenstern und einem kleinen Küchenfenster. Nele kennt diesen Blick aus ihrer Ausbildung.  
> 08:17 Uhr · Zeitpunkt noch zu berechnen. Auf Neles Bildschirm steht „Nele, du hast die Küche mitgezählt.“<br>
> 08:17:07 · Der Vorgang K8 im Speicher meldet RUHEMODUS. Beim Netzbetreiber lag die Last zur Zeit der Warnung bei 61 Prozent.  
> **Offen bleibt, welches Profil um 08:16:40 geladen wurde.**

## Umsetzung und Betrieb

**Auslieferung.** Eine statische Anwendung mit HTML, CSS und JavaScript. Der veröffentlichbare Ordner `dist/` enthält `index.html`, die benötigten lokalen Ressourcen und die vorgesehenen Downloads. Alle Ressourcen relativ zum Anwendungsordner adressieren, damit auch ein Link wie `https://schule.example/informatik/luma/` funktioniert. Die Schule benötigt weder Serverlogik noch eine installierte Laufzeit auf den Schülerrechnern. Referenz sind aktuelle Desktopbrowser unter Windows. Keine Accounts, zentrale Abgabe, Telemetrie oder externe Schrift- und Skriptdienste. Analysewerkzeuge sind die einzige vorgesehene Nutzung externer Angebote.

**Inhalte und Dateien.** Auftrag, Dateiliste, zwei Hinweise, Lösung, Einzelantwort und Übergänge je Spur getrennt von der Darstellung pflegen. Die 42 Dateien der zehn Spuren sowie `fall/probe.txt` bereitstellen. Bei den zehn Aufträgen entfallen im Web die Unterrichtsnotizen. Im Web erhalten mehrfach vorkommende Downloadnamen die Spurnummer. Der Server liefert die Kopien und komprimierten Abschnitte mit neutraler Dateiendung aus. Die Dateinamen im Terminal bleiben unverändert. Weder `KONZEPT.md`, `lehrkraft/`, die Gesamt-ZIP noch das alle Spuren verratende `Hilfen.html` ausliefern. `fall/Logbuch.txt` ist nur die Papieralternative. Das Spiel erzeugt seinen Export selbst. Die Oberfläche steuert die Freigaben. Wer gezielt die statischen Dateien oder den Quelltext untersucht, kann spätere Inhalte finden. Das Spiel ist für eine unbenotete Ermittlung gedacht.

**Sitzung.** Je Browserprofil und Anwendungspfad einen versionierten lokalen Spielstand führen. Nach jeder Änderung gelöste Spuren, aktuellen Ordner, Nachtragsstatus, Leseposition, bisherige Nachrichten, Entwürfe und Einstellungen speichern. Nach Neuladen zunächst `weiter` und `reset` anbieten, ohne private Notizen anzuzeigen. Bei blockiertem Speicher im Arbeitsspeicher weiterspielen und auf den Verlust beim Neuladen sowie `export` hinweisen. Bei unbekanntem Speicherformat verständlich auf das Problem hinweisen und vor dem Zurücksetzen bestätigen lassen. Beim Zurücksetzen nur den eigenen Spielstand löschen, den angezeigten Verlauf und die Eingabehistorie leeren und zum Startbildschirm zurückkehren. Freitext, Dateiinhalte und Befehle immer als Text darstellen.

**Lieferumfang der Entwicklung.** Vollständiger Quellcode, veröffentlichbarer Ordner, kurze deutsche Anleitung für lokalen Test und Bereitstellung im Schulnetz sowie ausführbare Tests für Befehle, Lösungen und Freischaltungen. Das Spiel lokal testen. Eine Veröffentlichung auf dem Schulserver ist ein eigener Schritt.

### Abnahme der Webanwendung

- [ ] Über einen Unterpfad starten. Am Beamer Prolog und Tutorial ohne Fortschritt durchlaufen. Am Team-PC allein mit der Tastatur von `start` bis zum Abspann kommen. Bei 1366 × 768 und vergrößerter Schrift bleiben Eingabe und Hinweise erreichbar.
- [ ] Für jede Spur richtige Eingaben, erlaubte Varianten, falsche Antworten und fehlende Bestandteile testen. `solve 08:17:04` muss in Spur 1 scheitern, `solve png c7c0 3` in Spur 3 gelingen. Weder Fehler noch Hinweise ändern den Fortschritt.
- [ ] Alle acht Kombinationen der drei Reihenfolgeentscheidungen prüfen. Kein verfrühter Zugriff über `ls`, `cd`, Tab, `status`, `cat`, `get` oder `hint`. Bereits gelöste Spuren und Wiederholungen dürfen keinen Übergang verdoppeln.
- [ ] Zwei komplette Durchläufe testen. Einer kommt ohne Logbuch, Bericht und Kürzel bis zum Abspann. Der andere enthält Umlaute und mehrzeilige Notizen. In beiden erscheint Bens Korrektur genau einmal. Der Nachtrag beginnt nur auf Eingabe.
- [ ] Nach einer einzelnen gelösten Parallelspur, mitten in einer Szene, beim Bearbeiten eines Berichts und nach dem Hauptfall neu laden. Fortschritt und Texte prüfen. Fehlenden Browserspeicher, Abbruch von `reset` und bestätigtes Zurücksetzen testen.
- [ ] `python3 lehrkraft/pruefen.py` überprüft das vorhandene Unterrichtsmaterial. Zusätzlich alle 43 Downloads mit ihren Vorlagen vergleichen, bei Aufträgen ohne Unterrichtsnotizen. Die Materialprüfung allein bestätigt noch keine Browserfunktion.

### Beim Probelauf auf die Geschichte achten

- [ ] Die Spuren 2 und 3, 4 und 5 sowie 8 und 9 in beiden Reihenfolgen durchspielen. Keine der Einzelantworten darf den jeweils anderen Fund voraussetzen.
- [ ] Funkbild und Telegramm stammen aus der alten Übung. Im Empfangsprotokoll tragen sie die heutige Empfangszeit 08:16:54. Das Foto der Schranke, das dunkle Kontrollbild und die Messkurve sind aktuell. Die damaligen Sendezeiten und das Datum der alten Aufnahme erst im Nachspiel zeigen.
- [ ] Bei `monitor.png` nach dem Aufhellen sechs große Fenster und ein kleines zählen. Das Küchenfenster muss auch auf dem hintersten Platz im Raum erkennbar sein.
- [ ] Den Nachtrag vom Wartungsplatz erst nach der Radiomeldung zeigen. Die Quittung enthält die Nummer des Bands. Die Funkkennung lässt sich nur aus dem Mitschnitt ablesen.

### Vor dem ersten Unterrichtstest

- [ ] Spiel unter einem Schülerkonto öffnen. Downloads, sichtbare Dateiendungen, Hilfen, Tastatursteuerung, Export, Neuladen und Löschen des Spielstands testen.
- [ ] Alle Dateien über den tatsächlichen Downloadweg prüfen. EXIF, PNG-Anhang, Rotwerte und die SHA-256-Werte aller sechs Profile dürfen sich nicht ändern. Für Rätsel 7 die Originaldateien direkt in CyberChef laden.
- [ ] GIMP und Audacity starten, Menübezeichnungen der installierten Version prüfen. Spektrogramm ohne Ton und auf dem Schulmonitor testen.
- [ ] Links im Schulnetz prüfen. Nur die eigens erzeugten Spieldateien verwenden. Jimpl erfordert einen Upload. Für die lokale Variante Windows-Details vorab prüfen. [CyberChef](https://github.com/gchq/CyberChef) kann auch lokal bereitgestellt werden.
- [ ] Papierlogbuch, Befundkarte für das Finale und Ausdrucke der Werkzeugansichten als Reserve vorbereiten. Bei Ausfall der Webtools die Ausdrucke zur Auswertung nutzen.
- [ ] Ein unerfahrenes Testteam spielen lassen. Zeiten einschließlich Werkzeugwechsel und Protokoll messen. Falls die Gruppe bis Minute 56 noch nicht bei Spur 7 ist, das Bedienproblem notieren und die gemeinsame Auflösung vorbereiten. Beim nächsten Test zuerst die betroffenen Werkzeuge vorab öffnen.


### Bedienung mit drei bis fünf Teams erproben

Den Teams den Spielzugang geben und sie zunächst selbst entscheiden lassen, wie sie einsteigen. Pro Team ein Kürzel, die Fenstergröße und die beobachteten Hürden festhalten. Keine Namen oder persönlichen Dateien erfassen. Bei Bedarf helfen und die Art der Hilfe notieren.

| Beobachtung | Ohne Hilfe, mit Hilfe oder noch offen | Zeitverlust durch Bedienung |
|---|---|---|
| Findet das Team Eingabe und Tutorial? | | |
| Reicht es eine Antwort selbstständig ein? | | |
| Unterscheidet es Eingabefehler und falsche Befunde? | | |
| Findet es die heruntergeladene Kopie und kehrt es zum Terminal zurück? | | |
| Erkennt es nach der ersten Lösung beide offenen Spuren? | | |
| Findet es die Bedienhilfe und die beiden fachlichen Hinweise? | | |
| Kann es am Ende seine Erklärung mit zwei Belegen begründen? | | |

In der Nachbesprechung eine Stelle zeigen lassen, an der die Gruppe unsicher war. Bedienprobleme und fachliche Schwierigkeiten getrennt auswerten.
