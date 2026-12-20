// Tabellen sind die gemeinsame Quelle für Pult, Textkopie und Papier.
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
  ASCII:'Diese Zeichentabelle ordnet jedem Zeichen eine Zahl zu. Hier braucht ihr die Großbuchstaben A bis Z.',
  Speicher:'Acht Bits bilden ein Byte (B). Von kB über MB und GB zu TB wächst die Einheit pro Stufe um den Faktor 1000, von KiB über MiB und GiB zu TiB um 1024.',
  Auflösung:'Ein Pixel ist ein Bildpunkt. Bei gleichem Ausschnitt lassen sich mit mehr Bildpunkten feinere Einzelheiten erkennen. Sonar zeigt Hindernisse mit Schall.',
  HTML:'Die Elemente einer Webseite beschreiben ihre Struktur. Ein Start- und ein End-Tag umschließen den Text. class gibt dem Element eine Klasse.',
  CSS:'Eine Regel legt die Darstellung fest. Ein Selektor wählt Elemente aus. Die Eigenschaft bestimmt, was sich bei ihnen ändert.',
  Binär:'Ein Bit ist eine 0 oder eine 1. Die Stellenwerte verdoppeln sich von rechts nach links. Ein Pixel kann mit einem Bit hell oder dunkel sein.',
  Hex:'Das Hexadezimalsystem hat 16 Ziffern von 0 bis F. Vier Bits passen in eine Hexziffer. 0x vor einer Zahl bezeichnet die Hexschreibweise.',
  Lotse:'Ein Lotse weist den Weg. Eine Boje markiert eine Stelle im Wasser und kann Signale senden.'
}
export const exercise = {
  title:'Funkprobe', scene:'„Ich schalte hier oben die Lampe ein. Seht ihr das bei euch auch?“',
  goal:'Gebt probeweise AUS ein und drückt Enter.', data:'Decklampe AN · Motor AUS',
  format:'Zustand der Decklampe',example:'AUS',terms:['Daten'],
  hints:['Welches Gerät ist gefragt?', 'Lest rechts neben dem Gerät.', 'Sucht die Decklampe.', 'Streicht die Motorzeile.'],
  success:'Die Lampe leuchtet. Die Verbindung steht.'
}
export const briefing = 'Beim Rückweg durch eine Basalthöhle stürzt vor dem unbemannten Tauchboot SOMA eine Felswand ein. Jona sitzt auf dem Forschungsschiff am Steuer. Auf eurem Bildschirm steht dreimal die 76. An der alten Messstation gibt es einen Weg hinaus. Welche Anzeige bringt euch dorthin?'
export const short = 'Ein Felssturz hat SOMA den Rückweg versperrt. Vom Forschungsschiff aus muss Jona das unbemannte Boot rückwärts durch die alte Messstation steuern. Die Beschriftungen am Steuerstand sind ausgefallen. Vom Film an Bord haben wir hier oben ein einziges Bild. Ida hat den hellen Punkt eingekreist. Sie sagt, das Riff leuchtet. Jona tippt auf einen kaputten Pixel.'
export const received = 'EMPFANG   … 76'
export const captions = {
  riff1:'Der helle Punkt sitzt in Idas blauem Kreis. Oben rechts ist ein weiterer Punkt.',
  riff2:'Neben dem Kreis und weiter oben leuchten neue Punkte.',
  riff3:'Eine blaue Linie verzweigt sich über das Riff. Der defekte Bildpunkt oben rechts bleibt stehen.',
  fels:'Der Rückweg vor dem Bug ist verschüttet. Ein Stein liegt auf der gelben Kufe.',
  plan:'Hinter SOMA liegen die Gitter der alten Messstation. Vor dem Bug liegt der Felssturz.',
  blick:'Die Heckkamera blickt nach hinten zu den Gittern. Der Bug zeigt zum Fels.',
  karte:'Der alte Weg führt durch die Messstation. Im heutigen Sonarbild ist es zum Wenden zu eng.',
  archiv:'14. August, Vorjahr · Zwei schiefe Pfosten.',
  sand:'Zwei schiefe Pfosten im dichten Sand. Die Gitter sind verdeckt.',
  film:'Rechts steht das Gitter offen. Eine helle Wolke zieht immer wieder denselben Bogen.',
  tafel:'Zwischen den Pfosten leuchtet eine Tafel. In der Bildkopie fehlen Punkte.',
  bojen:'Zwei Bojen übereinander an jedem Ort. Die obere hängt auf 72 m, die untere auf 76 m.',
  tor:'Der Blick des Lotsen geht von innen zum Meer. Die Heckkamera zeigt zum Meer, der Bug ins Becken.',
  tang:'Das Gitter im Heckbild hebt sich mit einem Büschel Tang.'
}
export const intro = [
  {"title": "Nach der Nachtwache", "text": "Auf dem Monitor hat jemand mit blauem Filzstift einen Kreis um einen hellen Punkt gezogen. Der Kreis ist so klein, dass Jona ihn mit der Kuppe des kleinen Fingers zudecken kann.\n\n„Ida hat mich heute Nacht um drei aus der Koje geholt. Sie sagt, da unten leuchtet das Riff.“\n\nJona nimmt den Finger weg. Der Punkt sitzt immer noch genau in der Mitte.\n\n„Ich hab ihr gesagt, dass der Bildschirm oben rechts auch so einen hat.“", "pic": "riff1"},
  {"title": "Auf dem Rückweg", "text": "Neben dem Standbild läuft die Kamera am Bug von SOMA. Im Lichtkegel trudeln ein paar Steinchen nach unten. Eins bleibt auf der gelben Kufe liegen.\n\nDann kippt die ganze Felswand ins Bild.\n\nJona zieht den Fahrhebel zurück. Das Bild friert ein. Im kleinen Fenster darunter steht eine Zahl. Die nächste Zeile sieht genauso aus. Und die dritte auch.", "pic": "fels"},
  {"title": "Am Ersatzpult", "text": "„Der Eingang ist zu.“ Jona zieht den zweiten Stuhl ans Pult. „An Bord ist niemand.“ Jona tippt auf den blauen Kreis. „Das hier ist das einzige Bild, das wir oben haben. Der Rest vom Film ist noch auf SOMA.“\n\nAm Steuerstand fehlen die Beschriftungen der Messwerte. Auf dem Ersatzpult laufen die Zahlen weiter. Auf dem Papierplan fährt Jona mit dem Fingernagel an der Höhlenwand entlang. Dort, wo der Plan jahrelang geknickt war, ist die Tinte ab.\n\n„Hinter uns sind die beiden Gitter der alten Messstation. Zum Umdrehen ist es zu eng. Wir müssen rückwärts raus. Ich hab noch die Steuerung. Was kriegt ihr auf eurer Seite rein?“", "pic": "plan"},
]
export const comparison = "Das Pult stellt die beiden Bilder nebeneinander. Über dem einen steht „HECK FB“, über dem anderen „HECK SW“. Beide Bilder zeigen dieselben schiefen Pfosten. Auf einem steht das rechte Gitter offen. Dahinter schimmert das Meer. Eine milchige Wolke zieht vorbei.\n\nJona legt die Hand auf den Hebel. „Rechts zwischen den …“\n\nDie Wolke zieht noch einmal genau denselben Bogen.\n\n„Moment. Welches davon läuft gerade in der Schleife?“"
export const ending = {
  rescue:"Das Gitter links im Heckbild ruckt. Ein Büschel Tang hängt an der untersten Strebe und fährt mit nach oben.\n\n„Ein Stück nach rechts“, sagt Jona leise. „Und jetzt rückwärts.“\n\nDer Pfosten wandert an den Bildrand. Für einen Augenblick füllt der Tang den ganzen Monitor aus. Dann wird das Wasser hell.\n\nOben an der Reling pfeift jemand. Die gelbe Nase von SOMA stößt durch die Oberfläche.",
  frames:[
    "Eine halbe Stunde später hängt SOMA im Kran. Jona öffnet die Datei von letzter Nacht.\n\nDas erste Bild kennt ihr schon. Der helle Punkt sitzt genau in Idas Kreis.",
    "Im nächsten Bild leuchtet ein zweiter Punkt knapp daneben. Dann einer weiter oben, noch einer.",
    "Eine blaue Linie läuft über den Fels, verzweigt sich und zieht sich über das ganze Riff.\n\nJona greift zum Bordtelefon.\n\n„Ida? Ich bin’s. Hast du den blauen Stift noch?“\n\n„Der liegt doch neben deiner Tastatur.“\n\n„Ich muss den Kreis größer machen.“"
],
  report:'Ida möchte wissen, warum Jona nach rechts gesteuert hat. Zeigt ihr zwei Stellen am Pult, die das erklären.'
}
export const sheets = [
{
  title:"Zwei Anzeigen",
  scene:"„Als der Brocken runterkam, waren wir schon beim zweiten Halt. Ich kann die Tiefe halten lassen, wenn ihr mir sagt, an welcher Leitung der Tiefenmesser hängt.“",
  goal:"Welcher Kanal misst die Tiefe? Gebt den Buchstaben und die Tiefe beim letzten Halt ein.",
  hints:[
    "Welche Reihen sehen am Ende genau gleich aus?",
    "Beim Abtauchen wächst die Zahl. Während eines Halts bleibt sie stehen.",
    "Schreibt 72 unter Bild 14. Bei Bild 15 ist SOMA zwei Meter tiefer. Was steht dann unter Bild 16?",
    "Welche Leitungen gehen zum Messblock? Vergleicht nur den ersten Schub mit der Werftprobe.",
  ],
  ...station1()
},
{
  title:"Das letzte Standbild",
  scene:"„Ich seh zwei Pfosten. Wenn ich näher ranzoome, seh ich zwei dickere Pfosten. Kriegt ihr raus, welche Kamera mir das schickt?“",
  goal:"Sucht das Bordbild vom letzten Halt. Lest den Namen der Kamera und das Kürzel der Bildspur. Gebt beides ein.",
  hints:[
    "Welche zwei Zeilen tragen dieselbe Bildnummer? Woher kommen sie?",
    "In der ASCII-Tafel gehört zu jeder Zahl ein Zeichen. Haltet die beiden letzten Zahlen als Paar zusammen.",
    "Sucht die erste Zahl des Bordbilds in der Tafel. Schreibt den Buchstaben direkt unter die Zahl.",
    "Legt die Werftprobe unter die Testzeile. Wie weit müsst ihr jeden Buchstaben im Alphabet verschieben, damit sein Zahlenwert zur Bordzeile passt?",
  ],
  ...station2()
},
{
  title:"Die Aufnahme vom letzten Sommer",
  scene:"„Letzten Sommer sind wir die Strecke abgefahren. Im kleinen Bild laufen die Stäbe der beiden Gitter zu einem grauen Fleck zusammen.“",
  goal:"Ladet die Karte, das Sonarbild und die schärfste Filmfassung, die noch passt. Wie viel Platz bleibt danach frei? Gebt den Buchstaben des Films und den Rest mit Einheit ein.",
  hints:[
    "Welche Dateien braucht ihr bei jeder Fahrt, egal welchen Film ihr wählt?",
    "Bei MB und kB liegt zwischen zwei Stufen der Faktor 1000. Was ändert sich bei MiB?",
    "Schreibt für 1 TB zuerst 1000 GB. Zieht die 998 GB ab. Wie viel davon brauchen Karte und Sonar zusammen?",
    "Beginnt beim schärfsten Film. Addiert alle Dateien zur bisherigen Belegung in Byte. Wann bleibt die Summe erstmals unter der Kapazität?",
  ],
  ...station3()
},
{
  title:"Welches Bild läuft gerade?",
  scene:"„Könnt ihr mir die Kamera, die jetzt läuft, groß drüberschreiben? Wenn die Sonne hier reinscheint, kann ich die Farben kaum auseinanderhalten.“",
  goal:"Macht die Kennung des Livebilds zur einzigen Hauptüberschrift. Ihre Schrift soll orange sein. Setzt die Kennung der Aufnahme aus dem Archiv als Absatz in weißer Schrift. Beide Hintergründe bleiben dunkel.",
  hints:[
    "Welche Kennung findet ihr beim letzten Bordbild? Welche beim Film vom letzten Sommer?",
    "Schaltet in der Vorschau die Farbe aus. Welche Zeile bleibt als Überschrift erkennbar?",
    "Gebt den beiden Zeilen verschiedene Klassen. Wählt eine Klasse mit einem Punkt davor. Was ist jetzt orange?",
    "Wenn nur eine Zeile eine Überschrift ist, wie könnt ihr genau diese Zeile über ihren Elementtyp auswählen?",
  ],
  ...station4()
},
{
  title:"Löcher im Bild",
  scene:"„Die Fragezeichen bleiben, auch wenn ich das Bild noch mal lade. Auf der Rückseite vom Plan hat jemand die Lampen nachgezählt.“",
  goal:"Ergänzt die fehlenden Punkte. Die vierte Zeile ist die Kennung der Boje. Übertragt sie als acht Bits und zwei Hexziffern.",
  hints:[
    "Liegen in einer Spalte jemals zwei Fragezeichen?",
    "Legt ein Lineal auf die mittlere Reihe. Welche Punkte liegen gleich weit darüber und darunter?",
    "Deckt eine Hälfte der fertigen Zeile ab. Die vier Stellen zählen 8, 4, 2 und 1. Bei 1010 leuchten die 8 und die 2.",
    "Zählt die sichtbaren Einsen einer Spalte. Wie viele fehlen bis zur Zahl darunter? Den Wert der fertigen Zeile könnt ihr auch durch 16 teilen und den Rest bestimmen.",
  ],
  ...station5()
},
{
  title:"Das Echo der 76",
  scene:"„Der Sand ist jetzt überall. Ich sehe gerade noch die Spitze vom linken Pfosten. Wenn ich hier am Hebel nach links drücke, wo landet SOMA dann bei euch im Bild?“",
  goal:"Wählt die Meldung zu eurer Boje und Tiefe. Welches Zeichen steht für die Durchfahrt? In welche Richtung muss Jona den Hebel schieben? Sendet das Zeichen, die Hebelrichtung und das Echo in Hex.",
  hints:[
    "Welche Zeilen passen zur Boje? Welche davon liegt auf Höhe des Boots?",
    "Lest die Überschriften über den beiden Zahlen. Für welche Spalte braucht ihr die Zeichentabelle?",
    "Legt einen Stift mit der Spitze zum Bug auf den Plan. Stellt euch ans stumpfe Ende und schaut zum Meer. Wo liegt jetzt die linke Seite des Bildes?",
    "Nehmt eine Hebelrichtung an. Welches Zeichen müsste dazu im Bild stehen? Vergleicht alle Meldungen mit diesem Zeichen. Dreht für das Echo einen Streifen mit den acht Lampen um.",
  ],
  ...station6()
},
]
function station1() {
  return {
    trip:[72,74,74,76,76],name:'Tiefe',format:'Kanal und Tiefe',example:'B 18 m',terms:['Daten','Boot'],
    tables:[table('Bordschreiber · Bildnummern',['Kanal',14,15,16,17,18],[
      ['A',78,77,76,76,76],['B',70,72,72,74,74],['C',72,74,74,76,76],['D',72,72,74,76,76]
    ])],
    notes:['Fahrtenbuch · 72 m · 2 m tiefer · Halt · 2 m tiefer · Halt',
      'Anschlüsse · A und B am Akku. C und D am Messblock.',
      'Werftprobe · Beim ersten Schub reagiert der Tiefenmesser sofort.'],
    success:{
      text:'Jona · „Die Tiefe halte ich jetzt. Guckt mal unten. Schon wieder eine 76.“\nPult · Bild 18 liegt vor. Kamera und Kartenarchiv sind erreichbar.',
      fact:['Bordschreiber','Kanal C · 76 m · Bild 18','Tiefenhaltung an. Der Empfang läuft unabhängig weiter.']
    }
  }
}
function station2() {
  return {
    name:'Kamera',format:'Kamera und Spur',example:'MAST UV',terms:['ASCII','Boot','Daten'],
    tables:[table('Empfänger · ASCII',['Bild','Quelle','Kamera','Spur'],[
      [17,'Bord','72 69 67 75','70 66'],[18,'Test','72 79 67 72','84 86'],[18,'Bord','72 69 67 75','83 87']
    ])],
    ascii,probe:'H O C H   T V',notes:asciiHelp,
    success:{
      text:'Pult · Bild 18 · HECK SW · Schwarzweißbild\nJona · „Die Kamera sitzt hinten. Ich zeichne euch den Blickwinkel ein.“',
      fact:['Empfänger','Bild 18 · HECK SW','Die Kamera blickt nach hinten.']
    }
  }
}
function station3() {
  return {
    name:'Kartenarchiv',format:'Film und Rest mit Einheit',example:'A 12 MB',terms:['Speicher','Auflösung'],
    tables:[table('Arbeitslaufwerk · Riffvideo schreibgeschützt',['Kapazität','Belegt','Karte','Sonar'],
      [['1 TB','998 GB','650 MB','350 000 kB']]),
      table('Vergleichsfahrt · gleicher Ausschnitt und gleiche Dauer',['Film','Bildbreite','Speicher'],[
        ['A','1280 Pixel','900 MB'],['B','2560 Pixel','1,1 GB'],['C','1600 Pixel','960 000 kB'],['D','1920 Pixel','960 MiB']
      ])],
    notes:['Je mehr Bildpunkte, desto klarer die Streben.','Je Schritt × 1000 · TB → GB → MB → kB → B',
      '1 MB = 1000 kB = 1 000 000 B','1 MiB = 1024 KiB = 1 048 576 B'],
    success:{
      text:'Archiv · Vergleichsfahrt · 14. August, Vorjahr · Film C · 40 MB frei\nJona · „Den Pfosten kenn ich. Wir haben damals eine halbe Stunde versucht, den gerade zu kriegen. Und dann kam die Flut.“',
      fact:['Kartenarchiv','Film C · 40 MB frei','Die Pfosten sind zu erkennen. Zum Wenden ist es zu eng.']
    }
  }
}
function station4() {
  return {
    name:'Webwerkstatt',format:'Entwurf am Pult',example:'',terms:['HTML','CSS'],
    comparison,filmCaption:captions.film,names:['HECK FB','HECK SW'],archive:'HECK FB',
    initial:'p licht p licht .licht background-color',
    notes:['Empfänger · Bild 18 · HECK SW · Schwarzweißbild','Archiv · 14. August, Vorjahr · Film C · HECK FB · Farbbild',
      'Beide Bilder erscheinen hier in Graustufen. Bild 17 stammt von der vorigen Einstellung der Bordkamera.',
      'HTML · h1 ist eine Hauptüberschrift, p ein Absatz. Beide können die Klasse licht oder still tragen.',
      'CSS · h1 und p wählen nach Elementtyp, .licht und .still nach Klasse.',
      'color färbt die Schrift, background-color die Fläche. #ffb347 ist Orange. Ohne Regel bleibt die Schrift weiß auf dunklem Grund.'],
    success:{
      text:'Jona · „Die freie Durchfahrt war auf dem alten Film.“ Jona nimmt die Hand vom Hebel. „Da, zwischen den Pfosten. Könnt ihr die kleinen Lampen größer machen?“',
      fact:['Ersatzpult','HECK SW ist die einzige orange Überschrift.','Auf dem Livebild ist die Tafel zu erkennen.']
    }
  }
}
function station5() {
  return {
    name:'Leuchttafel',format:'8 Bits und 2 Hexziffern',example:'1010 0001 A1',terms:['Binär','Hex','Lotse'],
    grid,sums,hex,
    notes:['1 = an · 0 = aus · ? = in der Bildkopie verloren. Die Lampen selbst funktionieren.',
      'Die Spiegelachse verläuft waagerecht durch Zeile 3. Die Summe zählt die leuchtenden Punkte jeder Spalte.',...hexHelp],
    success:{
      text:'Pult · Bild ergänzt · Boje 2D\nJona · „Auf dem Plan steht zweimal 2D. Die eine hängt vier Meter über der anderen.“',
      fact:['Leuchttafel','Zeile 4 · 0010 1101 · 2D','Zwei Bojen tragen dieselbe Kennung.']
    }
  }
}
function station6() {
  return {
    name:'Lotsenfunk',format:'Bildzeichen, Hebel und Echo in Hex',example:'R links 0F',terms:['Boot','ASCII','Lotse','Hex'],
    tables:[table('Lotsenanlage · Messstation',['Boje','Tiefe','Torleiste innen','Seite (ASCII)'],[
      ['53','76 m','1010 0011',82],['2D','72 m','0100 1101',82],['2D','76 m','0011 0101',76],['53','72 m','0110 0011',76]
    ])],
    probe:'innen 0011 · außen 1100',ascii,hex,
    notes:['Der Lotse blickt aus der Höhle zum Meer. L und R bezeichnen links und rechts in seiner Blickrichtung. Der Fahrhebel richtet sich nach dem Bug.',
      'Das Nahfenster zeigt das letzte Feld der Boje vor der Kamera. Im Speicher stehen die Meldungen beider Höhlen. Jede Tiefe hat eine eigene Torleiste.',
      'Sensoren melden, wo kein Geröll liegt. Erst nach Bestätigung hebt sich dort das Schutzgitter vor den Messgeräten.',
      'Die Torleiste ist durchsichtig. Jede Seite zählt die Lampen von links nach rechts. Der Empfänger außen erwartet das Muster von seiner Seite aus gelesen. Oben bleibt oben.',...hexHelp],
    success:{
      ...ending,text:ending.rescue,
      fact:['Lotsenanlage','2D auf 76 m · L · Echo AC','Hebel nach rechts, dann rückwärts durch das Gitter.'],
      balance:[['Bordschreiber','C · Bild 18','76 m','Tiefe beim Halt'],['Nahfenster','2D · letztes Feld','76','ASCII für L'],['Heckkamera','Durchlass links','→','Hebel nach rechts']]
    }
  }
}

function lines({title,heads,rows}) {
  const values=[heads,...rows].map(row=>row.map(String))
  const widths=heads.map((_,i)=>Math.max(...values.map(row=>row[i].length)))
  return [title,...values.map(row=>row.map((v,i)=>v.padEnd(widths[i])).join('  ').trimEnd())].join('\n')
}
for(const c of sheets){
  if(c.grid)c.tables=[table('Bauplan · Leuchttafel',['Spalte',1,2,3,4,5,6,7,8],
    [...c.grid.map((s,i)=>['Zeile '+(i+1),...s]),['Summe',...c.sums],['Gewicht',8,4,2,1,8,4,2,1]])]
  const parts=(c.tables||[]).map(lines)
  if(c.initial)parts.push(c.names.map(n=>'<p class="licht">'+n+'</p>').join('\n')+'\n.licht { background-color: #ffb347; }')
  if(c.probe)parts.push('Werftprobe · '+c.probe)
  parts.push(c.notes.join('\n'))
  for(const [name,rows] of [['ASCII',c.ascii],['Hex',c.hex]])if(rows){
    const pairs=rows.map(row=>row.join(' '))
    parts.push(name+' · Dezimalwerte\n'+pairs.map((p,i)=>(i%6?'   ':i?'\n':'')+p).join(''))
  }
  c.data=parts.join('\n\n')
}
