# SOMA · Rätselkarten und Übergänge

Nur für die Lehrkraft. Diese Übersicht wird bei Änderungen mit [inhalt.js](inhalt.js) abgeglichen.

## Funkprobe · vor dem Wachwechsel

Es wird dunkel auf dem Forschungsschiff. Das kleine Tauchboot SOMA hängt schon am Kran. Ida meldet sich vom Deck. „Gestern ist das Kamerabild hängen geblieben. Ich leg mal den Schalter um. Seht ihr die Lampe leuchten?“

Nach der ersten Meldung

„Stimmt“, sagt Ida. „Aber ein Standbild könnte genauso aussehen. Passt auf, ich schalte noch mal.“

Ihr hört das Klicken im Funk. Ida wartet am Schalter. „Was zeigt eure Kamera jetzt?“

Nach dem richtigen Funkspruch

„Erst an, dann aus. Das Bild kommt an!“ Ida gibt dem Kranführer ein Zeichen. Langsam sinkt die gelbe Nase von SOMA ins Wasser.

## 01 · Zweiter Halt

„Beim zweiten Halt kam der Brocken runter. Auf welcher Leitung hab ich die Tiefe?“

Welcher Kanal misst die Tiefe? Wie tief war SOMA beim zweiten Halt?

```text
Bordschreiber · Bildnummern
Kanal  14  15  16  17  18
A      78  77  76  76  76
B      70  72  72  74  74
C      72  74  74  76  76
D      72  72  74  76  76

Fahrtenbuch · 72 m · 2 m tiefer · Halt · 2 m tiefer · Halt
Anschlüsse · A und B am Akku. C und D am Messblock.
Werftprobe · Beim ersten Schub reagiert der Tiefenmesser sofort.
```

Kanal und Tiefe · Beispiel `B 18 m`

- Welche Reihen sehen am Ende genau gleich aus?
- Beim Abtauchen wächst die Zahl. Während eines Halts bleibt sie stehen.
- Schreibt 72 unter Bild 14. Bei Bild 15 ist SOMA zwei Meter tiefer. Was steht dann unter Bild 16?
- Welche Leitungen gehen zum Messblock? Vergleicht nur den ersten Schub mit der Werftprobe.

**Nach Erfolg**

Die Linie auf dem Schreiber wird waagerecht. Jona nimmt die Hand vom Regler. Die Linie bleibt, wo sie ist.

„Gut. Jetzt hält sie sich von allein.“

Am Ersatzpult die Tiefenkopie ausblenden und den Empfang beobachten.

„Da ist sie schon wieder.“ Jona schiebt den Stuhl näher. „Wer schickt uns denn da was?“

„Als wir letzten Sommer hier durch sind, konntest du jede Schraube an den Gittern zählen. Jetzt seh ich vor lauter Sand kaum die Pfosten.“

Neben dem Empfänger blinkt eine Bildnummer. Jona zieht die Schublade unter dem Pult auf. Auf der Innenseite klebt ein Zettel mit den Daten der alten Messfahrten.

## 02 · Das letzte Bordbild

„Ich seh zwei Pfosten. Wenn ich näher ranzoome, seh ich zwei dickere Pfosten.“

Welche Kamera und welche Spur gehören zum letzten Halt?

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

Kamera und Spur · Beispiel `MAST UV`

- Welche zwei Zeilen tragen dieselbe Bildnummer? Woher kommen sie?
- In der ASCII-Tafel gehört zu jeder Zahl ein Zeichen. Haltet die beiden letzten Zahlen als Paar zusammen.
- Sucht die erste Zahl des Bordbilds in der Tafel. Schreibt den Buchstaben direkt unter die Zahl.
- Legt die Werftprobe unter die Testzeile. Wie weit müsst ihr jeden Buchstaben im Alphabet verschieben, damit sein Zahlenwert zur Bordzeile passt?

**Nach Erfolg**

EMPFÄNGER   Bild 18 · Bord · HECK SW

**Nur wenn dieser Fund zuerst kommt**

Für einen Augenblick reißt der Sand auf. Einer der Pfosten steht so schief, dass seine Spitze fast den Bildrand berührt. Dann ist wieder alles grau.

„Den kenn ich.“ Jona fährt mit dem Finger die Liste an der Schublade hinunter. „August. Wir sind damals ganz dicht daran vorbeigefahren. Wenn wir die Aufnahme finden, weiß ich wieder, wo die Gitter anfangen.“

## 03 · Die Aufnahme vom letzten Sommer

`RIFF / Nachtwache / Aufnahme vollständig · schreibgeschützt`

„Die Kamera hat also weitergefilmt.“ Jona atmet aus. „Für den ganzen Film bräuchten wir über diese Leitung Tage.“

Im Archiv auf dem Schiff liegen vier Fassungen eines kurzen Films. Um den alten Weg ins heutige Bild einzublenden, braucht SOMA einen davon zusammen mit Karte und Sonarbild auf dem Laufwerk.

„In der kleinen Aufnahme sieht das ganze Gitter aus wie ein grauer Fleck.“

Welcher Film zeigt die meisten Details und passt noch auf das Laufwerk? Wie viel bleibt frei?

```text
SOMA · Arbeitslaufwerk mit Riffaufnahme
Kapazität  Belegt  Karte (fest)  Sonar (fest)
1 TB       998 GB  650 MB        350 000 kB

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

Film und Rest mit Einheit · Beispiel `A 12 MB`

- Welche Dateien braucht ihr bei jeder Fahrt, egal welchen Film ihr wählt?
- Bei MB und kB liegt zwischen zwei Stufen der Faktor 1000. Was ändert sich bei MiB?
- Schreibt für 1 TB zuerst 1000 GB. Zieht die 998 GB ab. Wie viel davon brauchen Karte und Sonar zusammen?
- Beginnt beim schärfsten Film. Addiert alle Dateien zur bisherigen Belegung in Byte. Wann bleibt die Summe erstmals unter der Kapazität?

**Nach Erfolg**

ARCHIV   14. August, Vorjahr · Film C · 40 MB frei

14. August, Vorjahr · Der schiefe Pfosten im Ausschnitt.

„Eine halbe Stunde haben wir versucht, den gerade zu kriegen. Dann kam die Flut.“ Jona grinst.

**Nur wenn dieser Fund zuerst kommt**

„Von welcher Seite gucken wir heute eigentlich drauf?“

Im Empfänger liegen drei Pakete. Zwei tragen die Nummer des letzten Halts.

## Die Hand am Hebel · nach beiden Bildern

Jona legt die Hand auf den Hebel. „Genau wie damals. Rechts zwischen den …“

**Erst nach der Pause**

Die Wolke zieht noch einmal am selben Pfosten vorbei.

Die Quellen lassen sich mit `quelle 2` und `quelle 3` öffnen. Jonas Reaktion folgt bei eindeutiger Hauptüberschrift.

Jona zieht die Hand vom Hebel. „Das war letzten Sommer. Ich wär da jetzt reingefahren.“

Bei noch offenem Entwurf ergänzen.

„Schreibt mir die laufende Kamera groß drüber. Ich will das beim Umschalten sofort sehen.“

## 04 · Welches Bild läuft gerade?

„Wenn ich hier umschalte, tauschen die Bilder die Plätze.“ Jonas Hand schwebt noch über dem Hebel. „Wo seh ich, was da unten jetzt passiert?“

Livebild als einzige Hauptüberschrift, Schrift orange. Archiv als weißer Absatz. Beide Flächen dunkel.

```text
<p class="licht">HECK FB</p>
<p class="licht">HECK SW</p>
.licht { background-color: #ffb347; }

Beide Bilder erscheinen hier in Graustufen. Bild 17 stammt von der vorigen Einstellung der Bordkamera.
HTML · h1 ist eine Hauptüberschrift, p ein Absatz. Beide können die Klasse licht oder still tragen.
CSS · h1 und p wählen nach Elementtyp, .licht und .still nach Klasse.
color färbt die Schrift, background-color die Fläche. #ffb347 ist Orange. Ohne Regel bleibt die Schrift weiß auf dunklem Grund.
```

Element und Klasse je Spur, dann Selektor und Eigenschaft

- Welche Kennung findet ihr beim letzten Bordbild? Welche beim Film vom letzten Sommer?
- Schaltet in der Vorschau die Farbe aus. Welche Zeile bleibt als Überschrift erkennbar?
- Gebt den beiden Zeilen verschiedene Klassen. Wählt eine Klasse mit einem Punkt davor. Was ist jetzt orange?
- Wenn nur eine Zeile eine Überschrift ist, wie könnt ihr genau diese Zeile über ihren Elementtyp auswählen?

**Nach Erfolg**

Die beschrifteten Bilder vertauschen.

Jona vertauscht die beiden Bilder. Die große Überschrift wandert mit. Darunter wirbelt immer noch Sand.

„Gut, dass ich euch gefragt hab.“

Im Sand blitzt etwas auf. Für einen Augenblick sieht es aus wie der Punkt in Idas Kreis. Dann taucht direkt daneben eine ganze Reihe Lichter auf. Sie stehen schnurgerade.

„Geht mal näher ran.“

## 05 · Löcher im Bild

„Diese Tafeln hängen an den Lotsenbojen vor den Gittern“, sagt Jona. „Die Station misst, wo noch ein Boot durchpasst. Mit der Kennung finden wir die Meldung unserer Boje.“

Auf dem Pult erscheint die vergrößerte Bildkopie. „Ich hab sie zweimal angefordert. Immer dieselben Löcher.“

Ergänzt die Lücken. Welche Kennung steht in Zeile 4? Gebt sie binär und in Hex an.

```text
Werftplan · Leuchttafel
Spalte       1  2  3  4  5  6  7  8
Zeile 1      0  0  0  1  1  0  0  0
Zeile 2      0  ?  1  0  ?  ?  0  1
Zeile 3      1  1  1  1  1  1  1  1
4 · Kennung  ?  0  ?  ?  1  1  ?  ?
Zeile 5      0  0  0  1  1  0  0  0
Summe        1  1  3  3  5  3  1  3
Gewicht      8  4  2  1  8  4  2  1

1 = an · 0 = aus · ? = in der Bildkopie verloren. Die Lampen selbst funktionieren.
Die Spiegelachse verläuft waagerecht durch Zeile 3. Die Summe zählt die leuchtenden Punkte jeder Spalte.
Viererblock · 8 4 2 1. Addiert die Stellen mit einer 1. Die erste Hexziffer zählt Sechzehner, die zweite Einer.
Ganzes Byte · 128 64 32 16 8 4 2 1

Hex · Dezimalwerte
0 0   1 1   2 2   3 3   4 4   5 5
6 6   7 7   8 8   9 9   A 10   B 11
C 12   D 13   E 14   F 15
```

8 Bits und 2 Hexziffern · Beispiel `1010 0001 A1`

- Liegen in einer Spalte jemals zwei Fragezeichen?
- Legt ein Lineal auf die mittlere Reihe. Welche Punkte liegen gleich weit darüber und darunter?
- Deckt eine Hälfte der fertigen Zeile ab. Die vier Stellen zählen 8, 4, 2 und 1. Bei 1010 leuchten die 8 und die 2.
- Zählt die sichtbaren Einsen einer Spalte. Wie viele fehlen bis zur Zahl darunter? Den Wert der fertigen Zeile könnt ihr auch durch 16 teilen und den Rest bestimmen.

**Nach Erfolg**

Boje 2D

Jona setzt die Bleistiftspitze neben die Kennung. Dann wandert sie auf dem Plan ein Stück nach oben.

„Moment. Die steht hier zweimal.“

Die Seitenansicht erscheint am Pult.

Zwischen den beiden Bojen liegen vier Meter. Oben kann der Weg frei sein und unten liegt schon Geröll vor dem Gitter.

## 06 · Das Echo der 76

Jona legt den Bleistift auf den Plan, die Spitze zum Bug. „Danach richtet sich mein Hebel. Ihr guckt hinten raus.“ Jona tippt den Stift von der Seite an. „Wenn ich jetzt schiebe, an welchem Pfosten kommen wir dann vorbei?“

Welche Meldung gehört zu SOMA? Legt Bildseite, Hebelrichtung und Echo fest.

```text
Nahfenster · EMPFANG   … 76

Lotsenanlage · Messstation
Boje  Tiefe  Torleiste innen  Seite (ASCII)
53    76 m   1010 0011        82
2D    72 m   0100 1101        82
2D    76 m   0011 0101        76
53    72 m   0110 0011        76

Werftprobe · innen 0011 · außen 1100

Der Lotse blickt wie die Heckkamera zum Meer. L und R bedeuten links und rechts in dieser Blickrichtung. Der Fahrhebel richtet sich nach dem Bug.
Im Nahfenster unter EMPFANG kommt nur das letzte Feld der Boje vor der Kamera an. Im Speicher stehen die Meldungen beider Höhlen. Jede Tiefe hat eine eigene Torleiste.
Sensoren melden, wo kein Geröll liegt. Das Gitter hebt sich erst, wenn SOMA das Muster der acht Lampen am Tor als Echo zurückschickt.
Die Torleiste ist durchsichtig. Jede Seite zählt die Lampen von links nach rechts. Der Empfänger außen erwartet das Muster von seiner Seite aus gelesen. Oben bleibt oben.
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

Bildzeichen, Hebel und Echo in Hex · Beispiel `R links 0F`

- Welche Zeilen passen zur Boje? Welche davon liegt auf Höhe des Boots?
- Lest die Überschriften über den beiden Zahlen. Für welche Spalte braucht ihr die Zeichentabelle?
- Legt einen Stift mit der Spitze zum Bug auf den Plan. Stellt euch ans stumpfe Ende und schaut zum Meer. Wo liegt jetzt die linke Seite des Bildes?
- Nehmt eine Hebelrichtung an. Welches Zeichen müsste dazu im Bild stehen? Vergleicht alle Meldungen mit diesem Zeichen. Dreht für das Echo einen Streifen mit den acht Lampen um.

**Nach Erfolg**

Das linke Gitter ruckt. Ein Büschel Tang hängt an der untersten Strebe und fährt mit nach oben.

„Ein Stück nach rechts“, sagt Jona. „Und jetzt rückwärts.“

Der schiefe Pfosten gleitet am Rand des Heckbilds vorbei. Dicht neben ihm reißt der Sand auf. Dort, wo im Sommer das Wasser frei war, steckt ein kantiger Felsblock zwischen den Streben.

Jona sieht noch hin, als der Tang schon den ganzen Bildschirm füllt.

Dann wird das Wasser hell.

Oben an der Reling pfeift jemand. Die gelbe Nase von SOMA stößt durch die Oberfläche.

Riffaufnahme verfügbar

## Riffaufnahme

Eine halbe Stunde später hängt SOMA im Kran. Jona zieht den Stuhl heran, auf dem ihr vorhin gesessen habt. Der blaue Stift rollt über den Tisch. Jona fängt ihn auf, ohne hinzusehen.

Im ersten Bild sitzt das Licht genau in Idas Kreis.

Im zweiten leuchtet es ein Stück weiter rechts.

„Sie hatte recht.“ Jona beugt sich vor. „Wartet mal. Der erste ist ja auch noch da.“

Eine blaue Linie läuft über den Fels, verzweigt sich und zieht sich über das ganze Riff.

Jona greift zum Bordtelefon. Es klingelt nur einmal.

„Habt ihr den Film?“

Jona schaut auf den Stift in der Hand. „Ja. Und deinen Stift hab ich auch.“

Einen Moment ist es still. „Wozu brauchst du den?“

„Ich muss den Kreis größer machen.“
