# SOMA · Rätselkarten und Übergänge

Nur für die Lehrkraft.

## 01 · Zwei Anzeigen

„Als der Brocken runterkam, waren wir schon beim zweiten Halt. Ich kann die Tiefe halten lassen, wenn ihr mir sagt, an welcher Leitung der Tiefenmesser hängt.“

Welcher Kanal misst die Tiefe? Gebt den Buchstaben und die Tiefe beim letzten Halt ein.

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

Jona · „Die Tiefe halte ich jetzt. Guckt mal unten. Schon wieder eine 76.“
Pult · Bild 18 liegt vor. Kamera und Kartenarchiv sind erreichbar.

## 02 · Das letzte Standbild

„Ich seh zwei Pfosten. Wenn ich näher ranzoome, seh ich zwei dickere Pfosten. Kriegt ihr raus, welche Kamera mir das schickt?“

Sucht das Bordbild vom letzten Halt. Lest den Namen der Kamera und das Kürzel der Bildspur. Gebt beides ein.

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

Pult · Bild 18 · HECK SW · Schwarzweißbild
Jona · „Die Kamera sitzt hinten. Ich zeichne euch den Blickwinkel ein.“

## 03 · Die Aufnahme vom letzten Sommer

„Letzten Sommer sind wir die Strecke abgefahren. Im kleinen Bild laufen die Stäbe der beiden Gitter zu einem grauen Fleck zusammen.“

Ladet die Karte, das Sonarbild und die schärfste Filmfassung, die noch passt. Wie viel Platz bleibt danach frei? Gebt den Buchstaben des Films und den Rest mit Einheit ein.

```text
Arbeitslaufwerk · Riffvideo schreibgeschützt
Kapazität  Belegt  Karte   Sonar
1 TB       998 GB  650 MB  350 000 kB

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

Archiv · Vergleichsfahrt · 14. August, Vorjahr · Film C · 40 MB frei
Jona · „Den Pfosten kenn ich. Wir haben damals eine halbe Stunde versucht, den gerade zu kriegen. Und dann kam die Flut.“

## Die Hand am Hebel · nach beiden Bildern

Das Pult stellt die beiden Bilder nebeneinander. Über dem einen steht „HECK FB“, über dem anderen „HECK SW“. Beide Bilder zeigen dieselben schiefen Pfosten. Auf einem steht das rechte Gitter offen. Dahinter schimmert das Meer. Eine milchige Wolke zieht vorbei.

Jona legt die Hand auf den Hebel. „Rechts zwischen den …“

Die Wolke zieht noch einmal genau denselben Bogen.

„Moment. Welches davon läuft gerade in der Schleife?“

## 04 · Welches Bild läuft gerade?

„Könnt ihr mir die Kamera, die jetzt läuft, groß drüberschreiben? Wenn die Sonne hier reinscheint, kann ich die Farben kaum auseinanderhalten.“

Macht die Kennung des Livebilds zur einzigen Hauptüberschrift. Ihre Schrift soll orange sein. Setzt die Kennung der Aufnahme aus dem Archiv als Absatz in weißer Schrift. Beide Hintergründe bleiben dunkel.

```text
<p class="licht">HECK FB</p>
<p class="licht">HECK SW</p>
.licht { background-color: #ffb347; }

Empfänger · Bild 18 · HECK SW · Schwarzweißbild
Archiv · 14. August, Vorjahr · Film C · HECK FB · Farbbild
Beide Bilder erscheinen hier in Graustufen. Bild 17 stammt von der vorigen Einstellung der Bordkamera.
HTML · h1 ist eine Hauptüberschrift, p ein Absatz. Beide können die Klasse licht oder still tragen.
CSS · h1 und p wählen nach Elementtyp, .licht und .still nach Klasse.
color färbt die Schrift, background-color die Fläche. #ffb347 ist Orange. Ohne Regel bleibt die Schrift weiß auf dunklem Grund.
```

Entwurf am Pult

- Welche Kennung findet ihr beim letzten Bordbild? Welche beim Film vom letzten Sommer?
- Schaltet in der Vorschau die Farbe aus. Welche Zeile bleibt als Überschrift erkennbar?
- Gebt den beiden Zeilen verschiedene Klassen. Wählt eine Klasse mit einem Punkt davor. Was ist jetzt orange?
- Wenn nur eine Zeile eine Überschrift ist, wie könnt ihr genau diese Zeile über ihren Elementtyp auswählen?

**Nach Erfolg**

Jona · „Die freie Durchfahrt war auf dem alten Film.“ Jona nimmt die Hand vom Hebel. „Da, zwischen den Pfosten. Könnt ihr die kleinen Lampen größer machen?“

## 05 · Löcher im Bild

„Die Fragezeichen bleiben, auch wenn ich das Bild noch mal lade. Auf der Rückseite vom Plan hat jemand die Lampen nachgezählt.“

Ergänzt die fehlenden Punkte. Die vierte Zeile ist die Kennung der Boje. Übertragt sie als acht Bits und zwei Hexziffern.

```text
Bauplan · Leuchttafel
Spalte   1  2  3  4  5  6  7  8
Zeile 1  0  0  0  1  1  0  0  0
Zeile 2  0  ?  1  0  ?  ?  0  1
Zeile 3  1  1  1  1  1  1  1  1
Zeile 4  ?  0  ?  ?  1  1  ?  ?
Zeile 5  0  0  0  1  1  0  0  0
Summe    1  1  3  3  5  3  1  3
Gewicht  8  4  2  1  8  4  2  1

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

Pult · Bild ergänzt · Boje 2D
Jona · „Auf dem Plan steht zweimal 2D. Die eine hängt vier Meter über der anderen.“

## 06 · Das Echo der 76

„Der Sand ist jetzt überall. Ich sehe gerade noch die Spitze vom linken Pfosten. Wenn ich hier am Hebel nach links drücke, wo landet SOMA dann bei euch im Bild?“

Wählt die Meldung zu eurer Boje und Tiefe. Welches Zeichen steht für die Durchfahrt? In welche Richtung muss Jona den Hebel schieben? Sendet das Zeichen, die Hebelrichtung und das Echo in Hex.

```text
Lotsenanlage · Messstation
Boje  Tiefe  Torleiste innen  Seite (ASCII)
53    76 m   1010 0011        82
2D    72 m   0100 1101        82
2D    76 m   0011 0101        76
53    72 m   0110 0011        76

Werftprobe · innen 0011 · außen 1100

Der Lotse blickt aus der Höhle zum Meer. L und R bezeichnen links und rechts in seiner Blickrichtung. Der Fahrhebel richtet sich nach dem Bug.
Das Nahfenster zeigt das letzte Feld der Boje vor der Kamera. Im Speicher stehen die Meldungen beider Höhlen. Jede Tiefe hat eine eigene Torleiste.
Sensoren melden, wo kein Geröll liegt. Erst nach Bestätigung hebt sich dort das Schutzgitter vor den Messgeräten.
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

Das Gitter links im Heckbild ruckt. Ein Büschel Tang hängt an der untersten Strebe und fährt mit nach oben.

„Ein Stück nach rechts“, sagt Jona leise. „Und jetzt rückwärts.“

Der Pfosten wandert an den Bildrand. Für einen Augenblick füllt der Tang den ganzen Monitor aus. Dann wird das Wasser hell.

Oben an der Reling pfeift jemand. Die gelbe Nase von SOMA stößt durch die Oberfläche.

## Riffaufnahme

Eine halbe Stunde später hängt SOMA im Kran. Jona öffnet die Datei von letzter Nacht.

Das erste Bild kennt ihr schon. Der helle Punkt sitzt genau in Idas Kreis.

Im nächsten Bild leuchtet ein zweiter Punkt knapp daneben. Dann einer weiter oben, noch einer.

Eine blaue Linie läuft über den Fels, verzweigt sich und zieht sich über das ganze Riff.

Jona greift zum Bordtelefon.

„Ida? Ich bin’s. Hast du den blauen Stift noch?“

„Der liegt doch neben deiner Tastatur.“

„Ich muss den Kreis größer machen.“

Ida möchte wissen, warum Jona nach rechts gesteuert hat. Zeigt ihr zwei Stellen am Pult, die das erklären.
