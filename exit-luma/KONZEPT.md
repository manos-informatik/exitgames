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

Auf dem Stadtplan an der Wand läuft ein schmaler gelber Balken nach rechts. Nele greift nach der Maus. Das Spiralkabel des Hörers spannt sich quer über den Schreibtisch. Draußen geht die erste Laterne aus, gleich darauf die zweite. Für einen Augenblick sieht sie noch den roten Schirm im Schein eines Busses.

Dann spiegelt sich im Fenster nur noch der helle Schriftzug über ihrem eigenen Kopf.

**LUMA · STADTWERKE FALKENBRÜCK**

Etwas fällt mit einem dumpfen Klack unter den Tisch.

„Bist du noch dran?“, fragt Ben.

Nele schaut zum Meldungsfenster. Seit LUMA im Einsatz ist, liest sie dort jeden Morgen die Meldungen der Stadt-KI. Früher kamen über dasselbe Fenster auch Nachrichten von den Einsatzkräften und der Übungsleitung. Jetzt steht da eine einzige Zeile.

```text
08:17:06    Nele, du hast die Küche mitgezählt.
```

Nele beugt sich vor. Gerade als sie die Zeile markieren will, springt die Anzeige um.

```text
08:17:07    VERBINDUNG ZU LUMA GETRENNT
```

„Woher weiß die denn, wie ich heiße?“, sagt sie.

Am anderen Ende der Leitung hört sie die ersten Takte der Morgennachrichten.

---

**08:31 Uhr · Radio Falkenbrück, Sondermeldung**

> „In weiten Teilen von Falkenbrück ist heute Morgen die Straßenbeleuchtung ausgefallen. Nach Angaben einer Mitarbeiterin der Leitstelle hat die städtische KI LUMA unmittelbar davor eine persönliche Nachricht an sie gerichtet. Ob LUMA gezielt in die Stromversorgung eingegriffen hat, ist noch unklar.“

**08:33 Uhr · Eingang im Stadtarchiv**

```text
Absender    Nele Vogt, Leitstelle West
An          Digitale Spurensicherung
Betreff     Die Reihenfolge stimmt nicht
Anlage      Sicherung der Frühschicht [schreibgeschützt]
```

> Die Laternen waren schon aus, als der Satz kam. Da bin ich mir ziemlich sicher. Ich hab Ben eben zurückgerufen. Er will das in der nächsten Sendung richtigstellen, wenn ich ihm sagen kann, was wann passiert ist.
>
> Bei uns läuft inzwischen alles über den Ersatzplatz. Da kann ich euch die alten Aufzeichnungen raussuchen. Könnt ihr sie für mich durchgehen? Mir geht dieser blöde Satz nicht mehr aus dem Kopf.

*Hier übernehmen die Teams. Mit `cat auftrag.txt` lesen sie Neles erste Nachricht im Archiv.*

## Was in dieser Frühschicht passiert ist

**Nur für die Lehrkraft.** Die folgenden Abschnitte enthalten die Auflösung und die Vorlagen für die spätere Spielentwicklung. Die [Beweisdateien](fall/) liegen nach Spuren sortiert vor. Die [Fallakte für die Teams](LUMA-Fallakte.zip) enthält zusätzlich zu den Spuren das Logbuch, eine Beispieldatei und ein aufklappbares Hilfenblatt. Die Webanwendung liegt in `dist/`. Für einen Probelauf ohne Terminal gibt es [eine kurze Anleitung](lehrkraft/README.md). Bei der Veröffentlichung bleibt diese Datei außerhalb des Spielverzeichnisses.

In Falkenbrück überwacht LUMA das Stromnetz. Bei einer drohenden Überlast kann sie vorübergehend die Straßenbeleuchtung abschalten, um Strom für die Klinik am Westufer freizuhalten. Die Klinik liegt gleich hinter der Brücke. Im dritten Stock gehen sechs Fenster des Aufwachraums zum Fluss hinaus. Daneben sitzt ein einzelnes, kleineres Fenster. Dahinter kocht die Frühschicht Kaffee.

An Neles erstem Ausbildungstag fiel die Anzeige für die Klinik aus. Ruth Hansen, ihre Ausbilderin, ließ sie die hellen Fenster des Aufwachraums zählen. Nele zählte auf dem Kamerabild nach und meldete sieben. Ruths Antwort landete zusammen mit dem übrigen Funkverkehr in der Aufzeichnung. Später verwendeten die Stadtwerke die Aufzeichnung für weitere Jahrgänge. Auch der alte Textkanal lief beim Abspielen mit.

Jahre später liegen nach einem Austausch am Wartungsplatz zwei Konfigurationsdateien im selben Ordner bereit. Um 08:16:40 lädt die Frühschicht versehentlich das Übungsprofil in die laufende Anlage. Vierzehn Sekunden darauf beginnt die Aufzeichnung. Die simulierte Lastwarnung erreicht LUMA wie eine echte Messung. Die Straßenlaternen gehen aus. Zwölf Sekunden nach Beginn der Übung erscheint Ruths Satz im gemeinsamen Meldungsfenster. Eine Sekunde später wechselt LUMA planmäßig in den Ruhemodus. Die Anzeige trennt die Verbindung.

Die Teams klären im **Hauptfall**, warum die Stadt im Dunkeln lag. Am Ende können sie auch erklären, wie eine alte Textzeile auf den Bildschirm gelangt sein könnte. Im **Epilog** finden sie die Originalaufzeichnung mit dem Namen der Absenderin. Erst jetzt lässt sich die Vermutung belegen.

### Die entscheidenden Sekunden

| Ortszeit | Vorgang | Woher die Teams davon erfahren |
|---|---|---|
| 08:16:40 | Wartungsende und Übernahme des Profils | Einsatzprotokoll, Foto und Prüfsumme |
| 08:16:54 | Beginn der Übung, erste Lastwarnung | Einsatzprotokoll und Speicher |
| 08:17:03 | Straßenlicht aus, Klinik bleibt versorgt | Protokoll, Kontrollbild und Speicher |
| 08:17:04 | Verbindung instabil | Einsatzprotokoll |
| 08:17:06 | Textzeile aus der alten Übung | Protokoll, Neles Erinnerung, später der Textkanal |
| 08:17:07 | Ruhemodus, Ende der Verbindung | Speicher und Einsatzprotokoll |

Alle Zeiten im aktuellen Einsatz stammen von derselben Stationsuhr. In der alten Aufzeichnung läuft eine zweite Uhr ab Übungsbeginn. Beim Abspielen zeigt die Leitstelle nur die jeweils jüngste Zeile an. Erst bei +00:12 wird das Textfenster sichtbar. Bei der Auswertung zunächst die Spalte mit den Quellen verdecken und die Teams die passenden Funde zuordnen lassen.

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
| 1 · Einstieg | Zwei Warnungen im Protokoll auseinanderhalten | Das Team zeigt die richtige Zeile und zählt neun Sekunden bis zum Ausfall. |
| 2 · Einstieg | Aufnahme und späteren Export unterscheiden | Es ordnet die Aufnahme dem Wartungsende zu. |
| 3 · Einstieg | Den Dateityp unabhängig vom Namen erkennen | Es belegt den Fund anhand der ersten acht Bytes, auch wenn ein Bildbetrachter die Datei sofort erkennt. |
| 4 · Aufbau | Zwei Schritte rückgängig machen | Es kann das Zwischenergebnis vor der Caesar-Entschlüsselung nennen. |
| 5 · Aufbau | Dunkle Grautöne trennen und die Fenster vergleichen | Es beschreibt, weshalb zwei Personen auf sechs bzw. sieben kommen könnten. |
| 6 · Vertiefung | Einen Vorgang über mehrere Speicherstellen verfolgen | Es begründet die Wahl der ID mit Funkwort und Ziel und ordnet die Einträge zeitlich. |
| 7 · Fallabschluss | Prüfsumme, Profil und Zeitverlauf abgleichen | Es erklärt, warum das zweite Übungsprofil zeitlich ausscheidet. |
| 8 · Zusatz | Die passende Darstellung eines Tons finden | Es zeigt, wie die Frequenzen eine Kennung bilden. |
| 9 · Zusatz | Eine Dateigrenze finden und den richtigen Beleg auswählen | Es nennt die passende Vorgangsnummer und Bandnummer. |
| 10 · Zusatz | Aus zwei Funden den richtigen Farbkanal und die Zeile bestimmen | Es zeigt, wie aus 16 Farbwerten zwei Buchstaben werden. |

**Wenn ein Team festhängt.** Erst nach der bisherigen Beobachtung fragen. Fehlt nur ein Menü oder ein passender Dateifilter, direkt beim Bedienen helfen. Für die Denkaufgabe bleiben die zwei freiwilligen Hilfen. Wenn die Gruppe eine Antwort errät, kann sie die Fundstelle in der Datei zeigen oder ihren Weg mündlich erklären. Eine falsche Spur ist ein guter Eintrag, wenn klar wird, woran sie scheitert.

## Unterrichtsverlauf

| Minute | Ablauf |
|---|---|
| 0–3 | Prolog vorlesen. Zwei Vermutungen zur Küchenzeile an der Tafel festhalten. Noch offenlassen, wer sie geschrieben hat. |
| 3–8 | Im Modus `tutorial` an der Beispieldatei `tutorial.txt` mit dem Text „Verbindung steht“ die Befehle `ls`, `cat`, `get` und den Downloadordner zeigen. Mit `solve steht` die Antwort bestätigen. Originale erhalten, nur Kopien bearbeiten. |
| 8–12 | Ein freiwilliges Logbuchbeispiel gemeinsam formulieren. Dateiname, Beobachtung und Deutung trennen. Die Befehle `tools`, `hint 1` und `hint 2` an der Probe zeigen. |
| 12–15 | Teams bilden, Rollen verteilen. Nach dem gemeinsam gelesenen Prolog wechseln die Teams mit `start` in den Einsatz. |
| 15–65 | Sieben Kernrätsel mit Lesepausen und Zeit für freiwillige Notizen und den Radiobericht. Zeitansätze zusammen 50 Minuten. |
| 65–85 | Puffer für das Finale oder drei Zusatzrätsel mit insgesamt 20 Minuten. Ab Minute 75 bei Bedarf die Belege im Plenum zusammentragen. |
| 85–90 | Fall gemeinsam auswerten. Wer möchte, exportiert sein Logbuch. |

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
| `tutorial` | Abgetrennter Übungsordner. Die Beispieldatei heißt im Spiel `tutorial.txt`. Mit `ls`, `cat tutorial.txt`, `get tutorial.txt` und `solve steht` den Ablauf üben. Esc beendet das Tutorial, `start` öffnet direkt den Fall. |
| `start` | Ohne bestehenden Spielstand Spur 1 starten und `ls`, `cat auftrag.txt` und `help` vorschlagen. Bei vorhandenem Spielstand wie `weiter` fortsetzen. |
| `weiter` | Den gespeicherten Stand einschließlich noch ungelesener Szenen öffnen. Nur anbieten, wenn ein Spielstand existiert. |

Der Prolog kann gemeinsam vorgelesen oder am eigenen PC nachgelesen werden. Der Einstieg ins Spiel führt immer zu Spur 1 oder zum gespeicherten Stand. Die Klasse kann den Prolog unabhängig vom eigenen Fortschritt erneut lesen.

### Die Konsole

Der linke Bereich enthält Verlauf und Eingabe. Rechts stehen die aktuelle Spur, die kurze Frage, das erwartete Eingabeformat und die wichtigsten Befehle. Bei zwei offenen Spuren beide Ordnernamen mit passendem `cd`-Befehl angeben. Auf der Seite stehen keine anklickbaren Spielaktionen. Die Darstellung in der SVG-Datei ist ein Ausschnitt. Im Spiel liefert `cat` den vollständigen Text.

```text
archiv@falkenbrueck:~$ ls
einsatz.log   auftrag.txt
archiv@falkenbrueck:~$ grep WARN einsatz.log
08:16:54 WARN LASTGRENZE
08:17:04 WARN VERBINDUNG INSTABIL
```

| Eingabe | Verbindliches Verhalten |
|---|---|
| `pwd`, `ls` | Aktuellen virtuellen Pfad und Inhalt des aktuellen Ordners anzeigen. Freigeschaltete Ordner im Stammverzeichnis mit Status „offen“ oder „gelöst“ markieren. |
| `cd kamera`, `cd kamera/`, `cd ..`, `cd ~` | In einen freigeschalteten Ordner bzw. zur Wurzel wechseln. Die flachen Ordner sind von überall mit ihrem Namen erreichbar. In der Wurzel bleibt `cd ..` dort. |
| `cat DATEI`, `grep WORT DATEI` | UTF-8-Text mit Zeilenumbrüchen anzeigen bzw. alle passenden Zeilen in Dateireihenfolge suchen. Suche als einfache Zeichenfolge ohne Unterscheidung der Großschreibung. Null Treffer ausdrücklich melden. |
| `get DATEI` | Eine unveränderte Kopie aus dem aktuellen Ordner mit ursprünglichem Dateinamen herunterladen. Bei Fehlschlag Wiederholung anbieten. |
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
| 1 | `~` | HH:MM:SS | `08:16:54` | `8:16:54` |
| 2 | `kamera` | KENNUNG HH:MM:SS | `WEST-04 08:16:40` | `WEST04 08:16:40` |
| 3 | `funk` | DATEITYP WORT | `PNG DREI` | `PNG 3` |
| 4 | `telegramm` | KLARTEXT | `NOTSTROM` | — |
| 5 | `westufer` | GEBÄUDE ANZAHL | `KLINIK 6` | `KRANKENHAUS 6`, auch `sechs` für die Zahl |
| 6 | `speicher` | ID STATUS | `K8 RUHEMODUS` | — |
| 7 | `empfang` | DATEINAME HH:MM:SS | `sued.cfg 08:17:06` | `süd.cfg 08:17:06` |
| 8 | `rueckkanal` | FUNKKENNUNG | `M7` | — |
| 9 | `belege` | FEHLER BANDNUMMER | `PROFIL VERWECHSELT 17` | `PROFIL VERWECHSELT BAND 17` |
| 10 | `huelle` | KÜRZEL | `RH` | — |

Großschreibung ignorieren, äußere Leerzeichen entfernen und mehrere Leerzeichen zusammenfassen. Die Stunde darf überall ein- oder zweistellig sein. Reihenfolge und übrige Bestandteile vollständig prüfen. Keine Teiltreffer. Bei Formatfehlern das Schema wiederholen, bei inhaltlich falschen Antworten zum Prüfen der Belege ermutigen. Keine automatische Auflösung und keine Strafe. Bei unbekannten Befehlen `help` vorschlagen.

### Freischaltung und Erzählfolge

1. Nach `solve` für Spur 1 erscheinen Neles Antwort und zwei Ordner, `kamera` und `funk`. Mit `cd` entscheidet das Team, wo es beginnt.
2. Nach dem ersten Treffer eines Paares nur die zugehörige Einzelantwort ausgeben und auf den offenen Partnerordner hinweisen. Nach dem zweiten Treffer zuerst die Einzelantwort, dann die gemeinsame Szene zeigen. Die Spielreihenfolge darf die Texte der anderen Spur nicht verändern.
3. Nach 2 und 3 folgt die Szene mit der Keksdose und die Freigabe von `telegramm` und `westufer`. Nach 4 und 5 folgen Neles Erinnerung, die Sicherungsmeldung und `speicher`. Nach 6 folgen die Messkurve, Neles Rückfrage und `empfang`.
4. Die richtige Antwort für 7 schließt den Hauptfall ab. Neles Rechnung, Bens Korrektur und die Fensterszene laufen bei allen Teams. Danach sind `bericht`, `nachtrag`, `log` und `export` unabhängig voneinander verfügbar. Der Hauptfall bleibt auch ohne Nachtrag abgeschlossen.
5. Erst `nachtrag` zeigt die Rückkehr des Wagens und öffnet `rueckkanal` und `belege`. Nach 8 und 9 folgen die gemeinsame Kellerszene und `huelle`. Nach 10 folgen die Abschrift und der vollständige Abspann. Das Archiv bleibt zugänglich.

Nach einem Treffer den aktuellen Ordner beibehalten und die nächsten zulässigen `cd`-Befehle anzeigen. Höchstens zwei ungelöste Spuren sind gleichzeitig zugänglich. Bereits gelöste Spuren bleiben lesbar. Erneutes `solve` dort meldet „Bereits gelöst“ und löst keine Szene aus. Mehrteilige Szenen mit Enter weiterblättern. Lösungsstand und noch ausstehende Szenen gemeinsam speichern, damit ein Neuladen weder einen Text verliert noch Freischaltungen verdoppelt.

## Drehbuch und Fallakte

Für jede Spur den vollständigen Auftrag aus der jeweiligen `auftrag.txt` verwenden. Den gleichlautenden Einstieg im Drehbuch nicht doppelt anzeigen. Für die Spieloberfläche außerdem die jeweiligen Antworten, gemeinsamen Szenen, Messwerte und Schlusspassagen übernehmen. Materialnotizen, Lösungen, Musterbericht, Lehrkrafttexte und Regieanweisungen bleiben außerhalb der Spielausgabe. Der letzte Absatz jeder Auftragsdatei erläutert das Antwortformat und enthält gegebenenfalls Anregungen fürs Logbuch. Das Terminal zeigt Rückmeldungen mit dem Absender `NELE` an. Bereits gelesene Nachrichten bleiben über `status` erreichbar. Der Prolog lässt sich dort ebenfalls nachlesen.

Bei `hint 1` gibt Nele einen Denkanstoß. Mit `hint 2` öffnet sich die passende Seite eines kleinen Handbuchs der Spurensicherung. Die Werkzeugleiste nennt alle Werkzeuge mit knapper Funktion. Die Musterlösungen und die Prüfbilder bleiben bei der Lehrkraft. Die unten genannten Dateien liegen in den nummerierten Unterordnern von `fall/`. Die genauen Terminalnamen stehen in der Tabelle der Antwortformate.

## Erster Akt · Was Ben gehört hat

### 1 · Der Anruf · 3 min

> Ben hat vorhin noch mal gefragt, wann der Alarm losging. Im Protokoll stehen zwei Warnungen. Ich brauche die Uhrzeit der ersten, auf die Sekunde genau.

**Material.** `einsatz.log` enthält 281 Ereignisse. Zwischen den Routineeinträgen der Messstationen lassen sich die beiden Warnungen mit einer gezielten Suche finden. Hier sind die wichtigsten Zeilen. Alle Zeiten gehören zum selben Tag und derselben Ortszeit.

```text
08:16:40 INFO WARTUNG ENDE
08:16:54 WARN LASTGRENZE
08:17:03 INFO LICHT AUS
08:17:04 WARN VERBINDUNG INSTABIL
08:17:06 INFO TEXTFENSTER AKTIV
08:17:07 INFO LUMA OFFLINE
```

- **Denkanstoß** – Ich erinnere mich an zwei verschiedene Töne. Einer kam vom Netz, der andere von der Verbindung. Welcher kam zuerst?
- **Methodenhinweis** – Sucht mit `grep` nach WARN oder nutzt die Textsuche im Editor. Vergleicht beide Uhrzeiten.

**Lösung.** Im Terminal liefert `grep WARN einsatz.log` zwei Treffer. Der frühere ist `08:16:54`. Die Warnung kam neun Sekunden vor dem Lichtausfall. Als freiwillige Notiz eignet sich die Reihenfolge von Warnung und Abschaltung.

**Nele**

> Neun Sekunden. So lange hab ich gebraucht, um zu kapieren, was dieser gelbe Balken bedeutet. Mir kam das eben viel kürzer vor.
>
> Wartet mal. Ein Stück weiter oben steht „Wartung Ende“. Da war doch heute früh der Wagen mit der kaputten Hecktür. Den hab ich auf dem Weg zur Arbeit gesehen.

**Im Archiv öffnen sich `kamera/` und `funk/`.**

### 2 · Der Wagen an der Schranke · 5 min

> Das ist der Wartungswagen. Seht ihr den Spanngurt hinten? Die Schranke macht bei jeder Ausfahrt ein Foto. Leider haben wir drei von den Dingern, und auf dem Ausdruck steht bloß „Zufahrt“.
>
> Ich hab euch das Original rausgesucht. Ich brauche die Kamerakennung und die Uhrzeit der Aufnahme. Das Archiv hat das Foto später noch mal gespeichert. Schaut mal, welche Zeit zur Wartung passt.

**Material.** Das fiktive Foto `zufahrt.jpg` zeigt den weißen Wagen mit dem Spanngurt. Die Schrankenanlage schreibt ihre Stationskennung in das Feld „Kameramodell“. Der Archivexport hat das Änderungsdatum auf 08:31:22 gesetzt. Die Aufnahmezeit blieb erhalten.

- **Denkanstoß** – Wenn ich die Fotos auf meinem Handy aufrufe, kann ich sogar nachsehen, womit ich sie aufgenommen hab. Geht das hier auch?
- **Methodenhinweis** – Vergleicht in den EXIF-Daten Kameramodell, Aufnahmedatum (DateTimeOriginal) und Änderungsdatum. Die Dateiuhr auf eurem PC kann sogar den Download anzeigen.

**Lösung.** [Jimpl](https://jimpl.com/) oder die Windows-Dateieigenschaften unter Details liefern das Modell und das Aufnahmedatum. Antwort `WEST-04 08:16:40`. Falls die Sekunden im Explorer fehlen, die vollständigen EXIF-Daten ansehen. Die Aufnahmezeit stimmt mit „Wartung Ende“ überein. Änderbare Metadaten allein beweisen weder Ort noch Urheberschaft.

**Nele**

> WEST-04 ist die Schranke am Brückenkopf. Die Kamera schaut direkt auf die Ausfahrt. Am selben Platz hängt noch eine zweite, die über den Fluss filmt. Ich hol euch das letzte Bild vor dem Verbindungsabbruch.

### 3 · Die Aufnahme, die sich nicht abspielen lässt · 5 min

> Gleich nach der Wartung ist auf dem alten Funkkanal was reingekommen. Ich dachte, die hätten das Gerät längst ausgebaut. Kennt ihr die mit dem kleinen grünen Display? Darüber konnte man sogar Bilder schicken.
>
> Wenn ich im Archiv auf Wiedergabe drücke, kommt „Unbekanntes Format“. Laut Empfangsprotokoll ist da ein einziges Wort angekommen. Könnt ihr mir sagen, was das für eine Datei ist und welches Wort drinsteht?

**Material.** Das alte Archiv vergibt für jeden Funkeingang die Endung `.wav`. In `funk.wav` steckt ein PNG mit einem grünen Funkdisplay. Die Tabelle in `formate.txt` hilft beim Identifizieren. PNG beginnt mit `89 50 4E 47 0D 0A 1A 0A`, JPEG mit `FF D8 FF`, WAV üblicherweise mit `52 49 46 46` und `WAVE` ab Byteposition 8, gezählt ab 0. Im Explorer Dateinamenerweiterungen einblenden.

- **Denkanstoß** – Das alte Archiv hat sogar den Bildern vom letzten Kameratest die Endung .wav verpasst. Könnt ihr euch auf den Namen verlassen?
- **Methodenhinweis** – Vergleicht die ersten Bytes im Hex-Editor mit der Tabelle. Benennt eine Kopie passend zum gefundenen Dateityp um.

**Lösung.** In [HexEd.it](https://hexed.it/) PNG erkennen, eine Kopie in `funk.png` umbenennen und öffnen. Antwort `PNG DREI` oder `PNG 3`. Die Signatur kann ins Logbuch übernommen werden. Diese Zahl wird für die Funknachricht gebraucht.

**Nele**

> DREI, ausgeschrieben. So fingen früher die Rätsel auf unseren Funkkarten an. Die mussten wir in der Ausbildung lösen, wenn wir Frühdienst hatten und noch nichts los war.

**Sobald Foto und Funkeingang untersucht sind**

> Ich hab das Bild vom Westufer und den Rest der Funkübertragung. Beides von heute Morgen. Ich geh kurz rüber in den Schulungsraum. Wenn ich mich recht erinnere, liegen die Karten da noch in einer alten Keksdose.

Im Archiv erscheinen `telegramm/` und `westufer/`.

## Zweiter Akt · Die Fenster am Fluss

### 4 · Die Blechdose · 8 min

> Ich hab die Funkkarte gefunden. Der Kaffeefleck von damals ist immer noch da.
>
> Laut der Rückseite haben wir erst die Buchstaben verschoben und dann alles für den Versand codiert. Die Zahl von vorhin gibt an, um wie viele Stellen. Ich schick euch die Karte mit. Welches Wort haben die da gefunkt?

**Material.** `telegramm.txt` enthält `UVJXVldVUlA=`. Die Notiz in `funkkarte.txt` erklärt den Versand und zeigt an einem anderen Beispiel, wie es nach Z weitergeht. Die Zahl muss das Team aus Spur 3 übernehmen.

- **Denkanstoß** – Wenn ich die Schritte beim Senden aufschreibe, welcher davon muss beim Empfang als Erstes wieder rückgängig gemacht werden?
- **Methodenhinweis** – Versucht in CyberChef zuerst „From Base64“. Verschiebt dann jeden Buchstaben um die gefundene Zahl zurück.

**Lösung.** [CyberChef](https://gchq.github.io/CyberChef/) liefert `QRWVWURP`. Caesar um drei zurück ergibt `NOTSTROM`. Base64 benötigt keinen geheimen Schlüssel. Caesar ist eine leicht zu brechende Verschlüsselung.

**Nele**

> NOTSTROM war bei uns das Stichwort für die große Übung am Westufer. Da musste jeder Handgriff sitzen. Ich hatte mir vor lauter Aufregung alle Durchwahlen auf die Hand geschrieben. Nach dem Händewaschen waren sie weg.

### 5 · Am anderen Ufer · 7 min

> Das ist der Blick vom Brückenkopf um 08:17:03. Rechts oben seht ihr den weißen Punkt. Solange der leuchtet, liefert die Kamera ein Bild. Wenn ich hier am Bildschirm die Helligkeit hochdrehe, seh ich bloß meinen eigenen Pulli.
>
> Unten am Bildrand blendet die Leitstelle den Namen des Gebäudes ein, das gerade Vorrang hat. Kriegt ihr den Namen lesbar? Ich brauch noch die Zahl der großen, hellen Fenster in der obersten Reihe. Ist da eins dabei, das anders aussieht?

**Material.** `monitor.png` ist ein simuliertes Kamerabild mit 960 × 540 Pixeln und 16 Bit Graustufen. Die Szene nutzt die Werte 0, 7, 14, 21 und 28 von 65535. Nur die Kontrolllampe erreicht 65535. Die heruntergeladene PNG direkt öffnen, denn bei einem Screenshot oder einer Umwandlung in 8 Bit gehen die Unterschiede verloren. Die Messdaten enthalten Fassaden, Fenster, Reflexionen und eine Statuszeile. [Kontrollansicht für die Lehrkraft](lehrkraft/tonwerte.png).

- **Denkanstoß** – Der Punkt rechts oben ist weiß. Seid ihr sicher, dass der Rest überall gleich schwarz ist?
- **Methodenhinweis** – Öffnet die Originaldatei in GIMP und behaltet 16 Bit bei. Setzt unter „Farben → Werte“ den weißen Eingabewert von 255 auf 1. Bestätigt mit OK und wiederholt den Schritt mit einem Weißwert um 28.

**Lösung.** In [GIMP](https://docs.gimp.org/3.0/de/gimp-tool-levels.html) unter „Farben → Werte“ mit nichtlinearen Werten arbeiten. Auf der Skala von 0 bis 255 zunächst die Eingabegrenzen 0 und 1 einstellen, mit OK bestätigen und den Dialog erneut öffnen. Nun die Grenzen 0 und 28 wählen. Gamma jeweils bei 1 belassen. Die Antwort lautet `KLINIK 6`. Auch `Krankenhaus 6` annehmen. Den Teams kurz Zeit lassen, das kleinere Fenster zu entdecken. Die sichtbaren Fenster belegen, dass dort Licht brannte. Die Herkunft des Stroms lässt sich am Bild allein nicht ablesen.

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
               speicher.bin    4 096 Byte
```

### 6 · Was nach dem Abschalten blieb · 8 min

> In der Nachbarschaftsgruppe behauptet jemand, LUMA hätte nach der Nachricht ihren Speicher gelöscht. Ben will wissen, ob da was dran ist.
>
> Zum Glück hat der Ersatzrechner noch eine Kopie gesichert. Ich hab mir speicher.bin als Hexdump angesehen. Erst dachte ich, da stehen nur Zahlen. Dann hab ich mitten zwischen den Punkten ein paar Buchstaben entdeckt. Die IT hat mir noch handbuch.txt dazugelegt.
>
> Welcher Vorgang passt zu unserem Funkspruch und dem Bild vom Westufer? Schickt mir seine ID und den letzten Status, den ihr für ihn belegen könnt.

**Material.** In der Hexdump-Ansicht der 4 KiB großen Datei `speicher.bin` sind zehn ASCII-Zeichenfolgen zu finden. Die Reihenfolge im Speicher entspricht der Belegung freier Plätze. Zeitstempel innerhalb der Meldungen geben die tatsächliche Reihenfolge an. Zwei Vorgänge haben denselben Plan, zwei dasselbe Ziel. `handbuch.txt` zeigt an einem neutralen Beispiel, wie sich Bytes und Zeichen im Hexdump entsprechen.

- **Denkanstoß** – In der Textspalte sind mir ein paar Buchstaben aufgefallen. Wie nennt man eine ganze Folge von Zeichen auf Englisch? Schaut euch auch das Beispiel in handbuch.txt an.
- **Methodenhinweis** – Holt die Originaldatei mit get speicher.bin und öffnet tools cyberchef. Zieht die Datei in Input. Sucht unter Operations nach „Strings“ und zieht die Operation ins Rezept. Vergleicht PLAN und ZIEL mit euren beiden Funden. Welche STATUS-Meldung derselben ID hat die späteste Uhrzeit?

**Lösung.** [CyberChef](https://gchq.github.io/CyberChef/) mit „Strings“ direkt auf die Binärdatei anwenden oder die Textspalte in HexEd.it lesen. Nur `K8` verbindet das Wort aus Spur 4 mit dem Ziel aus Spur 5. Für K8 ergibt sich zeitlich sortiert folgende Folge (Abstände gekürzt).

```text
08:16:54 | ID: K8 | INPUT: LASTGRENZE
08:17:02 | ID: K8 | STATUS: AKTIV
08:17:03 | ID: K8 | PLAN: NOTSTROM | ZIEL: KLINIK | LICHT: AUS
08:17:07 | ID: K8 | STATUS: RUHEMODUS
```

Antwort `K8 RUHEMODUS`. B4 betrifft das Depot, L2 eine frühere Prüfung der Klinik. Die letzte gespeicherte Zeile gehört zu B4. Der Auszug belegt den gemeldeten Zustand von K8 um 08:17:07. Über spätere Vorgänge sagt er nichts aus.

**Nele**

> Ruhemodus. Gut. Damit kann ich Ben schon mal zurückrufen.
>
> Die Haustechnik von der Klinik hat sich auch gemeldet. Die haben den ganzen Morgen über Strom gehabt. Ich wollte gerade fragen, wie knapp es war, da kam die Messkurve vom Netzbetreiber. Schaut mal.

```text
NETZBETREIBER FALKENBRÜCK   Messstelle West / eigener Messkreis
08:16:53   61 %
08:16:54   61 %
08:16:55   60 %
Grenzwert  95 %
```

> Moment mal. Um 08:16:54 hat K8 die Warnung „Lastgrenze“ bekommen. Da lag die Last bei 61 Prozent. Die Grenze ist 95. Woher kam dann der Alarm?
>
> Wartet. Auf eurem Foto fährt doch kurz vorher der Wartungswagen vom Hof. Ich seh mal nach, was die uns da aufgespielt haben.

## Dritter Akt · Die zweite Uhr

### 7 · Alarm bei 61 Prozent · 14 min

> Die Werkstatt hat angerufen. Bei der Wartung hat LUMA eine Konfigurationsdatei (.cfg) geladen. Sie legt fest, woher LUMA die Messwerte bekommt.
>
> Zwei Dateien lagen auf dem Wagen, eine auf dem Reservegerät. Auf dem Empfangsbeleg in leitstelle.txt steht statt des Dateinamens die Prüfsumme.
>
> In allen drei Dateien steht WESTUFER. So hieß unsere Übung! Über den Textkanal der Übung schickten uns die Ausbilder Nachrichten. Die erschienen im selben Meldungsfenster wie heute „Nele, du hast die Küche mitgezählt.“
>
> Könnte der Satz von damals sein? In handbuch.txt steht der Ablauf. Welche Datei hat LUMA geladen? Wann müsste die Übungsnachricht laut eurer Rechnung erscheinen?

**Material.** `leitstelle.txt` enthält den Empfangsbeleg und die Messwerte des Netzbetreibers. `handbuch.txt` erklärt Konfigurationsdateien, SHA-256 und den Textkanal der Übung WESTUFER. Die Beispielwerte gehören zu einem Bildschirm. Die beiden Übungsprofile unterscheiden sich nur bei der Wartezeit. Für den Hashvergleich die unveränderten Dateien verwenden. Beim Kopieren aus einem Textfenster kann das letzte Zeilenende verloren gehen.

| Datei | TEST | Wartezeit | Bedeutung |
|---|---|---|---|
| `nord.cfg` | 0 | 14 s | Livebetrieb, Wartezeit ohne Wirkung |
| `sued.cfg` | 1 | 14 s | Übung beginnt um 08:16:54 |
| `reserve.cfg` | 1 | 30 s | Übung würde erst um 08:17:10 beginnen |

- **Denkanstoß** – Auf dem Beleg steht die Uhrzeit der Leitstelle. Im Ablauf der Übung steht am Anfang eine Null. Was muss passieren, bevor diese zweite Uhr losläuft?
- **Methodenhinweis** – Holt die .cfg-Dateien einzeln mit get DATEINAME. Öffnet tools cyberchef und zieht jeweils die Datei in Input. Wählt „SHA2“ mit 256 Bit und vergleicht alle 64 Zeichen mit dem Beleg. Lest im passenden Profil TEST und START_NACH_SEKUNDEN. Rechnet ab dem Empfang erst bis zum Übungsstart und dann bis zur Anzeige der Übungsnachricht.

**Lösung in drei Schritten**

1. `sued.cfg` stimmt mit dem unabhängig gesicherten SHA-256-Wert überein. Das Team kann zur Dokumentation die ersten und letzten vier Zeichen festhalten. Zum Vergleichen sind alle 64 Stellen nötig.
2. Zu 08:16:40 kommen 14 Sekunden aus dem Profil und 12 Sekunden aus dem Handbuch. Ergebnis `sued.cfg 08:17:06`. Für die Reserve ergäbe sich 08:17:22. Der bereits bekannte Zeitpunkt dient als Gegenprobe. Die Rechnung kann im Logbuch festgehalten werden.
3. Der Netzbetreiber meldet 61 Prozent statt der kritischen 95 Prozent. Der Speicher zeigt die Reaktion auf die eingespielte Warnung. Damit lässt sich der Ablauf erklären. Der Vergleich der Dateien allein verrät noch nicht, wer das Profil ausgewählt hat.

```text
9ac3852fce9309d87023031a5f705a6e4bd6e91eb5fcd5ae1d36575df05104a9
```

**Nele**

> Ich hab die Prüfsumme noch mal verglichen. Es war sued.cfg. Damit hat LUMA die Lastwarnung aus der Übung bekommen. Und weil die Anlage am Stadtnetz hing, gingen draußen die echten Laternen aus.
>
> Ich hab die beiden Uhren auf der Rückseite vom Dienstplan nebeneinandergeschrieben. Um 08:16:40 kam die Datei an. Vierzehn Sekunden später fing die Übung an. Schaut mal, wie genau das passt.

*Auf dem Bildschirm stehen die beiden Zeitreihen nebeneinander.*

```text
ÜBUNG      HEUTE       BEOBACHTUNG
+00:00     08:16:54    K8 meldet die Lastgrenze
+00:09     08:17:03    Die Laternen gehen aus
+00:12     08:17:06    „Nele, du hast die Küche mitgezählt.“
+00:13     08:17:07    K8 wechselt in den Ruhemodus
```

> Sogar der Ruhemodus stimmt auf die Sekunde. Der Satz könnte also von damals sein. Aber wer hat ihn geschrieben? Ich würd zu gern wissen, ob die meinen ersten Dienst noch irgendwo auf Band haben.
>
> Ben ist dran. Er hat mich gerade gefragt, ob er wieder „nach Angaben einer Mitarbeiterin“ sagen soll. Ich hab ihm erst mal die Uhrzeiten durchgegeben. Wenn ihr mögt, könnt ihr ihm für die nächste Sendung noch ein paar Zeilen schreiben.

#### Die Meldung für Radio Falkenbrück

Nach Bens Korrektur können die Teams mit `bericht` einen freiwilligen Beitrag für die nächste Sendung entwerfen. Drei bis vier Sätze, zwei Belege aus verschiedenen Quellen und eine offene Frage dienen als Anregung. Dafür sind bis zu vier der vierzehn Minuten vorgesehen. Der Text bleibt lokal. Auch ein leerer Entwurf blockiert keine Funktion. Bens Korrektur folgt unabhängig vom Entwurf immer auf die Rechnung.

**Mögliche Fassung für die Lehrkraft**

> „In Falkenbrück ist heute Morgen eine Übung im laufenden Stromnetz gestartet. Die Prüfsumme der Leitstelle bestätigt, dass das Übungsprofil geladen war. Obwohl der Netzbetreiber nur 61 Prozent Auslastung gemessen hat, bekam LUMA eine Warnung und schaltete die Straßenbeleuchtung ab, um die Klinik zu versorgen. Wie die Übungsdatei ins Stadtnetz gelangt ist, wissen wir noch nicht.“

**Zurück in der Leitstelle**

> **Ben, auf Sendung** — „Und noch eine Korrektur in eigener Sache. Wir haben vorhin berichtet, LUMA habe sich vor dem Ausfall an eine Mitarbeiterin gewandt. Die Nachricht erschien drei Sekunden danach. Eine Übung im laufenden Stadtnetz hatte den Alarm ausgelöst. Wer den Satz geschrieben hat, wissen wir bisher nicht.“
>
> **Nele** — „Da hört ihr's. Drei Sekunden. Und wisst ihr, was Ben noch gehört hat? Diesen dumpfen Schlag, kurz bevor ich was gesagt hab. Ich hab eben unter den Tisch geschaut. Da liegt meine Maus.“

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

> Hört sich an, als würde jemand mit einer Gabel über einen Teller fahren. Ihr könnt die Lautsprecher ruhig auslassen.
>
> Früher hatten wir für diese Töne ein kleines Gerät mit einem Bildschirm. Wenn der Wagen sich angemeldet hat, konnte man darauf die Kennung ablesen. Ein Buchstabe und eine Ziffer. Welche Funkkennung gehört zu unserem Wagen?

**Material.** `vorgang.txt` ordnet den Mitschnitt dem aktuellen Vorgang zu. `rueckkanal.wav` enthält 3,25 Sekunden Mono-PCM mit 44,1 kHz und 16 Bit. Je 0,25 Sekunden bilden eine Spalte. Schmale Tonbänder um 600 bis 3000 Hz ergeben zwei Zeichen. Eine Viertelsekunde Abstand trennt die Zeichen. [Spektrogramm als Reserve](lehrkraft/spektrum.png).

- **Denkanstoß** – Auf dem Bildschirm liefen die hohen Töne oben durch und die tiefen unten. Wie sähe das bei unserem Pfeifen aus?
- **Methodenhinweis** – Wechselt in Audacity im Spurmenü zum Spektrogramm. Wählt eine lineare Frequenzskala bis 4000 Hz, zieht die Spur höher und zeigt die ganze Aufnahme auf einmal an.

**Lösung.** Im [Audacity-Spektrogramm](https://manual.audacityteam.org/man/spectrogram_view.html) wird `M7` lesbar. Die Position eines Tons in der Zeit bildet die waagerechte Achse, seine Frequenz die senkrechte. Abspielen ist überflüssig.

**Nele**

> M7. Das ist der Funkplatz aus dem alten Schulungswagen. An der Schranktür klebt immer noch der Aufkleber „Bitte fest drücken“. Man muss unten links drücken und gleichzeitig am Griff ziehen.

### 9 · Die Rückseite der Quittung · 7 min, optional

> Die Wartung meint, sie hätte den Fehler schon heute früh auf der Quittung vermerkt. Bei mir geht bloß ein Bild von einem Schraubenschlüssel auf. Ausgedruckt ist er ungefähr so groß wie mein Daumennagel.
>
> Heute waren zwei Einsätze. Die Nummer von unserem steht auf dem Deckblatt. Könnt ihr mir den Fehler und die Bandnummer vom passenden Beleg durchgeben?

**Material.** `beleg.png` enthält ein 128 × 128 Pixel großes Symbol und dahinter ein vollständiges ZIP mit zwei komprimierten Belegen. `formate.txt` ergänzt die Tabelle aus Spur 3 um das PNG-Ende und den ZIP-Anfang. `vorgang.txt` enthält die gesuchte Nummer.

- **Denkanstoß** – Vorhin habt ihr nachgesehen, wie ein Bild anfängt. Woran erkennt man eigentlich, wo es aufhört?
- **Methodenhinweis** – Sucht in HexEd.it nach den letzten acht PNG-Bytes. Vergleicht die nächsten vier mit der Tabelle. Speichert den Teil ab dem ersten ZIP-Eintrag bis zum Dateiende als `fund.zip`.

**Lösung.** Direkt hinter `49 45 4E 44 AE 42 60 82` beginnt `50 4B 03 04`. In [HexEd.it](https://hexed.it/) den Vorspann in einer Arbeitskopie entfernen und das ZIP entpacken. Falls die Bedienung stockt, eine Kopie in `fund.zip` umbenennen und mit [7-Zip](https://www.7-zip.org/) öffnen. Das Archivprogramm kann den PNG-Vorspann überspringen. Die Grenze kann im Logbuch belegt werden.

`beleg_51.txt` betrifft eine andere Prüfung. Nur `beleg_52.txt` gehört zu `FB-1211-0640` um 08:16:40. Antwort `PROFIL VERWECHSELT 17`. Die Bestätigung von 08:16:40 und der nachträgliche Fehlervermerk um 08:23:11 sind zeitlich zu unterscheiden.

**Nele**

> „Profil verwechselt.“ Das war also der Nachtrag. Ich leg ihn zum Bericht. Und die 17 hab ich mir auch aufgeschrieben.

**Sobald Kennung und Beleg vorliegen**

> M7, Band 17. Gefunden. Da steht der 12. November 2018 drauf. Mein erster Montag in der Leitstelle.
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
> Mit welchen zwei Buchstaben hat die Kursleitung bei uns unterschrieben?

**Material.** `brueckenbild.png` ist ein verlustfreies RGB-Bild mit 16 × 24 Pixeln. `archivkarte.txt` erklärt die Zählrichtung und ordnet den Funkplätzen Farben zu. `farbwerte.csv` enthält für jede Bildzeile alle drei Farbkanäle. In einem Texteditor öffnen oder mit Semikolon als Trennzeichen importieren. `kursheft.txt` zeigt an vier Beispielen den Zusammenhang zwischen geraden und ungeraden Farbwerten und dem letzten Bit. Darunter steht die ASCII-Tabelle für Großbuchstaben.

- **Denkanstoß** – Schaut euch archivkarte.txt an. Wir haben die Funkkennung aus Spur 08 und die Bandnummer vom Beleg aus Spur 09. Welche davon verrät uns die Farbe und welche die Bildzeile?
- **Methodenhinweis** – Sucht in farbwerte.csv die Zeile, die zu Bandnummer und Farbe passt. Nehmt von jedem der 16 Farbwerte nur das letzte Bit. Gerade Werte ergeben 0, ungerade 1. Lest von links nach rechts und vergleicht jeweils acht Bits mit der ASCII-Tabelle in kursheft.txt.

**Lösung.** M7 aus Spur 8 steht für Rot. Band 17 aus Spur 9 bezeichnet die siebzehnte Zeile, in einem Bildeditor mit Zählung ab null also y = 16. In der CSV die Zeile `17;Rot` suchen. Wer Zeit hat, prüft einzelne Pixel direkt mit der GIMP-Farbpipette ohne Mittelwertbildung.

```text
34 35 34 35 34 34 35 34    34 35 34 34 35 34 34 34
 0  1  0  1  0  0  1  0     0  1  0  0  1  0  0  0
       01010010                    01001000
          R                           H
```

Antwort `RH`. Das jeweils letzte Bit enthält die Botschaft. Diese Methode heißt LSB-Steganografie. Eine einzelne ungerade Zahl wäre kein Beweis für eine Botschaft. In der Abschrift prüfen, zu wem das Kürzel gehört.

**Nach der Eingabe von `RH`**

> **Nele** — „Ruth Hansen. Ich hab ihre Nummer noch im Telefon. Einen Moment, das Band läuft.“

```text
STADTWERKE FALKENBRÜCK      FUNKPLATZ M7    BAND 17
12.11.2018                  Übung Westufer
Leitung                     RH / Ruth Hansen
Textkanal                   Abschrift

+00:00   SYSTEM    LASTGRENZE
+00:04   RH        Nele, wie viele Fenster im Aufwachraum sind hell?
+00:08   NV        Sieben.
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

`bericht` öffnet ab dem Hauptfallabschluss ein eigenes Textfeld mit Bens Notizzettel und denselben Tasten. Keine automatische Bewertung, keine Übermittlung. `export` lädt jederzeit eine UTF-8-Textdatei `LUMA-Logbuch.txt` mit optionalem Kürzel, den schon zugänglichen Spuren und ihrem Status, eigenen Notizen und einem gegebenenfalls vorhandenen Radiotext herunter. Keine Musterlösungen, Befehlsverläufe oder noch gesperrten Spuren exportieren.

| Spur / Datei | Methode | Beobachtung | Schlussfolgerung oder offene Frage |
|---|---|---|---|
| Tutorial / tutorial.txt | cat | „Verbindung steht“ | Der Test meldet eine Verbindung. Zu wem? |
| … | … | … | … |

### Bens Notizzettel für die Sendung

> Was ist heute Morgen auf der Brücke passiert?  
> Welche beiden Funde überzeugen euch davon?  
> Was würdet ihr noch nicht auf Sendung sagen?

### Die letzten fünf Minuten

- **Zwei Minuten** für zwei kurze mündliche Befunde oder freiwillige Radiomeldungen. Danach die Vermutungen vom Stundenanfang ansehen. Welchen Satz von damals würden die Teams heute anders formulieren?
- **Zwei Minuten** für einen Vergleich von Funkkarte und Bild vom Westufer. „Was musstet ihr beim Funk rückgängig machen? Was war im Bild schon die ganze Zeit da?“ Bei Bedarf die Begriffe Codierung, Verschlüsselung und Steganografie zuordnen. Das dunkle Bild veranschaulicht, wie man schwache Unterschiede aufspürt. Ob jemand sie absichtlich versteckt hat, bleibt offen.
- **Eine Minute** für die mündliche Frage „Könnt ihr an der Prüfsumme erkennen, wer das Profil ausgewählt hat?“ Bei Bedarf mit `export` sichern und danach an gemeinsam genutzten PCs den lokalen Spielstand mit `reset` löschen.

### Befundkarte

**Nur für die gemeinsame Auflösung.** Ab Minute 75 bei Bedarf die bis dahin bekannten Spuren im Plenum zusammentragen. Fehlende Informationen anhand der Karte ergänzen. Die Lehrkraft kann die Messkurve aus `fall/07_empfang/leitstelle.txt` und den Ablauf aus `fall/07_empfang/handbuch.txt` zeigen und die Lösung von Spur 7 mit der Klasse besprechen. Der Nachtrag bleibt eine freiwillige Vertiefung. Die Karte ist keine Spielfunktion.

> **Schichtübergabe West**  
> 08:16:40 · Wartung beendet. Auf dem Foto von WEST-04 ist der Wagen an der Schranke zu sehen.  
> 08:16:54 · Erste Lastwarnung. Der Funkspruch ergibt nach dem Decodieren und Verschieben um DREI das Wort NOTSTROM.  
> 08:17:03 · Straßenlicht aus. Das Kontrollbild zeigt die KLINIK mit sechs großen Fenstern und einem kleinen Küchenfenster. Nele kennt diesen Blick aus ihrer Ausbildung.  
> 08:17:06 · Auf Neles Bildschirm steht „Nele, du hast die Küche mitgezählt.“  
> 08:17:07 · Der Vorgang K8 im Speicher meldet RUHEMODUS. Beim Netzbetreiber lag die Last zur Zeit der Warnung bei 61 Prozent.  
> **Offen bleibt, welches Profil um 08:16:40 geladen wurde.**

## Umsetzung und Betrieb

**Auslieferung.** Eine statische Anwendung mit HTML, CSS und JavaScript. Der veröffentlichbare Ordner `dist/` enthält `index.html`, die benötigten lokalen Ressourcen und die vorgesehenen Downloads. Alle Ressourcen relativ zum Anwendungsordner adressieren, damit auch ein Link wie `https://schule.example/informatik/luma/` funktioniert. Die Schule benötigt weder Serverlogik noch eine installierte Laufzeit auf den Schülerrechnern. Referenz sind aktuelle Desktopbrowser unter Windows. Keine Accounts, zentrale Abgabe, Telemetrie oder externe Schrift- und Skriptdienste. Analysewerkzeuge sind die einzige vorgesehene Nutzung externer Angebote.

**Inhalte und Dateien.** Auftrag, Dateiliste, zwei Hinweise, Lösung, Einzelantwort und Übergänge je Spur getrennt von der Darstellung pflegen. Die 33 Dateien der zehn Spuren sowie `fall/probe.txt` bytegetreu bereitstellen. Auf dem Webserver bei Bedarf eine neutrale Endung für den Transport verwenden und beim Download den ursprünglichen Namen setzen. Die Dateinamen im Terminal bleiben unverändert. Weder `KONZEPT.md`, `lehrkraft/`, die Gesamt-ZIP noch das alle Spuren verratende `Hilfen.html` ausliefern. `fall/Logbuch.txt` ist nur die Papieralternative. Das Spiel erzeugt seinen Export selbst. Die Oberfläche steuert die Freigaben. Wer gezielt die statischen Dateien oder den Quelltext untersucht, kann spätere Inhalte finden. Das Spiel ist für eine unbenotete Ermittlung gedacht.

**Sitzung.** Je Browserprofil und Anwendungspfad einen versionierten lokalen Spielstand führen. Nach jeder Änderung gelöste Spuren, aktuellen Ordner, Nachtragsstatus, Leseposition, bisherige Nachrichten, Entwürfe und Einstellungen speichern. Nach Neuladen zunächst `weiter` und `reset` anbieten, ohne private Notizen anzuzeigen. Bei blockiertem Speicher im Arbeitsspeicher weiterspielen und auf den Verlust beim Neuladen sowie `export` hinweisen. Bei unbekanntem Speicherformat verständlich auf das Problem hinweisen und vor dem Zurücksetzen bestätigen lassen. Beim Zurücksetzen nur den eigenen Spielstand löschen, den angezeigten Verlauf und die Eingabehistorie leeren und zum Startbildschirm zurückkehren. Freitext, Dateiinhalte und Befehle immer als Text darstellen.

**Lieferumfang der Entwicklung.** Vollständiger Quellcode, veröffentlichbarer Ordner, kurze deutsche Anleitung für lokalen Test und Bereitstellung im Schulnetz sowie ausführbare Tests für Befehle, Lösungen und Freischaltungen. Das Spiel lokal testen. Eine Veröffentlichung auf dem Schulserver ist ein eigener Schritt.

### Abnahme der Webanwendung

- [ ] Über einen Unterpfad starten. Am Beamer Prolog und Tutorial ohne Fortschritt durchlaufen. Am Team-PC allein mit der Tastatur von `start` bis zum Abspann kommen. Bei 1366 × 768 und vergrößerter Schrift bleiben Eingabe und Hinweise erreichbar.
- [ ] Für jede Spur richtige Eingaben, erlaubte Varianten, falsche Antworten und fehlende Bestandteile testen. `solve 08:17:04` muss in Spur 1 scheitern, `solve png 3` in Spur 3 gelingen. Weder Fehler noch Hinweise ändern den Fortschritt.
- [ ] Alle acht Kombinationen der drei Reihenfolgeentscheidungen prüfen. Kein verfrühter Zugriff über `ls`, `cd`, Tab, `status`, `cat`, `get` oder `hint`. Bereits gelöste Spuren und Wiederholungen dürfen keinen Übergang verdoppeln.
- [ ] Zwei komplette Durchläufe testen. Einer kommt ohne Logbuch, Bericht und Kürzel bis zum Abspann. Der andere enthält Umlaute und mehrzeilige Notizen. In beiden erscheint Bens Korrektur genau einmal. Der Nachtrag beginnt nur auf Eingabe.
- [ ] Nach einer einzelnen gelösten Parallelspur, mitten in einer Szene, beim Bearbeiten eines Berichts und nach dem Hauptfall neu laden. Fortschritt und Texte prüfen. Fehlenden Browserspeicher, Abbruch von `reset` und bestätigtes Zurücksetzen testen.
- [ ] `python3 lehrkraft/pruefen.py` überprüft das vorhandene Unterrichtsmaterial. Zusätzlich alle 34 über die Webanwendung heruntergeladenen Dateien mit ihren jeweiligen Originalen in `fall/` byteweise vergleichen. Die Materialprüfung allein bestätigt noch keine Browserfunktion.

### Beim Probelauf auf die Geschichte achten

- [ ] Die Spuren 2 und 3, 4 und 5 sowie 8 und 9 in beiden Reihenfolgen durchspielen. Keine der Einzelantworten darf den jeweils anderen Fund voraussetzen.
- [ ] Funkbild und Telegramm stammen aus der alten Übung. Im Empfangsprotokoll tragen sie die heutige Empfangszeit 08:16:54. Das Foto der Schranke, das dunkle Kontrollbild und die Messkurve sind aktuell. Die damaligen Sendezeiten und das Datum der alten Aufnahme erst im Nachspiel zeigen.
- [ ] Bei `monitor.png` nach dem Aufhellen sechs große Fenster und ein kleines zählen. Das Küchenfenster muss auch auf dem hintersten Platz im Raum erkennbar sein.
- [ ] Den Nachtrag vom Wartungsplatz erst nach der Radiomeldung zeigen. Die Quittung enthält die Nummer des Bands. Die Funkkennung lässt sich nur aus dem Mitschnitt ablesen.

### Vor dem ersten Unterrichtstest

- [ ] Spiel unter einem Schülerkonto öffnen. Downloads, sichtbare Dateiendungen, Hilfen, Tastatursteuerung, Export, Neuladen und Löschen des Spielstands testen.
- [ ] Alle Dateien über den tatsächlichen Downloadweg prüfen. EXIF, PNG-Anhang, Rotwerte und die SHA-256-Werte aller drei Profile dürfen sich nicht ändern. Für Rätsel 7 die Originaldateien direkt in CyberChef laden.
- [ ] GIMP und Audacity starten, Menübezeichnungen der installierten Version prüfen. Spektrogramm ohne Ton und auf dem Schulmonitor testen.
- [ ] Links im Schulnetz prüfen. Nur die eigens erzeugten Spieldateien verwenden. Jimpl erfordert einen Upload. Für die lokale Variante Windows-Details vorab prüfen. [CyberChef](https://github.com/gchq/CyberChef) kann auch lokal bereitgestellt werden.
- [ ] Papierlogbuch, Befundkarte für das Finale und Ausdrucke der Werkzeugansichten als Reserve vorbereiten. Bei Ausfall der Webtools die Ausdrucke zur Auswertung nutzen.
- [ ] Ein unerfahrenes Testteam spielen lassen. Zeiten einschließlich Werkzeugwechsel und Protokoll messen. Falls die Gruppe bis Minute 51 noch nicht bei Spur 7 ist, das Bedienproblem notieren und die gemeinsame Auflösung vorbereiten. Beim nächsten Test zuerst die betroffenen Werkzeuge vorab öffnen.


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
