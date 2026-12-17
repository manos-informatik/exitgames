"""Erzeugt den fiktiven Falldatensatz. Python 3.10+, Pillow, NumPy, DejaVu und ExifTool."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import numpy as np
import base64, hashlib, io, random, re, string, subprocess, wave, zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
DATA = ROOT / 'fall'
def folder(name):
    d = DATA / name
    d.mkdir(exist_ok=True, parents=True)
    return d

def write(name, text):
    name.write_bytes((text.strip() + '\n').encode())

def font(sz):
    return ImageFont.truetype("DejaVuSansMono-Bold.ttf", sz)

def archive(files):
    b = io.BytesIO()
    with zipfile.ZipFile(b, 'w') as z:
        for name, data in files.items():
            entry = zipfile.ZipInfo(name, (2026,11,12,8,33,0))
            z.writestr(entry, data, compress_type=zipfile.ZIP_DEFLATED)
    return b.getvalue()

d = folder('01_einsatz')
protocol = """
STADTWERKE FALKENBRÜCK   •   LEITSTELLE WEST
12.11.2026    Ortszeit    Frühschicht / Auszug
08:15:00 INFO SCHICHTUEBERGABE OK
08:15:10 INFO ARCHIV BEREIT
08:15:13 INFO WETTER NEBEL
08:15:21 INFO BRUECKE LICHT AN
08:15:41 INFO WARTUNG BEGINN
08:16:02 INFO SCHRANKE AUF
08:16:12 INFO VERBINDUNG OK
08:16:25 INFO ZEITABGLEICH OK
08:16:34 INFO FUNKKANAL FREI
08:16:40 INFO WARTUNG ENDE
08:16:41 INFO FOTO ABGELEGT
08:16:48 INFO SCHRANKE ZU
08:16:54 WARN LASTGRENZE
08:16:54 INFO FUNK EINGANG 01
08:16:54 INFO FUNK EINGANG 02
08:16:57 INFO RESERVE GEPRUEFT
08:17:01 INFO LEITSTELLE QUITTUNG AUSSTEHEND
08:17:03 INFO LICHT AUS
08:17:04 WARN VERBINDUNG INSTABIL
08:17:05 INFO ERSATZPLATZ BEREIT
08:17:06 INFO TEXTFENSTER AKTIV
08:17:07 INFO LUMA OFFLINE
08:17:08 INFO SICHERUNG BEGINN
08:17:12 INFO ERSATZPLATZ AKTIV
""".strip().splitlines()

# Die Leitstelle erfasst pro Sekunde einen weiteren Messpunkt im Stadtgebiet.
# Eigener Zufallsgenerator für reproduzierbare Daten unabhängig von anderen Spuren.
rng = random.Random(12112026)
events = protocol[2:]
for second in range(1, 258):
    minute, sec = divmod(second, 60)
    station = rng.choice(['HAFEN', 'MARKT', 'RATHAUS', 'BAHNHOF', 'PARK', 'ALTSTADT'])
    reading = rng.choice([
        'ZEITABGLEICH OK', 'MESSDATEN GESPEICHERT', 'SENSORTEST OK',
        'FUNKPAKET EMPFANGEN', 'NETZWERK BEREIT', 'GEHAEUSE GESCHLOSSEN',
        f'TEMPERATUR {rng.randint(48, 56) / 10:.1f} C',
        f'LUFTFEUCHTE {rng.randint(97, 100)} %',
        f'SPANNUNG {rng.randint(228, 232)} V',
        f'ANTWORTZEIT {rng.randint(8, 36)} MS',
        f'SIGNALSTAERKE -{rng.randint(54, 72)} DBM',
    ])
    events.append(f'08:{15+minute:02}:{sec:02} INFO {station} {reading}')
events.sort(key=lambda line: line[:8])
write(d/'einsatz.log', '\n'.join(protocol[:2] + events))

d = folder('02_kamera')
photo = d/'zufahrt.jpg'
photo.write_bytes((HERE/'zufahrt-vorlage.jpg').read_bytes())
subprocess.run(['exiftool','-overwrite_original','-EXIF:Model=WEST-04',
    '-EXIF:Make=Stadtwerke Falkenbrueck','-EXIF:DateTimeOriginal=2026:11:12 08:16:40',
    '-EXIF:ModifyDate=2026:11:12 08:31:22','-EXIF:Software=Archivexport 4.2',
    '-EXIF:ImageDescription=Zufahrt / Ausfahrt','-EXIF:FNumber=2.8',str(photo)],check=True)

d = folder('03_funk')
formats = """Stationshandbuch  •  Dateianfänge in Hexadezimalzahlen
WAV   52 49 46 46  .. .. .. ..  57 41 56 45
JPG   FF D8 FF
PDF   25 50 44 46
PNG   89 50 4E 47 0D 0A 1A 0A
Die Punkte stehen für beliebige Bytes. Nur an einer Kopie arbeiten.
"""
write(d/'formate.txt', formats)
# Natives Messdisplay mit Raster und Statuszeile, ohne Klartext-Metadaten.
lcd = Image.new("RGB",(720,310),'#202c2e')
g = ImageDraw.Draw(lcd)
g.rounded_rectangle((14,14,705,295),19,fill='#0e1c1a',outline='#58615b',width=3)
g.rounded_rectangle((32,32,687,277),9,fill='#a9c987')
for y in range(33,277,4):
    g.line((35,y,684,y), fill='#9fbf7f')
g.text((53,47),'RX 01   /   KANAL B                 08:16:54',font=font(22),fill='#263a2a')
g.line((53,85,663,85),fill='#375235',width=3)
g.text((360,170),'DREI',anchor='mm',font=font(114),fill='#162f1e')
g.text((54,239),'EMPFANG OK                         01 / 02',font=font(21),fill='#263a2a')
lcd.save(d/'funk.wav',format='PNG')

d = folder('04_telegramm')
abc = string.ascii_uppercase
cipher = 'NOTSTROM'.translate(str.maketrans(abc,abc[3:]+abc[:3]))
write(d/'telegramm.txt',base64.b64encode(cipher.encode()).decode())
write(d/'funkkarte.txt',f"""
FUNKDIENST WEST   /   Lehrgang    •    Karte B
01   Geht für jeden Buchstaben so viele Stellen vor, wie auf dem Display stehen.
     Hinter Z geht es mit A weiter.
02   Für den Versand mit Base64 codieren.
     Der Empfänger macht die Schritte in umgekehrter Reihenfolge rückgängig.

Alphabet    {abc}
Beispiel    Bei einem Schritt wird aus AZ beim Senden BA.
""")
# Zunächst die fünf Helligkeitsstufen der Szene und die Kontrolllampe zeichnen.
d = folder('05_westufer')
cam = Image.new('L',(960,540),4)
g=ImageDraw.Draw(cam)
rng=random.Random(81)
for x in range(0,960,57):
    y=rng.randrange(144,265)
    g.rectangle((x,y,x+56,382),5)
    g.polygon([(x,y),(x+26,y-27),(x+56,y)],5)
g.rectangle((109,133,847,374),5)
g.rectangle((96,121,860,136),6)
g.rectangle((176,96,241,120),5)
g.line((200,95,200,66),6,2)
g.line((188,75,212,75),6,2)
for y in (209,264,319,375):
    g.rectangle((107,y,850,y+3),6)
for x in range(147,720,82):
    for y in (223,278,333):
        g.rectangle((x,y,x+45,y+25),4)
for x in [147,229,311,393,475,557]:
    g.rectangle((x,150,x+50,194),8)
g.rectangle((741,165,770,194),8)
g.line((690,137,690,370),6,width=5)
for _ in range(420):
    x,y=rng.randrange(950),rng.randrange(385,469)
    g.line((x,y,x+rng.randrange(3,39),y),rng.choice((5,5,6)))
g.text((32,20),'WEST / 02      12.11.26   08:17:03',font=font(22),fill=7)
g.line((28,470,932,470),7,width=2)
g.text((30,482),'VORRANG   /   KLINIK',font=font(36),fill=8)
g.ellipse((908,20,926,38),fill=255)
# Selbst bei 10 Bit Anzeige runden alle fünf Stufen auf Schwarz.
# Erst die Tonwertspreizung der 16-Bit-Originaldaten trennt sie wieder.
levels = np.asarray(cam, dtype=np.uint16)
samples = np.where(levels == 255, 65535, (levels - 4) * 7).astype(np.uint16)
Image.fromarray(samples).save(d/'monitor.png')
# Die Meldungen bleiben in Speicherreihenfolge, nicht in zeitlicher Reihenfolge.
d=folder('06_speicher')
write(d/'handbuch.txt', """
STADTWERKE FALKENBRÜCK   /   IT   /   Hexdump

Adresse    Bytes                     ASCII
00000020   46 55 4E 4B 00 07 2E      FUNK...

Ein Byte, zwei Hexziffern. Rechts stehen die zugehörigen Zeichen.
Für Bytes ohne druckbares Zeichen zeigt die Ansicht einen Punkt.
Auch das Zeichen 2E erscheint als Punkt.
""")

def record(time, ident, field, value, *extra):
    return [time.rjust(12), f'| ID: {ident} |', field.rjust(8), value, *extra]

blocks=[
    ['SYSTEMLOG', 'WEST'],
    record('08:17:07','B4','STATUS:','BEREIT'),
    record('08:17:03','K8','PLAN:','NOTSTROM  |','ZIEL: KLINIK','| LICHT: AUS'),
    record('08:15:58','L2','STATUS:','BEENDET'),
    record('08:16:54','K8','INPUT:','LASTGRENZE'),
    record('08:17:03','B4','PLAN:','NOTSTROM  |','ZIEL: DEPOT'),
    record('08:17:07','K8','STATUS:','RUHEMODUS'),
    record('08:17:02','K8','STATUS:','AKTIV'),
    record('08:15:30','L2','PLAN:','PRUEFUNG  |','ZIEL: KLINIK'),
    record('08:17:08','B4','STATUS:','AKTIV')]
raw=bytearray(rng.choice([0,1,2,3,7,128,129,196,255]) for _ in range(4096))
for j,columns in enumerate(blocks):
    # Nur Spalten 02 bis 0E jeder 16-Byte-Zeile nutzen. Auch beim Kopieren
    # ohne die Randspalten bleiben Uhrzeit, ID und Text vollständig.
    assert all(len(col)<=13 for col in columns)
    line=''.join(col.ljust(16) for col in columns).rstrip().encode('ascii')
    start=34+384*j
    raw[start-1:start+len(line)+1]=b'\0'+line+b'\0'
(d/'speicher.bin').write_bytes(raw)
d=folder('07_empfang')
for name,test,delay in [('nord',0,14),('sued',1,14),('reserve',1,30)]:
    write(d/(name+'.cfg'),f"""
[STADTWERKE]
STATION=WEST
VERSION=4.2
KANAL=B
[BETRIEB]
TEST={test}
UEBUNG=WESTUFER
START_NACH_SEKUNDEN={delay}
TEXTKANAL=1
PROTOKOLL=1
""")
digest=hashlib.sha256((d/'sued.cfg').read_bytes()).hexdigest()
write(d/'leitstelle.txt',f"""
STADTWERKE FALKENBRÜCK  /  LEITSTELLE WEST  /  12.11.2026

EMPFANGSBELEG   Wartung abgeschlossen
08:16:40        Profil empfangen und aktiviert
Anlage          Mit dem Stadtnetz verbunden
SHA-256 der empfangenen Datei
{digest}

NETZBETREIBER   Unabhängige Messung am Westufer
08:16:53        61 %
08:16:54        61 %
08:16:55        60 %
Lastgrenze      95 %
""")
write(d/'handbuch.txt',"""
STADTWERKE FALKENBRÜCK  /  TECHNIK  /  Betriebsprofile

KONFIGURATIONSDATEIEN (.cfg)
„cfg“ steht für „configuration“. Ein Profil ist hier eine Textdatei
mit Einstellungen. Beim Laden übernimmt das Programm die Werte.
Im Terminal könnt ihr die Datei mit cat DATEINAME lesen.

Beispiel für einen Bildschirm
TON=1                   Ton eingeschaltet
HELLIGKEIT=80           Helligkeit bei 80 Prozent
START_NACH_SEKUNDEN=5   Start nach fünf Sekunden

Links vom Gleichheitszeichen steht die Einstellung, rechts ihr Wert.
Bei Schaltern bedeutet 1 „ein“ und 0 „aus“.

PRÜFSUMME
SHA-256 berechnet aus dem Dateiinhalt einen digitalen Fingerabdruck.
Schon ein zusätzlicher Zeilenumbruch verändert diese Prüfsumme.
Umbenennen ändert sie nicht. Vergleicht die Prüfsumme der unveränderten
Datei mit allen 64 Zeichen auf dem Empfangsbeleg.

MESSWERTE
TEST=0   LUMA liest die aktuellen Messwerte des Netzbetreibers.
         Die Einstellungen für Übungen bleiben ohne Wirkung.
TEST=1   LUMA spielt eine Aufzeichnung mit Messwerten, Funk und Text ab.
         START_NACH_SEKUNDEN ist die Wartezeit ab Empfang.

Übungen nur am getrennten Schulungsplatz starten. Die Steuerung
reagiert auf aufgezeichnete Messwerte wie auf echte.

TEXTKANAL DER ÜBUNG
Über diesen Kanal schickt die Übungsleitung kurze Nachrichten.
Bei TEXTKANAL=1 zeigt das Meldungsfenster beim Abspielen der
Aufzeichnung die gespeicherte Nachricht zur vorgesehenen Zeit an.

WESTUFER   Zeit seit Beginn der Aufzeichnung (Minuten:Sekunden)
+00:00     Lastgrenze erreicht
+00:09     Straßenlicht aus / Klinik versorgen
+00:12     Textkanal öffnen
+00:13     Ruhemodus
""")
d=folder('08_rueckkanal')
ticket='FB-1211-0640'
write(d/'vorgang.txt',f'{ticket}  |  Anmeldung des Funkplatzes  |  Frühschicht')
glyphs=['10001 11111','11011 00001','10101 00010','10001 00100','10001 01000','10001 01000','10001 01000']
rate=44100
n=rate//4
t=np.arange(n)/rate
fade=np.minimum(1,np.minimum(t,t[::-1])/0.009)
signal=np.zeros(n*13)
for i,row in enumerate(glyphs):
    for j,key in enumerate(row):
        if key=='1':
            for offset in range(-160,161,40):
                signal[(j+1)*n:(j+2)*n]+=fade*np.sin(
                    2*np.pi*(3000-400*i+offset)*t+rng.random()*6.28)*0.008
with wave.open(str(d/'rueckkanal.wav'),'wb') as f:
    f.setparams((1,2,rate,0,'NONE','not compressed'))
    f.writeframes((signal*32767).astype('<i2').tobytes())
d=folder('09_belege')
write(d/'vorgang.txt',f'{ticket}  |  Übernahme 08:16:40  |  Frühschicht')
write(d/'formate.txt', formats+"""
PNG   letzte acht Bytes    49 45 4E 44 AE 42 60 82
ZIP   erster Dateieintrag  50 4B 03 04
""")
symbol=Image.new('RGB',(128,128),'#203449')
g=ImageDraw.Draw(symbol)
g.rounded_rectangle((6,6,121,121),16,outline='#b9ccce',width=3)
g.line((28,100,84,44),fill='#ffbc63',width=19)
g.ellipse((16,84,44,112),fill='#ffbc63')
g.ellipse((24,92,36,104),fill='#203449')
g.ellipse((59,16,111,68),fill='#ffbc63')
g.polygon([(104,1),(82,26),(85,43),(102,46),(126,23)],'#203449')
buf=io.BytesIO()
symbol.save(buf,format='PNG')
receipts = {'beleg_51.txt': 'FB-1211-0515   12.11.2026   08:05:15\nPrüfung / Ersatzplatz\nFehler   KEINER\nBand 11\n',
 'beleg_52.txt': f'''{ticket}   12.11.2026   08:16:40
Wartung West / Übernahme bestätigt
08:23:11  Nachtrag der Frühschicht
Fehler    PROFIL VERWECHSELT
Nach dem Austausch lagen beide Dateien im selben Ordner.
Ich habe SUED ausgewählt. Die Reserve lag separat.
Übung     WESTUFER / Band 17
'''}
(d/'beleg.png').write_bytes(buf.getvalue()+archive({k:v.encode() for k,v in receipts.items()}))
d=folder('10_huelle')
# Das Hüllenraster hat 24 nummerierte Zeilen. Farbkanäle enthalten
# unterschiedliche Daten. Eine Farbtabelle ermöglicht die Auswertung ohne Pipette.
cover=Image.new('RGB',(16,24))
for y in range(24):
    for x in range(16):
        color=(38+4*y,62+4*y,100+4*y) if y<16 else (34,74+4*(y%3),110)
        if (x-11)**2+(y-6)**2<8: color=(252,194,88)
        if y in (12,13) or y in (14,15) and x%7<2: color=(16,34,52)
        cover.putpixel((x,y),tuple(v+rng.randrange(2) for v in color))
# Auch die anderen Aufnahmen tragen Kürzel. Nur eine ergibt RH.
for row in range(24):
    for channel in range(3):
        initials = 'RH' if (row,channel)==(16,0) else rng.choice(['JT','LW','MA','FS','PD','EK'])
        for i,bit in enumerate(''.join(f'{ord(v):08b}' for v in initials)):
            rgb=list(cover.getpixel((i,row)))
            rgb[channel]=(rgb[channel] & 254) | int(bit)
            cover.putpixel((i,row),tuple(rgb))
cover.save(d/'brueckenbild.png')
write(d/'archivkarte.txt',"""
ARCHIVKARTE   /   Schulungswagen West   /   Brückenbild

Für alle drei Funkplätze gibt es ein gemeinsames Bild.
Jeder Bildpunkt hat einen roten, grünen und blauen Farbwert.

Funkplatz und Farbe
M2   Blau
M7   Rot
M9   Grün

Die Bänder stehen in jeder Schachtel in derselben Reihenfolge.
Band 1 gehört zur obersten Bildzeile, Band 24 zur untersten.
P1 liegt ganz links, P16 ganz rechts. Lest von links nach rechts.
""")
write(d/'farbwerte.csv','Bildzeile;Farbe;'+';'.join(f'P{i}' for i in range(1,17))+'\n'+
    '\n'.join(f'{y+1};{name};'+';'.join(str(cover.getpixel((x,y))[c]) for x in range(16))
    for y in range(24) for c,name in enumerate(('Rot','Grün','Blau'))))
write(d/'kursheft.txt',"""
KURSHEFT   /   Nele Vogt   /   Versteckte Unterschriften

Meine Randnotiz
Wenn ich nur das letzte Bit ändere, sieht die Farbe fast gleich aus.
Genau dort verstecken wir die Unterschrift. Ein Bit pro Bildpunkt!

Farbwert              Binär       Letztes Bit
  42   gerade         00101010         0
  43   ungerade       00101011         1
  51   ungerade       00110011         1
  50   gerade         00110010         0

ASCII   /   Acht Bits pro Großbuchstabe
"""+'\n'.join(f'{ord(c):08b}   {c}' for c in abc))
print('SHA-256:',digest)

# Kurze Arbeitsaufträge und freiwillige Hilfen direkt aus dem Drehbuch übernehmen.
from html import escape
import textwrap
concept = (ROOT/'KONZEPT.md').read_text(encoding='utf-8')
tasks = re.split(r'^### \d+ · ',concept,flags=re.M)[1:]
formats=['Uhrzeit mit Sekunden. Wenn ihr mögt, haltet auch fest, wie lange danach das Licht ausging.',
         'Kamerakennung und Aufnahmezeit mit Sekunden.',
         'Dateityp und Wort. Fürs Logbuch eignen sich die ersten acht Bytes.',
         'Klartext. Ihr könnt euch auch das Zwischenergebnis notieren.',
         'Gebäude und Anzahl der großen hellen Fenster.',
         'ID und letzter Status für diese ID.',
         'Dateiname und berechnete Uhrzeit. Fürs Logbuch eignen sich die Rechnung und der Vergleich der Prüfsummen. Wenn ihr mögt, schreibt für Ben drei bis vier Sätze mit zwei Belegen und einer offenen Frage.',
         'Funkkennung. Die braucht ihr später im Archiv noch einmal.',
         'Fehler und Bandnummer. Woran erkennt ihr den richtigen Beleg?',
         'Zwei Buchstaben. Ihr könnt die beiden Bitfolgen ins Logbuch übernehmen.']
html = """<!doctype html><html lang="de"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Falkenbrück | Handbuch der Spurensicherung</title>
<style>
body{background:#101b22;color:#e1eee9;max-width:45em;margin:4vw auto;padding:0 6%;font:17px/1.55 system-ui}
a,small{color:#7ee5c9}summary{cursor:pointer;padding:.7em 0;font-weight:600}
details{border-top:1px solid #40565e}details details{margin-left:1em;color:#bed3d9}
h1{line-height:1.15}p{margin-top:0}footer{margin-top:2em}
</style><small>STADTARCHIV &nbsp; / &nbsp; FALKENBRÜCK</small>
<h1>Handbuch der Spurensicherung</h1>
<p>Öffnet im jeweiligen Ordner zuerst <b>auftrag.txt</b>. Logbuch und Radiobericht sind freiwillig. Arbeitet mit Kopien. Die beiden Hinweise könnt ihr unabhängig voneinander öffnen.</p>
<p><a href="https://hexed.it/">HexEd.it</a> für Bytes · <a href="https://gchq.github.io/CyberChef/">CyberChef</a> für Datenanalyse · <a href="https://jimpl.com/">Jimpl</a> für Fotodaten (nur das fiktive Foto hochladen). Am PC stehen außerdem Editor, GIMP und Audacity zur Verfügung.</p>"""
files={}
dirs=sorted(DATA.glob('[0-9][0-9]_*'))
assert len(dirs)==len(tasks)==10
for i,(section,d,answer) in enumerate(zip(tasks,dirs,formats),1):
    title=section.split(' · ')[0]
    message='\n\n'.join(textwrap.fill(x[2:],76) for x in section.split('**Material.**')[0].splitlines() if x.startswith('> '))
    assert message
    write(d/'auftrag.txt', f'LEITSTELLE WEST    /    NELE VOGT    /    {i:02}    {title}\n\n'+message+
          '\n\nAntwortformat und freiwillige Notizen\n'+textwrap.fill(answer,76))
    html+=f'<details><summary>{i:02} &nbsp; {escape(title)}</summary>'
    for label in ('Denkanstoß','Methodenhinweis'):
        hint=section.split('**'+label+'** – ')[1].splitlines()[0].replace(chr(96),'')
        html+=f'<details><summary>{label}</summary><p>{escape(hint)}</p></details>'
    html+='</details>'
write(DATA/'Hilfen.html',html+'<footer>Nur im Auftrag eurer Lehrkraft zur nächsten Spur wechseln.</footer></html>')
write(DATA/'Logbuch.txt','Freiwilliges Logbuch   /   Teamkürzel ___________________\n\n'+'\n'.join(
    f'{i:02}  Datei und Methode | Beobachtung | Schlussfolgerung\n\n' for i in range(1,11))+
    'Für Ben / Freiwillige Meldung mit zwei Belegen und einer offenen Frage\n\n\nWas verrät eine Prüfsumme allein nicht?')
write(DATA/'probe.txt','Verbindung steht')
# Nur freigegebene Materialien verpacken, keine zusätzlichen lokalen Dateien.
names=['einsatz.log','zufahrt.jpg','funk.wav formate.txt','telegramm.txt funkkarte.txt','monitor.png',
    'speicher.bin handbuch.txt','leitstelle.txt handbuch.txt nord.cfg sued.cfg reserve.cfg','vorgang.txt rueckkanal.wav',
    'vorgang.txt formate.txt beleg.png','brueckenbild.png archivkarte.txt kursheft.txt farbwerte.csv']
for d,n in zip(dirs,names):
    for file in ['auftrag.txt',*n.split()]:
        files[f'{d.name}/{file}']=(d/file).read_bytes()
for file in ('Hilfen.html','Logbuch.txt','probe.txt'):
    files[file]=(DATA/file).read_bytes()
(ROOT/'LUMA-Fallakte.zip').write_bytes(archive(files))
