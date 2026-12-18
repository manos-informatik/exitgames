// Ein gemeinsamer Textbestand für Spiel, Arbeitsblätter und Lehrkraftkarten.
export const intro = [
  'Auf dem Forschungsschiff fällt ein nasser Handschuh auf die Tastatur. „Der war’s nicht“, sagt Jona und zieht ihn weg. „Da stand vorher schon dreimal die 76.“',
  'Unter dem Schiff hat ein Felssturz den Eingang einer Basalthöhle verschlossen. Unser unbemanntes Tauchboot SOMA sitzt dahinter. Es hat die ersten Aufnahmen von einem leuchtenden Riff an Bord.',
  '„Die alten Lotsenbojen markieren noch einen zweiten Ausgang“, sagt Jona. „Ich kann das Boot steuern. Aber seit dem Stoß fehlen auf meinem Bildschirm die Beschriftungen. Ihr habt Zugriff auf das Ersatzpult. Findet die Boje und lotst SOMA hinaus!“'
]
export const exercise = {
  title:'Funkprobe', scene:'Jona testet mit euch ein Übungsgerät. Euer Tauchgang bleibt unverändert.',
  goal:'Öffnet mit „Daten“ die Testkarte. Probiert erst solve AUS, dann solve AN. Nach der Probe startet ihr mit „Zur Mission“.',
  data:'Testkarte · Deck\nLampe   AN\nMotor   AUS\n\nSendet den Zustand der Lampe.',
  format:'Zustand der Lampe', example:'AUS',
  hints:['Welches Gerät ist gefragt?', 'Lest rechts neben dem Gerät.', 'Sucht die Zeile „Lampe“.', 'Streicht die Motorzeile.'],
  success:'Funkprobe bestanden. Im Spiel könnt ihr die Antwort auch direkt ins Feld schreiben.'
}
export const glossary = `Daten sind gespeicherte Zeichen oder Werte. Mit dem passenden Zusammenhang gewinnen wir daraus Informationen.
Ein Bit ist eine 0 oder 1. Acht Bits ergeben ein Byte (B). Ein Pixel ist ein Bildpunkt.
Binär zählen wir mit zwei Ziffern, hexadezimal mit 16. Vier Bits passen in eine Hexziffer. ASCII ordnet Zeichen Zahlen zu.
Präfixe geben die Größenordnung an. kB, MB, GB und TB wachsen jeweils um den Faktor 1000. Bei KiB, MiB, GiB und TiB ist es 1024.
HTML legt Inhalt und Struktur einer Webseite fest. CSS bestimmt die Darstellung. Ein Selektor wählt die Elemente aus, für die eine Regel gilt.
Bug ist vorne, Heck ist hinten. Eine Lotsenboje weist Booten den Weg.`
export const report = 'Wie habt ihr SOMA geholfen? Nennt zwei Beobachtungen mit Quelle. Erklärt, wie sich aus den Daten jeweils eine Information ergab und wo eure Deutung an eine Grenze stößt.'
export const sheets = [
{
  title:'Die fehlenden Etiketten',
  scene:'„76 … 76 … 76. Hört ihr das auch?“ Jona schiebt euch vier Messreihen zu. „Der Tiefenmesser muss noch laufen.“',
  goal:'Findet den Kanal des Tiefenmessers. Sendet seinen Buchstaben und die aktuelle Tiefe in Metern.',
  data:`Bordschreiber    vor dem Stoß → jetzt
Kanal        1      2      3      4
  A         78     77     76     76
  B         70     72     74     74
  C         72     74     76     76
  D         72     74     76     78

Fahrtenbuch von Jona
„Von 72 m zweimal 2 m abgetaucht,
dann auf gleicher Höhe gewartet.“

Kabeltest der Werft
A und B messen am Akku. C oder D misst
die Tiefe. Beim Halt bleibt sie gleich.`,
  format:'Kanal und Tiefe in m',example:'B 18 m',
  hints:['Welche Reihen enden mit zwei gleichen Werten?', 'Beim Abtauchen nimmt die Tiefe zu.', 'Beginnt im Fahrtenbuch bei 72. Wie groß ist die Tiefe nach dem ersten Schritt?', 'Nutzt nur den Kabeltest und den letzten Abschnitt der Fahrt. Welcher Anschluss scheidet aus?'],
  success:'Der Tiefenmesser zeigt 76 m. Jona hält die Höhe. „Merkwürdig. Selbst bei abgezogenem Tiefenmesser funkt da noch etwas die 76.“ Kamera und Speicher sind erreichbar.',
  answer:'C 76'
},
{
  title:'Ein stummes Bild',
  scene:'Eine Kamera sendet wieder. Auf dem Bild steht ein Felsen. Jona will wissen, in welche Richtung die Kamera schaut.',
  goal:'Lest die vier Zeichen der Kamerakennung. Sendet das Wort in der Reihenfolge des empfangenen Pakets.',
  data:`Empfänger · Textmodus ASCII
Paket      72   69   67   75
Testbild   72   79   67   72   HOCH

ASCII-Tafel · Dezimalwerte
A 65   B 66   C 67   D 68   E 69
F 70   G 71   H 72   I 73   J 74
K 75   L 76   M 77   N 78   O 79
P 80   Q 81   R 82   S 83   T 84
U 85   V 86   W 87   X 88   Y 89
Z 90

Jede Zahl steht für ein Zeichen.
Ein Schritt vorwärts im Alphabet
erhöht den ASCII-Wert hier um eins.`,
  format:'Vier Buchstaben A–Z', example:'MAST',
  hints:['Wo stimmen Testbild und Paket überein?', 'ASCII ist eine Zuordnung. Sucht die Zahlen in der Tafel.', '72 steht für H. Lest auch die drei übrigen Zahlen von links nach rechts.', 'Startet beim Testwort. Um wie viele Alphabetplätze ändern sich die zweite und vierte Stelle?'],
  success:'Die Kamera sitzt am Heck und schaut nach hinten. Jona markiert die Blickrichtung auf dem Bootsplan. „Mein Steuerpult schaut aber nach vorn.“',
  answer:'HECK'
},
{
  title:'Platz für die Karte',
  scene:'Das Riffvideo belegt fast das ganze Laufwerk. Löschen ist tabu. Für die Heimfahrt braucht Jona die Karte, das Sonarbild und genau einen Kameraclip.',
  goal:'Wie viel Platz bleibt nach Karte und Sonarbild für den Clip? Wählt den größten passenden Clip. Sendet den freien Platz vor dem Clip und seinen Buchstaben.',
  data:`Bordspeicher · jeweils exakte Größen
Kapazität     1 TB
Belegt      998 GB
Karte       650 MB
Sonarbild   350 000 kB

Clips für die Navigation
A    900 MB           B    1,1 GB
C    1 000 000 kB     D    1024 MiB

SI · je Schritt nach rechts × 1000
TB → GB → MB → kB → B
Tera, Giga, Mega, Kilo, Byte

Achtung bei „i“ im Kürzel
1 MiB = 1024 KiB = 1 048 576 B
1 MB  = 1000 kB  = 1 000 000 B`,
  format:'Platz mit Einheit und Clip A–D',example:'2,5 GB A',
  hints:['Welche Einheiten stehen in den vier Speicherzeilen?', 'Rechnet alles in MB. Die Zahl wächst beim Wechsel von GB zu MB.', '1 TB entspricht 1000 GB. Zieht zuerst die belegten 998 GB ab.', 'Prüft vom größten Clip aus, ob alle Dateien zusammen auf das Laufwerk passen. Vergleicht dazu in Byte.'],
  success:'Karte, Sonarbild und Clip C sind an Bord. Der Speicher ist bis zum letzten Byte voll. Auf der Karte liegt ein zweiter Tunnel hinter dem Boot.',
  answer:'1000000000 C'
},
{
  title:'Zwei vertauschte Anzeigen',names:['BUG','HECK'],
  scene:'Der Clip läuft, aber auf der Webseite des Steuerpults sehen beide Beschriftungen gleich aus. „Wenn ich jetzt den falschen Blick wähle, fahre ich gegen die Wand.“',
  goal:'Baut die Anzeige so um, dass die aktive Kamera aus Station 2 die einzige Hauptüberschrift mit orangem Text ist. Die andere bleibt ein weißer Absatz. Beide Hintergründe bleiben dunkel.',
  data:`Webseite · zwei Bausteine
<… class="licht">BUG</…>
<… class="licht">HECK</…>

HTML · wählt für jede Zeile
h1 = Hauptüberschrift    p = Absatz
Klasse = licht oder still

CSS · genau eine Regel
SELEKTOR { EIGENSCHAFT: #ffb347; }
h1 oder p wählt nach Elementtyp.
.licht oder .still wählt nach Klasse.
color färbt Text, background-color
färbt den Hintergrund. #ffb347 ist Orange.

Ohne Treffer bleibt der Text weiß
auf dunklem Grund. Probiert eigene
Kombinationen in der Vorschau.`,
  format:'BUG-Tag Klasse HECK-Tag Klasse Selektor Eigenschaft',example:'h1 licht p still .still color',
  hints:['Was muss sich auch ohne Farbe unterscheiden?', 'Setzt zuerst h1 und p. Prüft die Struktur in der Vorschau.', 'Gebt den Zeilen unterschiedliche Klassen. Wählt per Punkt die Klasse der aktiven Kamera aus. Welche Eigenschaft färbt Buchstaben?', 'Braucht ihr die Klassen überhaupt? Ein Selektor kann direkt einen HTML-Elementtyp ansprechen.'],
  success:'Die Überschrift HECK leuchtet orange. Jona schaltet auf das richtige Bild. Am Rand des Tunnels taucht eine Boje auf. Eine ihrer Pixelzeilen flackert.'
},
{
  title:'Die Lücke im Licht',
  scene:'Eine Reihe der Leuchtpunkte fehlt im Kamerabild. Zum Glück hat die Werft die Bauzeichnung der Boje auf der Karte hinterlegt.',
  goal:'Repariert Zeile 4 von links nach rechts. Sendet die acht Bits und dieselbe Kennung als zwei Hexziffern.',
  data:`Boje · 8 Spalten, 5 Zeilen
1      0 0 0 1 1 0 0 0
2      0 0 1 0 1 1 0 1
3      1 1 1 1 1 1 1 1
4      ? ? ? ? ? ? ? ?
5      0 0 0 1 1 0 0 0
Summe  1 1 3 3 5 3 1 3

1 = an, 0 = aus. Die Summe zählt
leuchtende Pixel pro Spalte. Die
Mittellinie in Zeile 3 ist eine
Spiegelachse für oben und unten.

Hex · pro Viererblock von links
Gewichte 8 4 2 1 · addiert nur die
Gewichte an Stellen mit einer 1.
A=10 B=11 C=12 D=13 E=14 F=15
Beispiel 1010 0001 wird A1.
Ganzes Byte · 128 64 32 16 8 4 2 1
Erste Hexziffer zählt Sechzehner,
zweite Hexziffer die Einer.`,
  format:'8 Bits und 2 Hexziffern', example:'10100001 A1',
  hints:['Was passiert beim Spiegeln an einer waagerechten Linie?', 'Zeile 4 ist genauso weit von Zeile 3 entfernt wie Zeile 2. Die Spalten bleiben stehen.', 'Teilt eure Reihe nach vier Bits. Aus 0010 wird 0 + 0 + 2 + 0. Was ergibt der zweite Block?', 'Zieht die bekannten Einsen von jeder Spaltensumme ab. Berechnet den ganzen Bytewert und teilt ihn mit Rest durch 16.'],
  success:'Die Boje mit Kennung 2D leuchtet vollständig. Ihr Empfänger meldet mehrere Wegsignale vom Riff. Jona hält SOMA vor der Abzweigung.',
  answer:'00101101 2D'
},
{
  title:'Das Echo der 76',
  scene:'„Da ist sie wieder, die 76!“ Jona zeigt auf den Empfänger. „Diesmal steht sie in einer ganz anderen Spalte. Welche Seite ist frei?“',
  goal:'Findet das Signal eurer Boje auf eurer Tiefe. Sendet das ASCII-Zeichen, die Seite am Steuerpult und das Echo als Hexwert. Damit öffnet ihr das Gitter am Ausgang.',
  data:`Lotsenfunk · Boje in Hex, Tiefe in m
Boje   Tiefe   Bildseite (ASCII dezimal)
 53      76       82
 2D      72       82
 2D      76       76
 53      72       76

L = links, R = rechts im Kamerabild.
Das Pult blickt zum Bug. Bei Blick
nach hinten sind links und rechts
gegenüber dem Pult vertauscht.
Die ASCII-Tafel steht in Station 2.

Antwort an die Boje
Spiegelt die acht Bits der Kennung
links ↔ rechts. Sendet dieses Echo
als zwei Hexziffern. Beispiel für
vier Bits allein: 0011 → 1100.

Werfttest · bei Blick nach hinten
Pult links  → Bild R → 82
Pult rechts → Bild L → 76
Spiegelpaare für einzelne Hexziffern
0↔0  1↔8  2↔4  3↔C  5↔A  6↔6
7↔E  9↔9  B↔D  F↔F`,
  format:'Bildzeichen L/R, Pultseite links/rechts, Echo in Hex', example:'R links 0F',
  hints:['Vergleicht beide ersten Spalten mit den gesicherten Werten aus Station 1 und 5.', 'Diesmal ist die letzte Zahl ein Zeichen. Wohin blickt die Kamera? Und wohin blickt Jona?', 'Schreibt die letzte Stelle der Bitreihe als erste auf, die vorletzte als zweite und so weiter. Teilt erst danach in Viererblöcke.', 'Prüft vom Pult aus mit dem Werfttest. Beim Echo könnt ihr die beiden Hexziffern einzeln spiegeln. Was passiert mit ihren Plätzen?'],
  success:'Das Gitter hebt sich. Jona schiebt den Hebel nach rechts. Erst zieht der Fels am Fenster vorbei, dann fällt Sonnenlicht auf das Deck. SOMA ist frei. Das Riffvideo ist gerettet. „76 Meter tief und ein L im Kamerabild. Zum Glück habt ihr auf die Spalten geschaut.“',
  answer:'L RECHTS B4'
}
]
