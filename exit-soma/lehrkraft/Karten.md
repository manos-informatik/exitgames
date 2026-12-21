# SOMA - Rätselkarten und Übergänge

**Nur für die Lehrkraft.** Die Texte folgen dem [Bordterminal](inhalt.js). Die [Lösungswege](../KONZEPT.md#rätselkarten) erklären die fachlichen Entscheidungen.

## Funkprobe - am Vorabend

Es wird dunkel auf dem Forschungsschiff. Das kleine Tauchboot SOMA hängt schon am Kran. Ida meldet sich vom Deck. „Gestern ist das Kamerabild hängen geblieben. Ich leg mal den Schalter um. Seht ihr die Lampe leuchten?“

Die Lampe strahlt. Helle Streifen reichen weit über das Glas hinaus.

„Stimmt“, sagt Ida. „Aber ein Standbild könnte genauso aussehen. Passt auf, ich schalte noch mal.“

Ihr hört das Klicken im Funk. Ida wartet am Schalter. „Was zeigt eure Kamera jetzt?“

Das Glas ist dunkel. Um die Lampe sind keine Lichtstrahlen zu sehen.

„Erst an, dann aus. Das Bild kommt an!“ Ida gibt dem Kranführer ein Zeichen. Langsam sinkt die gelbe Nase von SOMA ins Wasser.

## Frühwache

### Wachwechsel

Ida von der Nachtwache rückt den Stuhl vom zweiten Pult. „Ihr seid dran. Schaut mal, bevor ich geh.“ Auf dem Schirm steht das letzte Foto vom Riff. Nebenan steuert Jona das kleine gelbe Tauchboot SOMA zurück zum Forschungsschiff.

„Der da oben rechts leuchtet doch auch“, sagt Jona.

„Seit wir das Schiff haben, sitzt der in derselben Ecke.“ Ida zieht mit dem blauen Stift einen Kreis um den anderen Punkt. „Und der hier war eben noch ein Stück weiter links. Dann war das Bild vom Riff weg.“

Jona deckt den Kreis mit der Kuppe des kleinen Fingers zu. „Bist du sicher?“

Ida legt den Stift neben die Tastatur. „Wenn ihr den Film habt, weckt mich. Auch wenn ich gerade erst eingeschlafen bin.“

### Auf dem Rückweg

Neben dem Foto läuft das Bild der Bugkamera weiter. Ein paar Steinchen trudeln durch den Lichtkegel. Eins bleibt auf der gelben Kufe liegen.

Dann kippt die ganze Felswand ins Bild.

Ein Schlag geht durch SOMA. Jona lässt den Fahrhebel los. Das Bugbild friert ein. Auf Jonas Schirm verschwinden die Namen neben den Zahlen. Am Ersatzpult laufen die Messwerte weiter.

```text
EMPFANG   … 76
EMPFANG   … 76
EMPFANG   … 76
```

### Am Ersatzpult

„Sagt mir, dass ihr mehr habt als die 76.“

„Zum Glück sitzt in SOMA keiner.“ Jona tippt auf Idas blauen Kreis. „Ein Foto haben wir hier oben. Den Rest hat SOMA unten aufgenommen. Ob alles drauf ist, seh ich erst, wenn wir ans Laufwerk kommen.“

Auf dem Höhlenplan fährt Jonas Finger vom Heck zu den beiden Gittern der alten Messstation. „Die halten Treibgut von den Messgeräten fern. Dahinter ist offenes Meer.“

„Vorn ist alles verschüttet. Zum Wenden ist es zu eng.“ Jona schiebt den Finger seitwärts vor einen der Durchlässe. „So weit rüber und dann rückwärts durch.“

Auf eurem Schirm laufen vier Zahlenreihen weiter. Hinter keiner steht eine Einheit.

### Direkt ans Pult

Auf dem Forschungsschiff übernehmt ihr das Ersatzpult. Jona steuert von hier das unbemannte Tauchboot SOMA.

„Seht ihr den Punkt in dem blauen Kreis? Ida von der Nachtwache schwört, der hat sich bewegt. Dann brach die Übertragung vom Riff ab. Hier oben haben wir nur das Foto. Wenn wir den Film aus SOMAs Bordcomputer holen, soll ich sie wecken.“

Auf dem Rückweg ist vor dem Bug eine Felswand eingestürzt. Das Bugbild steht still. Hinter SOMA führen zwei vergitterte Durchlässe der alten Messstation ins Meer. Zum Wenden ist es zu eng. Jona muss das Boot seitlich versetzen und rückwärts durch eines der Gitter steuern.

Seit dem Schlag fehlen die Beschriftungen auf Jonas Bildschirm. Jona bleibt am Hebel. Am Ersatzpult habt ihr noch die Messwerte der letzten beiden Halte.

```text
EMPFANG   … 76
EMPFANG   … 76
EMPFANG   … 76
```

## 1 - Zweiter Halt

Jona drückt auf „Tiefe halten“. Auf dem Pult blinken zwei leere Felder.

```text
Kanal des Tiefenmessers   ___
Tiefe halten bei          ___ m
```

„Beim zweiten Halt kam der Fels runter. Genau auf der Höhe müssen wir bleiben. Wenn SOMA beim Seitwärtsfahren absackt, bleibt die Kufe am Gitter hängen.“

Jona öffnet die Liste der Messgeräte. „Hier stand doch eben noch ‚Tiefenmesser‘. Jetzt hab ich nur noch A, B, C und D.“

Eine der vier Leitungen überträgt die Tiefe in Metern. Am Pult heißen diese Leitungen Kanal A, B, C und D.

Welcher Kanal gehört zum Tiefenmesser? Wie tief war SOMA beim zweiten Halt?

Antwort · Kanalbuchstabe und Tiefe in Metern · Beispiel B 35 m

Zu jedem Kamerabild speichert der Bordschreiber die Werte aller vier Kanäle. Lest das Fahrtenbuch von oben nach unten. Nur eine Messreihe passt zu allen fünf Einträgen.

```text
Bordschreiber und Fahrtenbuch
Bild  Eintrag im Fahrtenbuch                  A   B   C   D
14    SOMA fährt in 72 m Tiefe.               78  70  72  72
15    SOMA taucht 2 m tiefer.                 77  72  74  72
16    Erster Halt. Die Tiefe bleibt gleich.   76  72  74  74
17    SOMA taucht weitere 2 m tiefer.         76  74  76  76
18    Zweiter Halt. Die Tiefe bleibt gleich.  76  74  76  76

Schaltplan der Werft · A und B führen zum Akku. C und D führen zum Messblock. Dort ist der Tiefenmesser angeschlossen.
Werftprobe · Der Tiefenmesser zeigte jede Änderung sofort an, schon beim ersten Abtauchen.
```

**Hilfen**

- Bei Bild 14 kennt ihr die Tiefe schon. Welche Kanäle kommen da überhaupt infrage?
- Wenn SOMA abtaucht, wird die Zahl auf dem Tiefenmesser größer. Was muss mit ihr beim Halt passieren?
- Schreibt für Bild 14 die 72 auf. Addiert für Bild 15 zwei Meter. Bei Bild 16 bleibt die Tiefe gleich. Wie geht die Reihe weiter?
- Anderer Weg. Welche Kanäle führen laut Schaltplan zum Messblock? Vergleicht ihre Werte bei Bild 14 und 15 mit dem Test der Werft.

### Nach dem zweiten Halt

Bordschreiber · Kanal C · 76 m · Bild 18 · Tiefenhaltung an. Der Empfang läuft unabhängig weiter.

Jona nimmt die Hand vom Regler. Die Linie bleibt waagerecht.

„Da unten im Empfang steht auch eine 76. Blendet mal die Tiefenanzeige bei euch aus. Die Automatik läuft weiter.“

**Erst nach dem Ausblenden der Tiefenanzeige**

```text
EMPFANG   … 76
```

„Da ist sie schon wieder. Wer schickt uns denn da was?“

Neben dem Empfänger blinkt die Nummer des letzten Halts. Jona zieht die Schublade auf. Auf der Innenseite klebt die Liste der alten Messfahrten. „Im August sind wir da schon mal durch. Wenn ich den Pfosten wiederfinde, weiß ich, wo die Gitter anfangen.“

## 2 - Das letzte Bordbild

Jona beugt sich über den Monitor. „Ich seh Pfosten im Sand. Wenn ich ranzoome, seh ich dickere Pfosten.“

Zu jedem Bild schickt SOMA zwei Kürzel mit. Das erste nennt die Kamera, das zweite die Bildspur. Im Empfänger liegen auch Pakete der Werftprobe.

Nehmt die Bildnummer vom zweiten Halt aus dem Bordschreiber. Welche Kamera und welche Spur meldet SOMA für dieses Bild?

Antwort · Vier Buchstaben für die Kamera, zwei für die Spur · Beispiel MAST UV

Quellen · 1 Bordschreiber

```text
Empfänger · ASCII
Bild  Quelle  Kamera       Spur
17    Bord    72 69 67 75  70 66
18    Test    72 79 67 72  84 86
18    Bord    72 69 67 75  83 87

Werftprobe · H O C H   T V

ASCII · Ein Schritt vorwärts im Alphabet erhöht den Zahlenwert um eins.

ASCII · Dezimalwerte
A 65   B 66   C 67   D 68   E 69   F 70
G 71   H 72   I 73   J 74   K 75   L 76
M 77   N 78   O 79   P 80   Q 81   R 82
S 83   T 84   U 85   V 86   W 87   X 88
Y 89   Z 90
```

**Hilfen**

- Welche zwei Zeilen tragen dieselbe Bildnummer? Woher kommen sie?
- Die letzten zwei Zahlen gehören zur Spur. Jede steht für einen eigenen Buchstaben.
- Sucht die erste Zahl des Bordbilds in der Tafel. Schreibt den Buchstaben direkt unter die Zahl.
- Anderer Weg. Die Testzeile ist die Werftprobe HOCH TV. Vergleicht Test und Bord Zahl für Zahl. Geht von jedem Buchstaben der Probe um diesen Abstand vor oder zurück.

### Kamera zuerst

EMPFÄNGER   Bild 18 · Bord · HECK SW

Die Kennung bleibt stehen. Im Bild dahinter treibt der Sand weiter.

Die Heckkamera blickt nach hinten zu den Gittern. Der Bug zeigt zum Fels.

Für einen Augenblick reißt der Sand auf. Der mittlere Pfosten steht schief.

„Den kenn ich.“ Jona fährt mit dem Finger die Liste an der Schublade hinunter. „Da. Am 14. August sind wir ganz dicht daran vorbeigefahren. Ob wir die Aufnahme noch haben?“

### Kamera nach dem Archiv

EMPFÄNGER   Bild 18 · Bord · HECK SW

Die Kennung bleibt stehen. Im Bild dahinter treibt der Sand weiter.

Die Heckkamera blickt zum Meer.

Der Sand reißt kurz auf. In der Mitte steht derselbe schiefe Pfosten wie auf der Augustaufnahme.

## 3 - Die Aufnahme vom letzten Sommer

RIFF / Nachtwache / Aufnahme vollständig · schreibgeschützt

„Alles drauf.“ Jona atmet aus. „Bis der Nachtfilm hier oben ist, sitzen wir noch Tage hier.“

Die kurze Fahrt vom August liegt in vier Fassungen auf dem Schiff. SOMAs Bordcomputer kann den alten Weg mit der Karte und dem heutigen Sonarbild vergleichen. Dafür braucht er alle drei Dateien unten auf dem Laufwerk.

998 GB sind bereits belegt, einschließlich der Riffaufnahme. Karte und Sonarbild kommen noch dazu. Danach ist Platz für höchstens einen Vergleichsfilm.

Welche Fassung hat die größte Bildbreite und passt zusammen mit Karte und Sonarbild noch aufs Laufwerk? Wie viel Platz bleibt danach frei? Gebt die Einheit an.

Antwort · Film und Rest mit Einheit · Beispiel A 12 MB

```text
SOMA · Arbeitslaufwerk mit Riffaufnahme
Kapazität  Schon belegt  Karte zusätzlich  Sonar zusätzlich
1 TB       998 GB        650 MB            350 000 kB

Vergleichsfahrt · gleicher Ausschnitt und gleiche Dauer
Film  Bildbreite  Speicher
A     1280 Pixel  900 MB
B     2560 Pixel  1,1 GB
C     1600 Pixel  960 000 kB
D     1920 Pixel  960 MiB

Je mehr Bildpunkte, desto klarer die Streben.
Je Schritt × 1000 · TB → GB → MB → kB → B
1 MB = 1000 kB = 1 000 000 B
1 MiB = 1024 KiB = 1 048 576 B
```

**Hilfen**

- Welche Dateien braucht ihr bei jeder Fahrt, egal welchen Film ihr wählt?
- Vergleicht die Größen in Byte. Wie viele Byte hat ein MB, wie viele ein MiB?
- Schreibt für 1 TB zuerst 1000 GB. Zieht die 998 GB ab. Wie viel davon brauchen Karte und Sonar zusammen?
- Anderer Weg. Beginnt beim breitesten Bild. Addiert alle Dateien zur bisherigen Belegung in Byte. Wann ist die Summe erstmals höchstens so groß wie die Kapazität?

### Archiv zuerst

Karte, Sonarbild und Film C geladen. 40 MB frei.

14. August, Vorjahr · Der schiefe Pfosten im Ausschnitt.

„Wir haben eine halbe Stunde an dem Pfosten gezogen. Dann kam die Flut.“ Jona grinst.

„Welche Kamera liefert uns heute den Blick auf die Gitter?“

Im Empfänger liegen drei Pakete. Zwei tragen die Nummer des letzten Halts.

### Archiv nach der Kamera

Karte, Sonarbild und Film C geladen. 40 MB frei.

14. August, Vorjahr

Auf dem Augustbild steht der mittlere Pfosten genauso schief.

„Wir haben eine halbe Stunde an dem Pfosten gezogen. Dann kam die Flut.“ Jona grinst.

## Beide Bilder liegen vor

HECK FB - Rechts steht das Gitter offen. Eine helle Sandwolke streift den rechten Pfosten.

HECK SW - Die Pfosten im dichten Sand. Die Gitter sind verdeckt.

Jona legt die Hand auf den Hebel. „Genau wie damals. Rechts zwischen den …“

**Erst nach dem Weiterlesen oder beim Öffnen der Beschriftung**

Die Wolke verschwindet. Ein paar Sekunden später schiebt sich dieselbe helle Spitze wieder am Pfosten vorbei.

**Auf Abruf**

Empfänger · Bild 18 · Bord · HECK SW · Die Heckkamera blickt zum Meer.

Kartenarchiv · 14. August, Vorjahr · Film C · 40 MB frei · HECK FB

## 4 - Welches Bild läuft gerade?

Jonas Hand schwebt über dem Hebel. „Mit einem Tastendruck tauschen die Bilder die Plätze. Wenn ich umschalte, muss ich sofort sehen, welches von unten kommt.“

Die Beschriftung gehört zur Bildspur und wandert beim Umschalten mit. Ihr könnt zwei HTML-Zeilen und eine CSS-Regel ändern.

Macht die Kennung des Livebilds zur einzigen Hauptüberschrift. Ihre Schrift soll orange sein. Die Archivkennung bleibt ein Absatz mit weißer Schrift. Beide Hintergründe bleiben dunkel.

Antwort · Element und Klasse je Spur, dann Selektor und Eigenschaft

Quellen · 2 Empfänger, 3 Kartenarchiv

Im Entwurf steht zuerst HECK FB, dann HECK SW. Wählt jeweils Element und Klasse. Danach folgen Selektor und Eigenschaft.

```text
<p class="licht">HECK FB</p>
<p class="licht">HECK SW</p>
.licht { background-color: #ffb347; }

Beide Bilder erscheinen in Graustufen. Bild 17 zeigt die vorige Einstellung der Bordkamera. Eine Spur kann in Aufnahmen verschiedener Fahrten vorkommen.
HTML · h1 ist eine Hauptüberschrift, p ein Absatz. Beide können die Klasse licht oder still tragen.
CSS · h1 und p wählen nach Elementtyp, .licht und .still nach Klasse.
color färbt die Schrift, background-color die Fläche. #ffb347 ist Orange. Ohne Regel bleibt die Schrift weiß auf dunklem Grund.
```

**Hilfen**

- Welche Kennung findet ihr beim letzten Bordbild im Empfänger? Welche beim Augustfilm im Kartenarchiv?
- Blendet die Farbregel aus. Welche Kennung ist immer noch groß?
- Gebt den beiden Zeilen verschiedene Klassen. Wählt eine Klasse mit einem Punkt davor. Was ist jetzt orange?
- Anderer Weg. Wenn nur eine Zeile eine Überschrift ist, wie könnt ihr genau diese Zeile über ihren Elementtyp auswählen?

### Sobald nur das Livebild eine Hauptüberschrift hat

Jona zieht die Hand vom Hebel. „Das war letzten Sommer. Ich wär da jetzt reingefahren.“

### Nach der richtigen Farbregel

Ersatzpult · HECK SW ist die einzige orange Überschrift. · Auf dem Livebild ist die Tafel zu erkennen.

Jona schaltet um. Die orange Überschrift wandert mit dem Sand auf die andere Seite. Für einen Augenblick blitzt es darin auf wie in Idas Kreis. Gleich daneben leuchten weitere Punkte auf. Eine schnurgerade Reihe.

„Da. Könnt ihr das größer machen?“

## 5 - Löcher im Bild

„An den Gittern hängen Lotsenbojen. Die messen, wo noch ein Boot durchpasst.“ Jona vergrößert die Aufnahme.

„In der vierten Zeile steht, welche Boje wir vor uns haben. Wenn ich die Kopie noch mal hole, fehlen genau dieselben Punkte.“

Ergänzt nur die Fragezeichen. Lest danach die ganze vierte Zeile von links nach rechts. Meldet alle acht Bits, auch die Nullen am Anfang, und denselben Wert als zwei Hexziffern.

Antwort · 8 Bits und 2 Hexziffern · Beispiel 1010 0001 A1

Quellen · 4 Ersatzpult

Je Spalte fehlt ein Punkt. Im Textentwurf steht jede Stelle für eine Spalte.

```text
Werftplan · Leuchttafel
Spalte       1  2  3  4  5  6  7  8
Zeile 1      0  0  0  1  1  0  0  0
Zeile 2      0  ?  1  0  ?  ?  0  1
Zeile 3      1  1  1  1  1  1  1  1
4 · Kennung  ?  0  ?  ?  1  1  ?  ?
Zeile 5      0  0  0  1  1  0  0  0
Sollsumme    1  1  3  3  5  3  1  3
Gewicht      8  4  2  1  8  4  2  1

1 = an · 0 = aus · ? = in der Bildkopie verloren. Die Lampen selbst funktionieren.
Werftplan · Die Spiegelachse verläuft waagerecht durch Zeile 3. Die Sollsumme zählt die leuchtenden Punkte jeder Spalte. Die Kennung steht in Zeile 4.
Viererblock · 8 4 2 1. Addiert die Stellen mit einer 1. Die erste Hexziffer zählt Sechzehner, die zweite Einer.
Ganzes Byte · 128 64 32 16 8 4 2 1

Hex · Dezimalwerte
0 0   1 1   2 2   3 3   4 4   5 5
6 6   7 7   8 8   9 9   A 10   B 11
C 12   D 13   E 14   F 15
```

**Hilfen**

- Liegen in einer Spalte jemals zwei Fragezeichen?
- Legt ein Lineal auf die mittlere Reihe. Welche Punkte liegen gleich weit darüber und darunter?
- Deckt eine Hälfte der Zeile ab. Die vier Stellen zählen 8, 4, 2 und 1. Bei 1010 zählen 8 und 2. Sucht den Wert 10 in der Hex-Tafel.
- Anderer Weg. Zieht von der Sollsumme die sichtbaren Einsen ab. Welcher Wert fehlt in dieser Spalte?

### Nach der Rekonstruktion

Leuchttafel · Zeile 4 · 0010 1101 · 2D · Zwei Bojen tragen dieselbe Kennung.

Jona setzt die Bleistiftspitze neben die Kennung. Dann wandert sie auf dem Plan ein Stück nach oben.

„Moment. Die steht hier zweimal.“

An der Messstation steht auf beiden Bojen 2D, in der Nachbarhöhle auf beiden 53. Die oberen hängen auf 72 m, die unteren auf 76 m.

„Vier Meter Unterschied. Oben passt vielleicht noch ein Boot durch, während unten schon Geröll liegt.“

## 6 - Das Echo der 76

Jona legt den Bleistift auf den Plan. Die Spitze zeigt zum Bug. „So rum sitzt mein Hebel. Ihr schaut hinten raus. Wenn ihr mir links sagt, weiß ich noch nicht, ob ihr das Bild meint oder meine Hand.“

Wählt die Meldung für SOMA. Gebt die freie Seite im Heckbild als L oder R an, dann die Richtung für Jonas Hebel und zuletzt das Echo als zwei Hexziffern.

Antwort · Bildzeichen, Hebel und Echo in Hex · Beispiel R links 0F

Quellen · 1 Bordschreiber, 2 Empfänger, 5 Leuchttafel

```text
Die Adresse besteht aus der Kennung auf der Leuchttafel und der Tiefe der Boje. Markiert eine Zeile oder tippt boje, die Kennung und die Tiefe in Metern.

Nahfenster · EMPFANG   … 76

Die Nahantenne empfängt von der Boje vor der Heckkamera nur das letzte Feld. Im Speicher stehen die vollständigen Meldungen beider Höhlen.

Der Lotse schaut wie die Heckkamera zum Meer. L und R bedeuten links und rechts in diesem Bild. Jonas Hebel gilt für den Blick zum Bug.

Auf jeder Höhe hat das Tor eine eigene Leiste mit acht Lampen. In der Tabelle steht das Muster von innen. Der Empfänger außen liest dieselben Lampen von seiner Seite aus, ebenfalls von links nach rechts. Oben bleibt oben. Erst wenn SOMA das passende Echo zurückschickt, hebt sich das Gitter.

Meldungsspeicher - Messstation und Nachbarhöhle
Boje  Tiefe  Torleiste innen  Seite (ASCII)
53    76 m   1010 0011        82
2D    72 m   0100 1101        82
2D    76 m   0011 0101        76
53    72 m   0110 0011        76

Werftprobe · innen 0100 · außen 0010

Viererblock · 8 4 2 1. Addiert die Stellen mit einer 1. Die erste Hexziffer zählt Sechzehner, die zweite Einer.
Ganzes Byte · 128 64 32 16 8 4 2 1

ASCII · Dezimalwerte
A 65   B 66   C 67   D 68   E 69   F 70
G 71   H 72   I 73   J 74   K 75   L 76
M 77   N 78   O 79   P 80   Q 81   R 82
S 83   T 84   U 85   V 86   W 87   X 88
Y 89   Z 90

Hex · Dezimalwerte
0 0   1 1   2 2   3 3   4 4   5 5
6 6   7 7   8 8   9 9   A 10   B 11
C 12   D 13   E 14   F 15
```

**Hilfen**

- Welche Meldungen tragen eure Kennung? Welche Tiefe steht im Bordschreiber?
- Neben welcher Zahl steht eine Einheit? Für welche braucht ihr ASCII?
- Legt einen Stift mit der Spitze zum Bug auf den Plan. Zeigt im Heckbild zum freien Durchlass. Dreht euch zum Bug. Auf welcher Seite liegt der Durchlass jetzt?
- Anderer Weg. Nehmt eine Hebelrichtung an. Welches Bildzeichen müsste dazu passen? Prüft, ob es dazu eine Meldung an eurer Adresse gibt.

Am Tor. Dreht für das Echo einen Streifen mit den acht Lampen um. Oben bleibt oben.

### Kursentwurf

Heckkamera und Lotse blicken zum Meer, der Bug ins Becken. Der Empfänger sitzt außen. Beide Seiten zählen von links nach rechts. Die innere Lampe 1 ist von außen die achte.

„Ich hab die Hand am Hebel. Gebt mir ein Zeichen.“

### Erst nach dem Senden des richtigen Kurses

Lotsenanlage · 2D auf 76 m · L · Echo AC · Hebel nach rechts, dann rückwärts durch das Gitter.

Das linke Gitter ruckt. Ein Büschel Tang fährt an der untersten Strebe mit nach oben. Jona drückt den Hebel nach rechts. Im Heckbild rückt die offene Durchfahrt in die Mitte.

„Jetzt rückwärts.“

Der schiefe Pfosten gleitet am Bildrand vorbei. Rechts davon reißt der Sand auf. Dort, wo im Sommer das Wasser frei war, steckt ein kantiger Felsblock zwischen den Streben.

Für einen Moment füllt der Tang den ganzen Bildschirm. Hinter dem Rahmen wird das Wasser klar. Jona lässt SOMA aufsteigen.

Dann wird das Wasser hell.

## An Deck

Oben an der Reling pfeift jemand. Die gelbe Nase von SOMA stößt durch die Oberfläche.

### Nach dem Auslesen des Bordcomputers

Eine halbe Stunde später hängt SOMA im Kran. Jona schiebt das erste Bild der Nachtaufnahme genau unter Idas Kreis auf dem Schirm. Der blaue Stift rollt über den Tisch. Jona fängt ihn auf, ohne hinzusehen.

Das Licht sitzt genau im Kreis.

Ein Licht geht ein Stück weiter rechts an.

„Da!“ Jona beugt sich vor. „Wartet. Der erste Punkt ist ja noch da.“

Eine blaue Linie läuft über den Fels, verzweigt sich und zieht sich über das ganze Riff.

Jona greift zum Bordtelefon. Es klingelt nur einmal.

„Habt ihr den Film?“

Jona schaut auf den Stift in der Hand. „Ja. Und deinen Stift hab ich auch.“

Einen Moment ist es still. „Wozu brauchst du den?“

„Ich muss den Kreis größer machen.“
