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
const deckFrames=[
  {pic:'decklicht',lit:true,description:'Die Lampe strahlt. Helle Streifen reichen weit über das Glas hinaus.'},
  {pic:'deckdunkel',lit:false,description:'Das Glas ist dunkel. Um die Lampe sind keine Lichtstrahlen zu sehen.'}
]
export const exercise = {
  title:'Funkprobe',
  scene:'Es wird dunkel auf dem Forschungsschiff. Das kleine Tauchboot SOMA hängt schon am Kran. Ida meldet sich vom Deck. „Gestern ist das Kamerabild hängen geblieben. Ich leg mal den Schalter um. Seht ihr die Lampe leuchten?“',
  next:'„Stimmt“, sagt Ida. „Aber ein Standbild könnte genauso aussehen. Passt auf, ich schalte noch mal.“',
  second:'Ihr hört das Klicken im Funk. Ida wartet am Schalter. „Was zeigt eure Kamera jetzt?“',
  success:'„Erst an, dann aus. Das Bild kommt an!“ Ida gibt dem Kranführer ein Zeichen. Langsam sinkt die gelbe Nase von SOMA ins Wasser.',
  frames:deckFrames,terms:['Daten','Boot'],
  data:deckFrames.map((f,i)=>'Deckkamera · Bild '+(i+1)+'\n'+f.description).join('\n\n'),
  hints:[
    'Achtet auf das Glas und die Strahlen außen an der Lampe.',
    'Wenn Lichtstrahlen aus dem Gehäuse fallen, leuchtet die Lampe. Meldet dafür AN.',
    'Eine dunkle Scheibe ohne Strahlen bedeutet AUS.',
    'Lest die Bildbeschreibung unter „Nur Instrumente“ oder in der Textkopie.'
  ],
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

export const briefing = 'Auf dem Forschungsschiff übernehmt ihr das Ersatzpult. Jona steuert von hier das unbemannte Tauchboot SOMA. An Bord des Boots liegt die einzige vollständige Aufnahme der Nachtwache.'
export const short = "Auf dem Forschungsschiff zieht Jona euch einen Stuhl ans Ersatzpult. Vor dem Bug des kleinen Tauchboots SOMA hat ein Felssturz den Rückweg durch die Höhle verschüttet.\n\n„Zum Glück sitzt in SOMA keiner.“ Jona zeigt auf das einzige Foto vom Riff, das ihr hier oben habt. „Ida von der Nachtwache schwört, der Punkt im blauen Kreis hat sich bewegt. Ich soll sie wecken, sobald wir den Film haben. Der ist noch auf SOMAs Bordcomputer.“\n\nHinter dem Boot führen zwei Durchlässe der alten Messstation ins offene Meer. „Zum Wenden ist es zu eng. Ich muss SOMA seitwärts vor eins der Gitter schieben und dann rückwärts durch. Wenn sie mir dabei absackt, bleibt die Kufe am Rahmen hängen.“\n\nDie Automatik kann SOMA auf derselben Tiefe halten. Aber seit dem Schlag fehlen auf Jonas Bildschirm die Beschriftungen. Auf eurem Pult laufen vier Zahlenreihen weiter. Hinter keiner steht ein m für Meter."
export const received = 'EMPFANG   … 76'
export const captions = {
  ...Object.fromEntries(deckFrames.map(f=>[f.pic,f.description])),
  riff1:'Der helle Punkt sitzt in Idas blauem Kreis. Oben rechts ist ein weiterer Punkt.',
  riff2:'Zwei Lichter im Kreis. Das zweite sitzt knapp rechts über dem ersten. Oben rechts bleibt der einzelne Punkt.',
  riff3:'Eine blaue Linie verzweigt sich über das Riff. Der einzelne Punkt oben rechts bleibt stehen.',
  fels:'Der Rückweg vor dem Bug ist verschüttet. Ein Stein liegt auf der gelben Kufe.',
  plan:'Hinter SOMA liegen die Gitter der alten Messstation. Vor dem Bug liegt der Felssturz.',
  blick:'Die Heckkamera blickt nach hinten zu den Gittern. Der Bug zeigt zum Fels.',
  karte:'Der alte Weg führt durch die Messstation. Im heutigen Sonarbild ist es zum Wenden zu eng.',
  archiv:'14. August, Vorjahr · Der schiefe Pfosten im Ausschnitt.',
  sand:'Die Pfosten im dichten Sand. Die Gitter sind verdeckt.',
  film:'Rechts steht das Gitter offen. Eine helle Wolke vor dem rechten Pfosten.',
  tafel:'Zwischen den Pfosten leuchtet eine Tafel. In der Bildkopie fehlen Punkte.',
  bojen:'Messstation und Nachbarhöhle haben je zwei Bojen. Die obere hängt auf 72 m, die untere auf 76 m.',
  tor:'Der Blick des Lotsen geht von innen zum Meer. Die Heckkamera zeigt zum Meer, der Bug ins Becken. An der Torleiste liegt der Empfänger außen. Innen zählen die Lampen von 1 bis 8, außen von 8 bis 1.',
  tang:'Links hebt sich das Gitter. Rechts steckt ein Felsblock zwischen den Streben.',
  sonne:'SOMA an der Wasseroberfläche im Morgenlicht.'
}
export const intro = [
  {"title": "Wachwechsel", "pic": "riff1", "text": "Unter dem Forschungsschiff ist SOMA auf dem Heimweg vom Riff. Jona steuert das kleine gelbe Tauchboot von der Brücke aus. Der Platz am zweiten Pult wird gerade frei.\n\nIda von der Nachtwache steckt schon mit einem Arm in der Jacke. Mit der freien Hand malt sie einen blauen Kreis auf den Monitor. Jona kann ihn mit der Kuppe des kleinen Fingers zudecken.\n\n„Du weißt schon, dass der da oben rechts auch leuchtet?“, sagt Jona.\n\n„Seit wir das Schiff haben. Der hier ist vorhin ein Stück gewandert.“\n\nJona hebt den Finger. „Auf dem Foto?“\n\n„Gerade eben, als die Kamera noch lief. Dann war das Bild weg.“ Ida legt den Stift neben die Tastatur. „Wenn ihr den Film habt, weckt mich. Auch wenn ich gerade erst eingeschlafen bin.“"},
  {"title": "Auf dem Rückweg", "pic": "fels", "text": "Neben dem Foto läuft die Kamera am Bug von SOMA. Ein paar Steinchen trudeln durch den Lichtkegel. Eins bleibt auf der gelben Kufe liegen.\n\nDann kippt die ganze Felswand ins Bild.\n\nJona lässt den Fahrhebel los. Das Bild friert ein."},
  {"title": "Am Ersatzpult", "pic": "plan", "text": "„Sagt mir, dass ihr mehr habt als die 76.“ Auf eurem Pult laufen vier Zahlenreihen weiter.\n\n„Zum Glück sitzt in SOMA keiner.“ Jona tippt auf Idas blauen Kreis. „Ein einziges Foto hat’s bis hier hoch geschafft. Der ganze Film steckt noch da unten im Boot.“\n\nAuf dem Höhlenplan fährt Jonas Finger vom Heck zu den beiden Gittern der alten Messstation. „Vorn ist alles verschüttet. Hier hinten geht’s ins offene Meer. Zum Wenden ist es zu eng.“\n\nJona hält den Finger an eins der Gitter. „Ich muss SOMA seitwärts davor schieben und dann rückwärts durch. Sackt sie dabei ab, bleibt die Kufe am Rahmen hängen.“\n\nSeit dem Schlag fehlen auf Jonas Pult die Beschriftungen. „Für die automatische Tiefenhaltung brauch ich die richtige Leitung. Steht bei euch irgendwo ein m für Meter?“\n\nVier Zahlenreihen. Kein einziges m."}
]
export const comparison = 'Jona legt die Hand auf den Hebel. „Genau wie damals. Rechts zwischen den …“'
export const ending = {
  rescue:"Das linke Gitter ruckt. Ein Büschel Tang hängt an der untersten Strebe und fährt mit nach oben.\n\n„Ein Stück nach rechts“, sagt Jona. „Und jetzt rückwärts.“\n\nDer schiefe Pfosten gleitet am Rand des Heckbilds vorbei. Dicht neben ihm reißt der Sand auf. Dort, wo im Sommer das Wasser frei war, steckt ein kantiger Felsblock zwischen den Streben.\n\nJona sieht noch hin, als der Tang schon den ganzen Bildschirm füllt.\n\nDann wird das Wasser hell.",
  surface:'Oben an der Reling pfeift jemand. Die gelbe Nase von SOMA stößt durch die Oberfläche.',
  frames:[
    "Eine halbe Stunde später hängt SOMA im Kran. Jona zieht den Stuhl heran, auf dem ihr vorhin gesessen habt. Der blaue Stift rollt über den Tisch. Jona fängt ihn auf, ohne hinzusehen.\n\nIm ersten Bild sitzt das Licht genau in Idas Kreis.",
    "Im zweiten leuchtet es ein Stück weiter rechts.\n\n„Sie hatte recht.“ Jona beugt sich vor. „Wartet mal. Der erste ist ja auch noch da.“",
    'Eine blaue Linie läuft über den Fels, verzweigt sich und zieht sich über das ganze Riff.\n\nJona greift zum Bordtelefon. Es klingelt nur einmal.\n\n„Habt ihr den Film?“\n\nJona schaut auf den Stift in der Hand. „Ja. Und deinen Stift hab ich auch.“\n\nEinen Moment ist es still. „Wozu brauchst du den?“\n\n„Ich muss den Kreis größer machen.“'
  ]
}
export const sheets = [
{
  title:"Zweiter Halt",
  scene:"„Beim zweiten Halt kam der Brocken runter. Auf welcher Leitung hab ich die Tiefe?“",
  goal:"Welcher Kanal misst die Tiefe? Wie tief war SOMA beim zweiten Halt?",
  hints:[
    "Welche Reihen sehen am Ende genau gleich aus?",
    "Beim Abtauchen wächst die Zahl. Während eines Halts bleibt sie stehen.",
    "Schreibt 72 unter Bild 14. Bei Bild 15 ist SOMA zwei Meter tiefer. Was steht dann unter Bild 16?",
    "Welche Leitungen gehen zum Messblock? Vergleicht nur den ersten Schub mit der Werftprobe.",
  ],
  ...station1()
},
{
  title:"Das letzte Bordbild",
  scene:"„Ich seh zwei Pfosten. Wenn ich näher ranzoome, seh ich zwei dickere Pfosten.“",
  goal:"Welche Kamera und welche Spur gehören zum letzten Halt?",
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
  scene:"„Die Kamera hat also weitergefilmt.“ Jona atmet aus. „Für den ganzen Film bräuchten wir über diese Leitung Tage.“\n\nIm Archiv auf dem Schiff liegen vier Fassungen eines kurzen Films. Um den alten Weg ins heutige Bild einzublenden, braucht SOMA einen davon zusammen mit Karte und Sonarbild auf dem Laufwerk.\n\n„In der kleinen Aufnahme sieht das ganze Gitter aus wie ein grauer Fleck.“",
  goal:"Welcher Film zeigt die meisten Details und passt noch auf das Laufwerk? Wie viel bleibt frei?",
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
  scene:"„Wenn ich hier umschalte, tauschen die Bilder die Plätze.“ Jonas Hand schwebt noch über dem Hebel. „Wo seh ich, was da unten jetzt passiert?“",
  goal:"Livebild als einzige Hauptüberschrift, Schrift orange. Archiv als weißer Absatz. Beide Flächen dunkel.",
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
  scene:"„Diese Tafeln hängen an den Lotsenbojen vor den Gittern“, sagt Jona. „Die Station misst, wo noch ein Boot durchpasst. Mit der Kennung finden wir die Meldung unserer Boje.“\n\nAuf dem Pult erscheint die vergrößerte Bildkopie. „Ich hab sie zweimal angefordert. Immer dieselben Löcher.“",
  goal:"Ergänzt die Lücken. Welche Kennung steht in Zeile 4? Gebt sie binär und in Hex an.",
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
  scene:"Jona legt den Bleistift auf den Plan, die Spitze zum Bug. „Danach richtet sich mein Hebel. Ihr guckt hinten raus.“ Jona tippt den Stift von der Seite an. „Wenn ich jetzt schiebe, an welchem Pfosten kommen wir dann vorbei?“",
  goal:"Welche Meldung gehört zu SOMA? Legt Bildseite, Hebelrichtung und Echo fest.",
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
      text:"Die Linie auf dem Schreiber wird waagerecht. Jona nimmt die Hand vom Regler. Die Linie bleibt, wo sie ist.\n\n„Gut. Jetzt hält sie sich von allein.“",
      signal:"„Da ist sie schon wieder.“ Jona schiebt den Stuhl näher. „Wer schickt uns denn da was?“",
      choice:"„Als wir letzten Sommer hier durch sind, konntest du jede Schraube an den Gittern zählen. Jetzt seh ich vor lauter Sand kaum die Pfosten.“\n\nNeben dem Empfänger blinkt eine Bildnummer. Jona zieht die Schublade unter dem Pult auf. Auf der Innenseite klebt ein Zettel mit den Daten der alten Messfahrten.",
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
      text:"EMPFÄNGER   Bild 18 · Bord · HECK SW",
      first:"Für einen Augenblick reißt der Sand auf. Einer der Pfosten steht so schief, dass seine Spitze fast den Bildrand berührt. Dann ist wieder alles grau.\n\n„Den kenn ich.“ Jona fährt mit dem Finger die Liste an der Schublade hinunter. „August. Wir sind damals ganz dicht daran vorbeigefahren. Wenn wir die Aufnahme finden, weiß ich wieder, wo die Gitter anfangen.“",
      fact:['Empfänger','Bild 18 · HECK SW','Die Heckkamera blickt zum Meer.']
    }
  }
}
function station3() {
  return {
    name:'Kartenarchiv',directory:'RIFF / Nachtwache / Aufnahme vollständig · schreibgeschützt',format:'Film und Rest mit Einheit',example:'A 12 MB',terms:['Speicher','Auflösung'],
    tables:[table('SOMA · Arbeitslaufwerk mit Riffaufnahme',['Kapazität','Belegt','Karte (fest)','Sonar (fest)'],
      [['1 TB','998 GB','650 MB','350 000 kB']]),
      table('Vergleichsfahrt · gleicher Ausschnitt und gleiche Dauer',['Film','Bildbreite','Speicher'],[
        ['A','1280 Pixel','900 MB'],['B','2560 Pixel','1,1 GB'],['C','1600 Pixel','960 000 kB'],['D','1920 Pixel','960 MiB']
      ])],
    notes:['Je mehr Bildpunkte, desto klarer die Streben.','Je Schritt × 1000 · TB → GB → MB → kB → B',
      '1 MB = 1000 kB = 1 000 000 B','1 MiB = 1024 KiB = 1 048 576 B'],
    success:{
      text:"ARCHIV   14. August, Vorjahr · Film C · 40 MB frei",
      memory:"„Eine halbe Stunde haben wir versucht, den gerade zu kriegen. Dann kam die Flut.“ Jona grinst.",
      first:"„Von welcher Seite gucken wir heute eigentlich drauf?“\n\nIm Empfänger liegen drei Pakete. Zwei tragen die Nummer des letzten Halts.",
      fact:['Kartenarchiv','Film C · 40 MB frei','Die Pfosten sind zu erkennen. Zum Wenden ist es zu eng.']
    }
  }
}
function station4() {
  return {
    name:'Webwerkstatt',format:'Element und Klasse je Spur, dann Selektor und Eigenschaft',example:'',terms:['HTML','CSS'],
    comparison,again:'Die Wolke zieht noch einmal am selben Pfosten vorbei.',
    realization:'Jona zieht die Hand vom Hebel. „Das war letzten Sommer. Ich wär da jetzt reingefahren.“',
    request:'„Schreibt mir die laufende Kamera groß drüber. Ich will das beim Umschalten sofort sehen.“',
    filmCaption:captions.film,names:['HECK FB','HECK SW'],archive:'HECK FB',
    initial:'p licht p licht .licht background-color',
    notes:['Beide Bilder erscheinen hier in Graustufen. Bild 17 stammt von der vorigen Einstellung der Bordkamera.',
      'HTML · h1 ist eine Hauptüberschrift, p ein Absatz. Beide können die Klasse licht oder still tragen.',
      'CSS · h1 und p wählen nach Elementtyp, .licht und .still nach Klasse.',
      'color färbt die Schrift, background-color die Fläche. #ffb347 ist Orange. Ohne Regel bleibt die Schrift weiß auf dunklem Grund.'],
    success:{
      text:"Jona vertauscht die beiden Bilder. Die große Überschrift wandert mit. Darunter wirbelt immer noch Sand.\n\n„Gut, dass ich euch gefragt hab.“\n\nIm Sand blitzt etwas auf. Für einen Augenblick sieht es aus wie der Punkt in Idas Kreis. Dann taucht direkt daneben eine ganze Reihe Lichter auf. Sie stehen schnurgerade.\n\n„Geht mal näher ran.“",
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
      text:"Jona setzt die Bleistiftspitze neben die Kennung. Dann wandert sie auf dem Plan ein Stück nach oben.\n\n„Moment. Die steht hier zweimal.“",
      levels:"Zwischen den beiden Bojen liegen vier Meter. Oben kann der Weg frei sein und unten liegt schon Geröll vor dem Gitter.",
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
    ready:'„Ich hab die Hand am Hebel. Gebt mir ein Zeichen.“',probe:'innen 0011 · außen 1100',ascii,hex,
    notes:['Der Lotse blickt wie die Heckkamera zum Meer. L und R bedeuten links und rechts in dieser Blickrichtung. Der Fahrhebel richtet sich nach dem Bug.',
      'Im Nahfenster unter EMPFANG kommt nur das letzte Feld der Boje vor der Kamera an. Im Speicher stehen die Meldungen beider Höhlen. Jede Tiefe hat eine eigene Torleiste.',
      'Sensoren melden, wo kein Geröll liegt. Das Gitter hebt sich erst, wenn SOMA das Muster der acht Lampen am Tor als Echo zurückschickt.',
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
  if(c.grid)c.tables=[table('Werftplan · Leuchttafel',['Spalte',1,2,3,4,5,6,7,8],
    [...c.grid.map((s,i)=>[i===3?'4 · Kennung':'Zeile '+(i+1),...s]),['Summe',...c.sums],['Gewicht',8,4,2,1,8,4,2,1]])]
  const parts=(c.tables||[]).map(lines)
  if(c.initial)parts.push(c.names.map(n=>'<p class="licht">'+n+'</p>').join('\n')+'\n.licht { background-color: #ffb347; }')
  if(c.directory)parts.unshift(c.directory)
  if(c.ready)parts.unshift('Nahfenster · '+received)
  if(c.probe)parts.push('Werftprobe · '+c.probe)
  parts.push(c.notes.join('\n'))
  for(const [name,rows] of [['ASCII',c.ascii],['Hex',c.hex]])if(rows){
    const pairs=rows.map(row=>row.join(' '))
    parts.push(name+' · Dezimalwerte\n'+pairs.map((p,i)=>(i%6?'   ':i?'\n':'')+p).join(''))
  }
  c.data=parts.join('\n\n')
}
