// Tabellen sind die gemeinsame Quelle für Pult und Textkopie.
const ascii = Array.from({length:26},(_,i)=>[String.fromCharCode(i+65),i+65])
const hex = Array.from({length:16},(_,i)=>[i.toString(16).toUpperCase(),i])
const grid = ['00011000','0?10??01','11111111','?0??11??','00011000']
const sums = [1,1,3,3,5,3,1,3]
const table = (title,heads,rows)=>({title,heads,rows})
const asciiHelp = ['ASCII · Ein Schritt vorwärts im Alphabet erhöht den Zahlenwert um eins.']
const hexHelp = ['Viererblock · 8 4 2 1. Addiert die Stellen mit einer 1. Die erste Hexziffer zählt Sechzehner, die zweite Einer.',
  'Ganzes Byte · 128 64 32 16 8 4 2 1']
export const glossary = {
  Daten:'Eine Zahl kann ein Messwert, ein Zeichen oder Teil eines Bildes sein. Überschriften, Einheit und Quelle helfen beim Lesen.',
  Boot:'Der Bug ist vorn, das Heck hinten. Backbord ist links, Steuerbord rechts, wenn man zum Bug schaut.',
  Kufe:'Eine Schiene unter dem Boot, auf der es aufsetzen kann.',
  Spur:'Eine Bildspur ist eine Folge von Aufnahmen. Das Kürzel der Spur gehört zur Kamera und kann auf mehreren Fahrten wiederkehren.',
  ASCII:'Diese Zeichentabelle ordnet jedem Zeichen eine Zahl zu. Hier braucht ihr die Großbuchstaben A bis Z.',
  Speicher:'Acht Bits bilden ein Byte (B). Von kB über MB und GB zu TB wächst die Einheit pro Stufe um den Faktor 1000, von KiB über MiB und GiB zu TiB um 1024.',
  Auflösung:'Ein Pixel ist ein Bildpunkt. Bei gleichem Ausschnitt lassen sich mit mehr Bildpunkten feinere Einzelheiten erkennen.',
  Sonar:'Mit Schall misst das Sonar den Abstand zu Hindernissen.',
  HTML:'Die Elemente einer Webseite beschreiben ihre Struktur. Ein Start- und ein End-Tag umschließen den Text. class gibt dem Element eine Klasse.',
  CSS:'Eine Regel legt die Darstellung fest. Ein Selektor wählt Elemente aus. Die Eigenschaft bestimmt, was sich bei ihnen ändert.',
  Binär:'Ein Bit ist eine 0 oder eine 1. Die Stellenwerte verdoppeln sich von rechts nach links. Ein Pixel kann mit einem Bit hell oder dunkel sein.',
  Hex:'Das Hexadezimalsystem hat 16 Ziffern von 0 bis F. Vier Bits passen in eine Hexziffer. 0x vor einer Zahl bezeichnet die Hexschreibweise.',
  Lotse:'An der Messstation übernimmt eine automatische Anlage die Arbeit eines Lotsen. Ihre Bojen melden, wo ein Boot durchpasst.',
  Adresse:'Kennung und Tiefe zusammen bezeichnen eine bestimmte Boje.',
  Echo:'SOMA bestätigt das Signal am Tor, indem es das Lichtmuster an den Empfänger zurückschickt.'
}
const deckFrames=[
  {pic:'decklicht',lit:true,description:'Die Lampe strahlt. Helle Streifen reichen weit über das Glas hinaus.'},
  {pic:'deckdunkel',lit:false,description:'Das Glas ist dunkel. Um die Lampe sind keine Lichtstrahlen zu sehen.'}
]
export const exercise = {
  title:'Funkprobe - am Vorabend',
  scene:'Es wird dunkel auf dem Forschungsschiff. Das kleine Tauchboot SOMA hängt schon am Kran. Ida meldet sich vom Deck. „Gestern ist das Kamerabild hängen geblieben. Ich leg mal den Schalter um. Seht ihr die Lampe leuchten?“',
  next:'„Stimmt“, sagt Ida. „Aber ein Standbild könnte genauso aussehen. Passt auf, ich schalte noch mal.“',
  second:'Ihr hört das Klicken im Funk. Ida wartet am Schalter. „Was zeigt eure Kamera jetzt?“',
  success:'„Erst an, dann aus. Das Bild kommt an!“ Ida gibt dem Kranführer ein Zeichen. Langsam sinkt die gelbe Nase von SOMA ins Wasser.',
  frames:deckFrames,terms:['Daten','Boot'],
  data:deckFrames.map((f,i)=>'Deckkamera · Bild '+(i+1)+'\n'+f.description).join('\n\n'),
  hints:{
    first:['Schaut über den Rand des Glases hinaus. Was seht ihr dort?', 'Achtet auf die Strahlen um das Gehäuse.', 'Wählt den Zustand der Lampe auf Bild 1 und drückt Enter.'],
    pair:['Was ist nach dem Klicken verschwunden?', 'Nennt zuerst den Zustand vor dem Klicken, dann den danach.', 'Wählt unter jedem Bild AN oder AUS. Enter zeigt euren Entwurf.']
  },
  steps:{
    first:['Die Decklampe', 'Leuchtet die Lampe auf Bild 1?'],
    list:['Die nächste Aufgabe', 'Findet heraus, welche Aufgabe als Nächstes offen ist.'],
    open:['Die zweite Aufnahme', 'Öffnet Aufgabe 2 aus der Liste.'],
    fetch:['Deckkamera', 'Ruft das neue Bild ab.'],
    find:['Den ersten Befund holen', 'Vergleicht die beiden Aufnahmen.'],
    pair:['Beide Bilder melden', 'Wann leuchtet die Lampe, wann ist sie dunkel?'],
    ready:['Vor dem Funkspruch', 'Stimmen beide Angaben und ihre Reihenfolge?'],
    done:['Funkprobe abgeschlossen', 'Die Deckkamera überträgt neue Bilder.']
  }
}


export const short = "Auf dem Forschungsschiff übernehmt ihr das Ersatzpult. Jona steuert von hier das unbemannte Tauchboot SOMA.\n\n„Seht ihr den Punkt in dem blauen Kreis? Ida von der Nachtwache schwört, der hat sich bewegt. Dann brach die Übertragung vom Riff ab. Hier oben haben wir nur das Foto. Wenn wir den Film aus SOMAs Bordcomputer holen, soll ich sie wecken.“\n\nAuf dem Rückweg ist vor dem Bug eine Felswand eingestürzt. Das Bugbild steht still. Hinter SOMA führen zwei vergitterte Durchlässe der alten Messstation ins Meer. Zum Wenden ist es zu eng. Jona muss das Boot seitlich versetzen und rückwärts durch eines der Gitter steuern.\n\nSeit dem Schlag fehlen die Beschriftungen auf Jonas Bildschirm. Jona bleibt am Hebel. Am Ersatzpult habt ihr noch die Messwerte der letzten beiden Halte."
export const received = 'EMPFANG   … 76'
export const captions = {
  ...Object.fromEntries(deckFrames.map(f=>[f.pic,f.description])),
  riff1:'Der helle Punkt sitzt in Idas blauem Kreis. Oben rechts ist ein weiterer Punkt.',
  riff2:'Zwei Lichter im Kreis. Das zweite sitzt knapp rechts über dem ersten. Oben rechts bleibt der einzelne Punkt.',
  riff3:'Eine blaue Linie verzweigt sich über das Riff. Der einzelne Punkt oben rechts bleibt stehen.',
  fels:'Der Rückweg vor dem Bug ist verschüttet. Ein Stein liegt auf der gelben Kufe.',
  plan:'Seitenansicht - hier verdeckt ein Durchlass den anderen. Die Gitter liegen hinter SOMA, der Felssturz vor dem Bug.',
  blick:'Die Heckkamera blickt nach hinten zu den Gittern. Der Bug zeigt zum Fels.',
  karte:'Fahrspur vom August - der Weg führte durch die Messstation. Im heutigen Sonarbild ist es zum Wenden zu eng.',
  archiv:'14. August, Vorjahr · Der schiefe Pfosten im Ausschnitt.',
  sand:'Die Pfosten im dichten Sand. Die Gitter sind verdeckt.',
  film:'Rechts steht das Gitter offen. Eine helle Sandwolke streift den rechten Pfosten.',
  tafel:'Zwischen den Pfosten leuchtet eine Tafel. In der Bildkopie fehlen einzelne Punkte.',
  bojen:'An der Messstation steht auf beiden Bojen 2D, in der Nachbarhöhle auf beiden 53. Die oberen hängen auf 72 m, die unteren auf 76 m.',
  tor:'Heckkamera und Lotse blicken zum Meer, der Bug ins Becken. Der Empfänger sitzt außen. Beide Seiten zählen von links nach rechts. Die innere Lampe 1 ist von außen die achte.',
  tang:'Links hebt sich das Gitter. Rechts steckt ein Felsblock zwischen den Streben.',
  sonne:'SOMA an der Wasseroberfläche im Morgenlicht.'
}
export const intro = [
  {title:'Wachwechsel',pic:'riff1',text:"Ida von der Nachtwache rückt den Stuhl vom zweiten Pult. „Ihr seid dran. Schaut mal, bevor ich geh.“ Auf dem Schirm steht das letzte Foto vom Riff. Nebenan steuert Jona das kleine gelbe Tauchboot SOMA zurück zum Forschungsschiff.\n\n„Der da oben rechts leuchtet doch auch“, sagt Jona.\n\n„Seit wir das Schiff haben, sitzt der in derselben Ecke.“ Ida zieht mit dem blauen Stift einen Kreis um den anderen Punkt. „Und der hier war eben noch ein Stück weiter links. Dann war das Bild vom Riff weg.“\n\nJona deckt den Kreis mit der Kuppe des kleinen Fingers zu. „Bist du sicher?“\n\nIda legt den Stift neben die Tastatur. „Wenn ihr den Film habt, weckt mich. Auch wenn ich gerade erst eingeschlafen bin.“"},
  {title:'Auf dem Rückweg',pic:'fels',text:"Neben dem Foto läuft das Bild der Bugkamera weiter. Ein paar Steinchen trudeln durch den Lichtkegel. Eins bleibt auf der gelben Kufe liegen.\n\nDann kippt die ganze Felswand ins Bild.\n\nEin Schlag geht durch SOMA. Jona lässt den Fahrhebel los. Das Bugbild friert ein. Auf Jonas Schirm verschwinden die Namen neben den Zahlen. Am Ersatzpult laufen die Messwerte weiter."},
  {title:'Am Ersatzpult',pic:'plan',text:"„Sagt mir, dass ihr mehr habt als die 76.“\n\n„Zum Glück sitzt in SOMA keiner.“ Jona tippt auf Idas blauen Kreis. „Ein Foto haben wir hier oben. Den Rest hat SOMA unten aufgenommen. Ob alles drauf ist, seh ich erst, wenn wir ans Laufwerk kommen.“\n\nAuf dem Höhlenplan fährt Jonas Finger vom Heck zu den beiden Gittern der alten Messstation. „Die halten Treibgut von den Messgeräten fern. Dahinter ist offenes Meer.“\n\n„Vorn ist alles verschüttet. Zum Wenden ist es zu eng.“ Jona schiebt den Finger seitwärts vor einen der Durchlässe. „So weit rüber und dann rückwärts durch.“\n\nAuf eurem Schirm laufen vier Zahlenreihen weiter. Hinter keiner steht eine Einheit."}
]
export const comparison = 'Jona legt die Hand auf den Hebel. „Genau wie damals. Rechts zwischen den …“'
export const ending = {
  rescue:"Das linke Gitter ruckt. Ein Büschel Tang fährt an der untersten Strebe mit nach oben. Jona drückt den Hebel nach rechts. Im Heckbild rückt die offene Durchfahrt in die Mitte.\n\n„Jetzt rückwärts.“\n\nDer schiefe Pfosten gleitet am Bildrand vorbei. Rechts davon reißt der Sand auf. Dort, wo im Sommer das Wasser frei war, steckt ein kantiger Felsblock zwischen den Streben.\n\nFür einen Moment füllt der Tang den ganzen Bildschirm. Hinter dem Rahmen wird das Wasser klar. Jona lässt SOMA aufsteigen.\n\nDann wird das Wasser hell.",
  surface:'Oben an der Reling pfeift jemand. Die gelbe Nase von SOMA stößt durch die Oberfläche.',
  frames:[
    "Eine halbe Stunde später hängt SOMA im Kran. Jona schiebt das erste Bild der Nachtaufnahme genau unter Idas Kreis auf dem Schirm. Der blaue Stift rollt über den Tisch. Jona fängt ihn auf, ohne hinzusehen.\n\nDas Licht sitzt genau im Kreis.",
    "Ein Licht geht ein Stück weiter rechts an.\n\n„Da!“ Jona beugt sich vor. „Wartet. Der erste Punkt ist ja noch da.“",
    'Eine blaue Linie läuft über den Fels, verzweigt sich und zieht sich über das ganze Riff.\n\nJona greift zum Bordtelefon. Es klingelt nur einmal.\n\n„Habt ihr den Film?“\n\nJona schaut auf den Stift in der Hand. „Ja. Und deinen Stift hab ich auch.“\n\nEinen Moment ist es still. „Wozu brauchst du den?“\n\n„Ich muss den Kreis größer machen.“'
  ]
}
export const sheets = [
{
  title:"Zweiter Halt",
  opening:'Jona drückt auf „Tiefe halten“. Auf dem Pult blinken zwei leere Felder.',
  scene:"„Beim zweiten Halt kam der Fels runter. Genau auf der Höhe müssen wir bleiben. Wenn SOMA beim Seitwärtsfahren absackt, bleibt die Kufe am Gitter hängen.“\n\nJona öffnet die Liste der Messgeräte. „Hier stand doch eben noch ‚Tiefenmesser‘. Jetzt hab ich nur noch A, B, C und D.“",
  context:'Eine der vier Leitungen überträgt die Tiefe in Metern. Am Pult heißen diese Leitungen Kanal A, B, C und D.',
  goal:'Welcher Kanal gehört zum Tiefenmesser? Wie tief war SOMA beim zweiten Halt?',
  guide:'Zu jedem Kamerabild speichert der Bordschreiber die Werte aller vier Kanäle. Lest das Fahrtenbuch von oben nach unten. Nur eine Messreihe passt zu allen fünf Einträgen.',
  hints:[
    'Bei Bild 14 kennt ihr die Tiefe schon. Welche Kanäle kommen da überhaupt infrage?',
    'Wenn SOMA abtaucht, wird die Zahl auf dem Tiefenmesser größer. Was muss mit ihr beim Halt passieren?',
    'Schreibt für Bild 14 die 72 auf. Addiert für Bild 15 zwei Meter. Bei Bild 16 bleibt die Tiefe gleich. Wie geht die Reihe weiter?',
    'Welche Kanäle führen laut Schaltplan zum Messblock? Vergleicht ihre Werte bei Bild 14 und 15 mit dem Test der Werft.',
  ],
  ...station1()
},
{
  title:"Das letzte Bordbild",
  scene:'Jona beugt sich über den Monitor. „Ich seh Pfosten im Sand. Wenn ich ranzoome, seh ich dickere Pfosten.“',
  context:'Zu jedem Bild schickt SOMA zwei Kürzel mit. Das erste nennt die Kamera, das zweite die Bildspur. Im Empfänger liegen auch Pakete der Werftprobe.',
  goal:'Nehmt die Bildnummer vom zweiten Halt aus dem Bordschreiber. Welche Kamera und welche Spur meldet SOMA für dieses Bild?',
  sources:['1 Bordschreiber'],
  hints:[
    "Welche zwei Zeilen tragen dieselbe Bildnummer? Woher kommen sie?",
    'Die letzten zwei Zahlen gehören zur Spur. Jede steht für einen eigenen Buchstaben.',
    "Sucht die erste Zahl des Bordbilds in der Tafel. Schreibt den Buchstaben direkt unter die Zahl.",
    'Die Testzeile ist die Werftprobe HOCH TV. Vergleicht Test und Bord Zahl für Zahl. Geht von jedem Buchstaben der Probe um diesen Abstand vor oder zurück.',
  ],
  ...station2()
},
{
  title:"Die Aufnahme vom letzten Sommer",
  scene:"„Alles drauf.“ Jona atmet aus. „Bis der Nachtfilm hier oben ist, sitzen wir noch Tage hier.“\n\nDie kurze Fahrt vom August liegt in vier Fassungen auf dem Schiff. SOMAs Bordcomputer kann den alten Weg mit der Karte und dem heutigen Sonarbild vergleichen. Dafür braucht er alle drei Dateien unten auf dem Laufwerk.",
  context:'998 GB sind bereits belegt, einschließlich der Riffaufnahme. Karte und Sonarbild kommen noch dazu. Danach ist Platz für höchstens einen Vergleichsfilm.',
  goal:'Welche Fassung hat die größte Bildbreite und passt zusammen mit Karte und Sonarbild noch aufs Laufwerk? Wie viel Platz bleibt danach frei? Gebt die Einheit an.',
  hints:[
    "Welche Dateien braucht ihr bei jeder Fahrt, egal welchen Film ihr wählt?",
    'Vergleicht die Größen in Byte. Wie viele Byte hat ein MB, wie viele ein MiB?',
    "Schreibt für 1 TB zuerst 1000 GB. Zieht die 998 GB ab. Wie viel davon brauchen Karte und Sonar zusammen?",
    'Beginnt beim breitesten Bild. Addiert alle Dateien zur bisherigen Belegung in Byte. Wann ist die Summe erstmals höchstens so groß wie die Kapazität?',
  ],
  ...station3()
},
{
  title:"Welches Bild läuft gerade?",
  scene:'Jonas Hand schwebt über dem Hebel. „Mit einem Tastendruck tauschen die Bilder die Plätze. Wenn ich umschalte, muss ich sofort sehen, welches von unten kommt.“',
  context:'Die Beschriftung gehört zur Bildspur und wandert beim Umschalten mit. Ihr könnt zwei HTML-Zeilen und eine CSS-Regel ändern.',
  goal:'Macht die Kennung des Livebilds zur einzigen Hauptüberschrift. Ihre Schrift soll orange sein. Die Archivkennung bleibt ein Absatz mit weißer Schrift. Beide Hintergründe bleiben dunkel.',
  sources:['2 Empfänger','3 Kartenarchiv'],
  hints:[
    'Welche Kennung findet ihr beim letzten Bordbild im Empfänger? Welche beim Augustfilm im Kartenarchiv?',
    'Blendet die Farbregel aus. Welche Kennung ist immer noch groß?',
    "Gebt den beiden Zeilen verschiedene Klassen. Wählt eine Klasse mit einem Punkt davor. Was ist jetzt orange?",
    "Wenn nur eine Zeile eine Überschrift ist, wie könnt ihr genau diese Zeile über ihren Elementtyp auswählen?",
  ],
  ...station4()
},
{
  title:"Löcher im Bild",
  scene:"„An den Gittern hängen Lotsenbojen. Die messen, wo noch ein Boot durchpasst.“ Jona vergrößert die Aufnahme.\n\n„In der vierten Zeile steht, welche Boje wir vor uns haben. Wenn ich die Kopie noch mal hole, fehlen genau dieselben Punkte.“",
  goal:'Ergänzt nur die Fragezeichen. Lest danach die ganze vierte Zeile von links nach rechts. Meldet alle acht Bits, auch die Nullen am Anfang, und denselben Wert als zwei Hexziffern.',
  sources:['4 Ersatzpult'],
  hints:[
    "Liegen in einer Spalte jemals zwei Fragezeichen?",
    "Legt ein Lineal auf die mittlere Reihe. Welche Punkte liegen gleich weit darüber und darunter?",
    'Deckt eine Hälfte der Zeile ab. Die vier Stellen zählen 8, 4, 2 und 1. Bei 1010 zählen 8 und 2. Sucht den Wert 10 in der Hex-Tafel.',
    'Zieht von der Sollsumme die sichtbaren Einsen ab. Welcher Wert fehlt in dieser Spalte?',
  ],
  ...station5()
},
{
  title:"Das Echo der 76",
  scene:'Jona legt den Bleistift auf den Plan. Die Spitze zeigt zum Bug. „So rum sitzt mein Hebel. Ihr schaut hinten raus. Wenn ihr mir links sagt, weiß ich noch nicht, ob ihr das Bild meint oder meine Hand.“',
  goal:'Wählt die Meldung für SOMA. Gebt die freie Seite im Heckbild als L oder R an, dann die Richtung für Jonas Hebel und zuletzt das Echo als zwei Hexziffern.',
  sources:['1 Bordschreiber','2 Empfänger','5 Leuchttafel'],
  hints:[
    'Welche Meldungen tragen eure Kennung? Welche Tiefe steht im Bordschreiber?',
    'Neben welcher Zahl steht eine Einheit? Für welche braucht ihr ASCII?',
    'Legt einen Stift mit der Spitze zum Bug auf den Plan. Zeigt im Heckbild zum freien Durchlass. Dreht euch zum Bug. Auf welcher Seite liegt der Durchlass jetzt?',
    'Nehmt eine Hebelrichtung an. Welches Bildzeichen müsste dazu passen? Prüft, ob es dazu eine Meldung an eurer Adresse gibt.',
  ],
  ...station6()
},
]
function station1() {
  return {
    trip:[72,74,74,76,76],name:'Tiefe',format:'Kanalbuchstabe und Tiefe in Metern',example:'B 35 m',terms:['Daten','Boot','Kufe'],
    tables:[table('Bordschreiber und Fahrtenbuch',['Bild','Eintrag im Fahrtenbuch','A','B','C','D'],[
      [14,'SOMA fährt in 72 m Tiefe.',78,70,72,72],
      [15,'SOMA taucht 2 m tiefer.',77,72,74,72],
      [16,'Erster Halt. Die Tiefe bleibt gleich.',76,72,74,74],
      [17,'SOMA taucht weitere 2 m tiefer.',76,74,76,76],
      [18,'Zweiter Halt. Die Tiefe bleibt gleich.',76,74,76,76]
    ])],
    notes:['Schaltplan der Werft · A und B führen zum Akku. C und D führen zum Messblock. Dort ist der Tiefenmesser angeschlossen.',
      'Werftprobe · Der Tiefenmesser zeigte jede Änderung sofort an, schon beim ersten Abtauchen.'],
    success:{
      text:'Jona nimmt die Hand vom Regler. Die Linie bleibt waagerecht.',
      compare:'„Da unten im Empfang steht auch eine 76. Blendet mal die Tiefenanzeige bei euch aus. Die Automatik läuft weiter.“',
      signal:'„Da ist sie schon wieder. Wer schickt uns denn da was?“',
      choice:'Neben dem Empfänger blinkt die Nummer des letzten Halts. Jona zieht die Schublade auf. Auf der Innenseite klebt die Liste der alten Messfahrten. „Im August sind wir da schon mal durch. Wenn ich den Pfosten wiederfinde, weiß ich, wo die Gitter anfangen.“',
      fact:['Bordschreiber','Kanal C · 76 m · Bild 18','Tiefenhaltung an. Der Empfang läuft unabhängig weiter.']
    }
  }
}
function station2() {
  return {
    name:'Kamera',format:'Vier Buchstaben für die Kamera, zwei für die Spur',example:'MAST UV',terms:['ASCII','Boot','Spur','Daten'],
    tables:[table('Empfänger · ASCII',['Bild','Quelle','Kamera','Spur'],[
      [17,'Bord','72 69 67 75','70 66'],[18,'Test','72 79 67 72','84 86'],[18,'Bord','72 69 67 75','83 87']
    ])],
    ascii,probe:'H O C H   T V',notes:asciiHelp,
    success:{
      text:"EMPFÄNGER   Bild 18 · Bord · HECK SW",
      live:'Die Kennung bleibt stehen. Im Bild dahinter treibt der Sand weiter.',
      first:'Für einen Augenblick reißt der Sand auf. Der mittlere Pfosten steht schief.\n\n„Den kenn ich.“ Jona fährt mit dem Finger die Liste an der Schublade hinunter. „Da. Am 14. August sind wir ganz dicht daran vorbeigefahren. Ob wir die Aufnahme noch haben?“',
      second:'Der Sand reißt kurz auf. In der Mitte steht derselbe schiefe Pfosten wie auf der Augustaufnahme.',
      fact:['Empfänger','Bild 18 · Bord · HECK SW','Die Heckkamera blickt zum Meer.']
    }
  }
}
function station3() {
  return {
    name:'Kartenarchiv',directory:'RIFF / Nachtwache / Aufnahme vollständig · schreibgeschützt',format:'Film und Rest mit Einheit',example:'A 12 MB',terms:['Speicher','Auflösung','Sonar'],
    tables:[table('SOMA · Arbeitslaufwerk mit Riffaufnahme',['Kapazität','Schon belegt','Karte zusätzlich','Sonar zusätzlich'],
      [['1 TB','998 GB','650 MB','350 000 kB']]),
      table('Vergleichsfahrt · gleicher Ausschnitt und gleiche Dauer',['Film','Bildbreite','Speicher'],[
        ['A','1280 Pixel','900 MB'],['B','2560 Pixel','1,1 GB'],['C','1600 Pixel','960 000 kB'],['D','1920 Pixel','960 MiB']
      ])],
    notes:['Je mehr Bildpunkte, desto klarer die Streben.','Je Schritt × 1000 · TB → GB → MB → kB → B',
      '1 MB = 1000 kB = 1 000 000 B','1 MiB = 1024 KiB = 1 048 576 B'],
    success:{
      text:'Karte, Sonarbild und Film C geladen. 40 MB frei.',
      date:'14. August, Vorjahr',
      memory:'„Wir haben eine halbe Stunde an dem Pfosten gezogen. Dann kam die Flut.“ Jona grinst.',
      first:'„Welche Kamera liefert uns heute den Blick auf die Gitter?“\n\nIm Empfänger liegen drei Pakete. Zwei tragen die Nummer des letzten Halts.',
      second:'Auf dem Augustbild steht der mittlere Pfosten genauso schief.',
      fact:['Kartenarchiv','Film C · 40 MB frei','Die Pfosten sind zu erkennen. Zum Wenden ist es zu eng.']
    }
  }
}
function station4() {
  return {
    name:'Webwerkstatt',format:'Element und Klasse je Spur, dann Selektor und Eigenschaft',example:'',terms:['HTML','CSS'],
    comparison,again:'Die Wolke verschwindet. Ein paar Sekunden später schiebt sich dieselbe helle Spitze wieder am Pfosten vorbei.',
    realization:'Jona zieht die Hand vom Hebel. „Das war letzten Sommer. Ich wär da jetzt reingefahren.“',
    guide:'Im Entwurf steht zuerst HECK FB, dann HECK SW. Wählt jeweils Element und Klasse. Danach folgen Selektor und Eigenschaft.',
    filmCaption:captions.film,names:['HECK FB','HECK SW'],archive:'HECK FB',
    initial:'p licht p licht .licht background-color',
    notes:['Beide Bilder erscheinen in Graustufen. Bild 17 zeigt die vorige Einstellung der Bordkamera. Eine Spur kann in Aufnahmen verschiedener Fahrten vorkommen.',
      'HTML · h1 ist eine Hauptüberschrift, p ein Absatz. Beide können die Klasse licht oder still tragen.',
      'CSS · h1 und p wählen nach Elementtyp, .licht und .still nach Klasse.',
      'color färbt die Schrift, background-color die Fläche. #ffb347 ist Orange. Ohne Regel bleibt die Schrift weiß auf dunklem Grund.'],
    success:{
      text:'Jona schaltet um. Die orange Überschrift wandert mit dem Sand auf die andere Seite. Für einen Augenblick blitzt es darin auf wie in Idas Kreis. Gleich daneben leuchten weitere Punkte auf. Eine schnurgerade Reihe.\n\n„Da. Könnt ihr das größer machen?“',
      fact:['Ersatzpult','HECK SW ist die einzige orange Überschrift.','Auf dem Livebild ist die Tafel zu erkennen.']
    }
  }
}
function station5() {
  return {
    name:'Leuchttafel',format:'8 Bits und 2 Hexziffern',example:'1010 0001 A1',terms:['Binär','Hex','Lotse'],
    grid,sums,hex,
    guide:'Je Spalte fehlt ein Punkt. Im Textentwurf steht jede Stelle für eine Spalte.',
    notes:['1 = an · 0 = aus · ? = in der Bildkopie verloren. Die Lampen selbst funktionieren.',
      'Werftplan · Die Spiegelachse verläuft waagerecht durch Zeile 3. Die Sollsumme zählt die leuchtenden Punkte jeder Spalte. Die Kennung steht in Zeile 4.',...hexHelp],
    success:{
      text:"Jona setzt die Bleistiftspitze neben die Kennung. Dann wandert sie auf dem Plan ein Stück nach oben.\n\n„Moment. Die steht hier zweimal.“",
      levels:'„Vier Meter Unterschied. Oben passt vielleicht noch ein Boot durch, während unten schon Geröll liegt.“',
      fact:['Leuchttafel','Zeile 4 · 0010 1101 · 2D','Zwei Bojen tragen dieselbe Kennung.']
    }
  }
}
function station6() {
  return {
    name:'Lotsenfunk',format:'Bildzeichen, Hebel und Echo in Hex',example:'R links 0F',terms:['Boot','ASCII','Lotse','Adresse','Echo','Hex'],
    tables:[table('Meldungsspeicher - Messstation und Nachbarhöhle',['Boje','Tiefe','Torleiste innen','Seite (ASCII)'],[
      ['53','76 m','1010 0011',82],['2D','72 m','0100 1101',82],['2D','76 m','0011 0101',76],['53','72 m','0110 0011',76]
    ])],
    ready:'„Ich hab die Hand am Hebel. Gebt mir ein Zeichen.“',probe:'innen 0100 · außen 0010',ascii,hex,
    addressNote:'Die Adresse besteht aus der Kennung auf der Leuchttafel und der Tiefe der Boje. Markiert eine Zeile oder tippt boje, die Kennung und die Tiefe in Metern.',
    nearNote:'Die Nahantenne empfängt von der Boje vor der Heckkamera nur das letzte Feld. Im Speicher stehen die vollständigen Meldungen beider Höhlen.',
    direction:'Der Lotse schaut wie die Heckkamera zum Meer. L und R bedeuten links und rechts in diesem Bild. Jonas Hebel gilt für den Blick zum Bug.',
    gate:'Auf jeder Höhe hat das Tor eine eigene Leiste mit acht Lampen. In der Tabelle steht das Muster von innen. Der Empfänger außen liest dieselben Lampen von seiner Seite aus, ebenfalls von links nach rechts. Oben bleibt oben. Erst wenn SOMA das passende Echo zurückschickt, hebt sich das Gitter.',
    strip:'Dreht für das Echo einen Streifen mit den acht Lampen um. Oben bleibt oben.',
    notes:hexHelp,
    success:{
      ...ending,text:ending.rescue,
      fact:['Lotsenanlage','2D auf 76 m · L · Echo AC','Hebel nach rechts, dann rückwärts durch das Gitter.'],
      balance:[['Bordschreiber','C · Bild 18','76 m','Tiefe beim Halt'],['Nahfenster','2D · letztes Feld','76','ASCII für L']]
    }
  }
}

function lines({title,heads,rows}) {
  const values=[heads,...rows].map(row=>row.map(String))
  const widths=heads.map((_,i)=>Math.max(...values.map(row=>row[i].length)))
  return [title,...values.map(row=>row.map((v,i)=>v.padEnd(widths[i])).join('  ').trimEnd())].join('\n')
}
for(const c of sheets){
  if(c.grid)c.tables=[table('Werftplan · Leuchttafel',['Spalte',1,2,3,4,5,6,7,8],
    [...c.grid.map((s,i)=>[i===3?'4 · Kennung':'Zeile '+(i+1),...s]),['Sollsumme',...c.sums],['Gewicht',8,4,2,1,8,4,2,1]])]
  const parts=(c.tables||[]).map(lines)
  if(c.initial)parts.push(c.names.map(n=>'<p class="licht">'+n+'</p>').join('\n')+'\n.licht { background-color: #ffb347; }')
  if(c.directory)parts.unshift(c.directory)
  if(c.ready)parts.unshift(c.addressNote,'Nahfenster · '+received,c.nearNote,c.direction,c.gate)
  if(c.probe)parts.push('Werftprobe · '+c.probe)
  parts.push(c.notes.join('\n'))
  for(const [name,rows] of [['ASCII',c.ascii],['Hex',c.hex]])if(rows){
    const pairs=rows.map(row=>row.join(' '))
    parts.push(name+' · Dezimalwerte\n'+pairs.map((p,i)=>(i%6?'   ':i?'\n':'')+p).join(''))
  }
  const header=[c.title,c.context,c.goal,'Antwort · '+c.format+(c.example?' · Beispiel '+c.example:''),
    c.sources && 'Quellen · '+c.sources.join(', '),c.guide].filter(Boolean)
  c.data=[header.join('\n'),...parts].join('\n\n')
}
