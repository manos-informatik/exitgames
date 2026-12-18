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
08:15:18 WARN PARK BATTERIE SCHWACH
08:15:54 WARN HAFEN FUNKPAKET UNVOLLSTAENDIG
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
08:16:54 WARN NETZ LASTGRENZE
08:16:54 INFO FUNK EINGANG 01/02
08:16:54 INFO FUNK EINGANG 02/02
08:16:57 INFO RESERVE GEPRUEFT
08:17:01 INFO LEITSTELLE QUITTUNG AUSSTEHEND
08:17:03 INFO LICHT AUS
08:17:04 WARN VERBINDUNG INSTABIL
08:17:05 INFO ERSATZPLATZ BEREIT
08:15:05 INFO TEXTKANAL UHRANZEIGE NUR HH:MM
08:17:07 INFO LUMA OFFLINE
08:17:08 INFO SICHERUNG BEGINN
08:17:12 INFO ERSATZPLATZ AKTIV
""".strip().splitlines()

write(d/'systeminfo.txt', """
STADTWERKE FALKENBRÜCK   /   Anlagenübersicht    WEST

LUMA    seit Oktober 2025
Das KI-Modell schätzt aus den Messwerten, wie stark das Netz
in den nächsten Sekunden ausgelastet sein wird. Erreicht der
Messwert oder die Prognose den Grenzwert, meldet der Netzwächter
LASTGRENZE. Er protokolliert die Quelle getrennt.

Die Schutzsteuerung hat feste Regeln. Erst prüft sie die Reserve,
dann schaltet sie bei Bedarf nachrangige Verbraucher ab.
Kritische Einrichtungen behalten Vorrang. Der Ersatzplatz kann
die Steuerung von Hand übernehmen.

Das Meldungsfenster teilen sich mehrere Dienste. Es zeigt immer
die jüngste Zeile und bei Textnachrichten nur Stunde und Minute.
Die Systemmeldungen und alle Kameras nutzen die Stationsuhr.
""")
# Regelmäßige Telemetrie der einzelnen Stationen mit verschiedenen Intervallen.
rng = random.Random(12112026)
events = protocol[2:]
for station, period, temp in zip(['HAFEN','MARKT','RATHAUS','BAHNHOF','PARK','ALTSTADT'],
                                  [4,5,6,7,8,9], [49,52,54,51,48,53]):
    for index,second in enumerate(range(rng.randrange(period),258,period)):
        minute, sec = divmod(second, 60)
        stamp=f'08:{15+minute:02}:{sec:02}'
        events.append(f'{stamp} INFO {station} SPANNUNG {rng.randint(229,231)} V')
        if index%3==0:
            events.append(f'{stamp} INFO {station} TEMPERATUR {(temp+rng.randint(-1,1))/10:.1f} C')
        if index%5==0:
            events.append(f'{stamp} INFO {station} MESSBLOCK {index//5:03} BESTAETIGT')
events.sort(key=lambda line: line[:8])
write(d/'einsatz.log', '\n'.join(protocol[:2] + events))

d = folder('02_kamera')
for name,source,model,capture,export in [
    ('zufahrt_147.jpg','hof','WEST-03','08:15:49','08:31:18'),
    ('zufahrt_148.jpg','zufahrt','WEST-04','08:16:40','08:31:22')]:
    photo = d/name
    photo.write_bytes((HERE/f'{source}-vorlage.jpg').read_bytes())
    subprocess.run(['exiftool','-overwrite_original','-EXIF:Model='+model,
        '-EXIF:Make=Stadtwerke Falkenbrueck','-EXIF:DateTimeOriginal=2026:11:12 '+capture,
        '-EXIF:ModifyDate=2026:11:12 '+export,'-EXIF:Software=Archivexport 4.2',
        '-EXIF:ImageDescription=Zufahrt / Ausfahrt','-EXIF:FNumber=2.8',str(photo)],check=True)
write(d/'standorte.txt', """
Kameraring West / Paare mit gemeinsamer Blickrichtung

WEST-01   Hafenbecken           WEST-03   Tor am Hafen
WEST-02   Blick über den Fluss  WEST-04   Tor am Brückenkopf

Für das Kontrollbild die zweite Kamera desselben Standortes wählen.
Die Schranke speichert die Stationskennung als Kameramodell.
""")

d = folder('03_funk')
formats = """Stationshandbuch  •  Dateianfänge in Hexadezimalzahlen
WAV   52 49 46 46  .. .. .. ..  57 41 56 45
JPG   FF D8 FF
PDF   25 50 44 46
PNG   89 50 4E 47 0D 0A 1A 0A
Die Punkte stehen für beliebige Bytes. Nur an einer Kopie arbeiten.
Kontrollwert des Bildkopfs: zwei Bytes an den Adressen 1D und 1E
(hexadezimal, erstes Byte bei 00). In einer Ansicht mit 16 Bytes je
Zeile liegen sie in Zeile 10, Spalte D und E. Beispiel: A3 und 08 → A308.
"""
write(d/'formate.txt', formats)
# Natives Messdisplay mit Raster und Statuszeile, ohne Klartext-Metadaten.
lcd = Image.new("RGB",(720,310),'#202c2e')
g = ImageDraw.Draw(lcd)
g.rounded_rectangle((14,14,705,295),19,fill='#0e1c1a',outline='#58615b',width=3)
g.rounded_rectangle((32,32,687,277),9,fill='#a9c987')
for y in range(33,277,4):
    g.line((35,y,684,y), fill='#9fbf7f')
g.text((53,47),'RX 41   /   KANAL B                 08:16:54',font=font(22),fill='#263a2a')
g.line((53,85,663,85),fill='#375235',width=3)
g.text((360,170),'DREI',anchor='mm',font=font(114),fill='#162f1e')
g.text((54,239),'EMPFANG OK                         01 / 02',font=font(21),fill='#263a2a')
lcd.save(d/'funk.wav',format='PNG')

d = folder('04_telegramm')
abc = string.ascii_uppercase
# Die Teile einer Übertragung teilen sich die RX-Nummer und den Kanal.
radio = ['TOR FREI','WEG OFFEN','PROBE HAFEN','PLAN MARKT','BUS BEREIT','TOR OST',
         'TEST NORD','LICHT HAFEN','DEPOT WEST','NOTSTROM DACHS','NOTSTROM FALKE','NOTSTROM FUCHS',
         'SIGNAL TEST','TOR NORD','BUS WEST','TEST ENDE','FUNK FREI','WAGEN OST',
         'PROBE DEPOT','DIENST ENDE']
log=['STADTWERKE   FUNKDIENST   /   12.11.2026   /   Archiv der Textteile',
     'Ortszeit    Kanal   RX   Teil    Typ       Übertragung']
for i,plain in enumerate(radio):
    # Mehrere Kanäle können in derselben Sekunde melden.
    minute,sec=divmod(1014 if i in (9,10,11) else 1014+(i-10)*11,60)
    data=base64.b64encode(plain.translate(str.maketrans(abc,abc[3:]+abc[:3])).encode()).decode()
    log.append(f'08:{minute:02}:{sec:02}      {"ABC"[i%3]}    {31+i:02}   02/02   TEXT      {data}')
write(d/'telegramm.txt','\n'.join(log))
write(d/'funkkarte.txt',f"""
FUNKDIENST WEST   /   Lehrgang    •    Karte B
01   Geht für jeden Buchstaben so viele Stellen vor, wie auf dem Display stehen.
     Hinter Z geht es mit A weiter. Leerzeichen bleiben stehen.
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
g.text((32,20),'WEST-02    12.11.26   08:17:03     FELD R42',font=font(22),fill=7)
g.line((28,470,932,470),7,width=2)
g.text((30,482),'VORRANG   /   KLINIK',font=font(36),fill=8)
g.ellipse((908,20,926,38),fill=255)
# Selbst bei 10 Bit Anzeige runden alle fünf Stufen auf Schwarz.
# Erst die Tonwertspreizung der 16-Bit-Originaldaten trennt sie wieder.
levels = np.asarray(cam, dtype=np.uint16)
samples = np.where(levels == 255, 65535, (levels - 4) * 7).astype(np.uint16)
# Leichtes Messrauschen ausschließlich im Hintergrund. Alle Werte bleiben unter 32.
noise=np.random.default_rng(42).integers(0,4,samples.shape,dtype=np.uint16)
background=samples==0
samples[background]=noise[background]
Image.fromarray(samples).save(d/'monitor.png')
# Zweiter Standort mit abweichender Anzeige, ebenfalls ein schematisches Messbild.
port=Image.new('L',cam.size,0)
draw=ImageDraw.Draw(port)
draw.rectangle((160,190,790,395),7)
for x in range(200,720,110):
    draw.rectangle((x,230,x+60,290),28)
draw.text((32,20),'WEST-01    12.11.26   08:17:03     FELD D19',font=font(22),fill=21)
draw.text((30,482),'VORRANG   /   DEPOT',font=font(36),fill=28)
dock=np.array(port,dtype=np.uint16)
dock[dock==0]=noise[dock==0]
dock[samples==65535]=65535
Image.fromarray(dock).save(d/'display.png')
write(d/'kameraring.txt','WEST-01   display.png\nWEST-02   monitor.png\nSchemaansicht / 16 Bit / Nachtbetrieb')

# Die Meldungen bleiben in Speicherreihenfolge, nicht in zeitlicher Reihenfolge.
d=folder('06_speicher')
write(d/'handbuch.txt', """
STADTWERKE FALKENBRÜCK   /   IT   /   Hexdump

Adresse    Bytes                     ASCII
00000020   46 55 4E 4B 00 07 2E      FUNK...

Ein Byte, zwei Hexziffern. Rechts stehen die zugehörigen Zeichen.
Für Bytes ohne druckbares Zeichen zeigt die Ansicht einen Punkt.
Auch das Zeichen 2E erscheint als Punkt.

Auszug des Ersatzplatzes. Er sammelt Meldungen der Steuerung und
unabhängiger Nebenanlagen. Nach einer Trennung können Nebenanlagen
weiter melden. Die Speicherplätze sind nicht zeitlich sortiert.
Pro ID gibt es einen Plan und ein Ziel. Für den letzten Zustand
zählt die jüngste Statusmeldung dieser ID.
""")

# Meldungen aus zwölf parallelen Vorgängen, einzeln verstreut im Abzug.
records=['SYSTEMLOG WEST / SPIEGEL ERSATZPLATZ']
for i,(ident,plan,target) in enumerate([
        ('B4','NOTSTROM','DEPOT'),('L2','PRUEFUNG','KLINIK'),('F3','NOTSTROM','PUMPE'),
        ('N9','TEST','KLINIK'),('P5','PRUEFUNG','DEPOT'),('K8','NOTSTROM','KLINIK'),
        ('T7','NOTSTROM','BAHNHOF'),('Z1','TEST','HAFEN'),('X3','WARTUNG','KLINIK'),
        ('V6','PRUEFUNG','HAFEN'),('S2','NOTSTROM','MARKT'),('A7','TEST','PUMPE')]):
    last=['AKTIV','BEENDET','RUHEMODUS','BEREIT'][i%4]
    if ident=='K8': last='RUHEMODUS'
    # Das Archiv enthält auch ältere Schaltzyklen und unabhängige Nebenanlagen.
    delta=0 if ident in ('K8','B4','F3','N9') else -17*i
    for sec,field,value in [
        (54,'INPUT','LASTGRENZE' if plan=='NOTSTROM' and not delta else 'START'),
        (55,'PLAN',plan),(58,'ZIEL',target),(60,'STATUS','BEREIT'),
        (62,'STATUS','AKTIV'),(63,'AKTION','LICHT AUS' if plan=='NOTSTROM' and not delta else 'PRUEFEN'),
        (68 if ident=='B4' else 67,'STATUS',last)]:
        sec+=delta
        parts=[f'08:{16+sec//60:02}:{sec%60:02}',f'| ID: {ident} |',field+':',value]
        records.append(''.join(col.ljust(16) for col in parts).rstrip())
records.extend(['TREIBER SERIELL / WEST','STATIONSKOPIE 04','PROTOKOLL V4.2',
                '08:16:54 | NETZWAECHTER | QUELLE: MESSWERT'])
rng=random.Random(408)
rng.shuffle(records)
# Binäre Sensordaten mit kurzen Blöcken und eindeutigen Null-Trennzeichen.
raw=bytearray(rng.choices([0,1,2,3,7,128,129,196,255],k=128*1024))
for start,record in zip(rng.sample(range(0,len(raw),128),len(records)),records):
    data=b'\0\0'+record.encode('ascii')+b'\0'
    assert len(data)<=128
    raw[start:start+len(data)]=data
(d/'speicher.bin').write_bytes(raw)
d=folder('07_empfang')
profiles=[('nord',0,14),('sued',1,14),('reserve',1,30),('ost',1,14),('park',0,30),('hafen',1,20)]
for idx,(name,test,delay) in enumerate(profiles):
    write(d/(name+'.cfg'),f"""
[STADTWERKE]
STATION=WEST
NETZBEREICH=BRUECKE
VERSION=4.2
KANAL=B
RECHNER=FB-{410+idx}
ZEITQUELLE=STATIONSUHR
SPRACHE=DE

[MESSUNG]
INTERVALL_MS=500
WIEDERHOLUNGEN=3
SENSOR=WEST_KNOTEN
MESSGROESSE=LAST_PROZENT
PROGNOSE_FENSTER_S=10

[GRENZWERTE]
KRITISCH=95
HYSTERESE=3
RESERVE_PRUEFEN=1
PRIORITAET=GRUNDVERSORGUNG

[PROTOKOLL]
AKTIV=1
FORMAT=STANDARD
ZIEL=ERSATZPLATZ
ARCHIV_TAGE={30+idx}
PUFFER_KIB=128
ZEITFORMAT=HH:MM:SS

[BETRIEB]
TEST={test}
UEBUNG=WESTUFER
START_NACH_SEKUNDEN={delay}
TEXTKANAL=1
PROTOKOLL=1
ANZEIGE=LETZTER_TEXT
""")
write(d/'versorgung.csv',"""Zeit;Klinik_Westufer_Netzspannung_V;Unterbrechung_seit_08_00
08:16:54;231;nein
08:17:03;230;nein
08:17:07;231;nein
08:20:00;230;nein""")
digest=hashlib.sha256((d/'sued.cfg').read_bytes()).hexdigest()
write(d/'leitstelle.txt',f"""
STADTWERKE FALKENBRÜCK  /  LEITSTELLE WEST  /  12.11.2026

EMPFANGSBELEG   Wartung abgeschlossen
08:16:40        Profil empfangen und aktiviert
Anlage          Mit dem Stadtnetz verbunden
SHA-256 der empfangenen Datei
{digest[:-8]}????????
Die letzten acht Stellen sind am rechten Rand abgerissen.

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
Datei mit den 56 lesbaren Zeichen. Ergänzt die fehlenden acht Zeichen.

MESSWERTE
TEST=0   LUMA liest die aktuellen Messwerte des Netzbetreibers.
         Die Einstellungen für Übungen bleiben ohne Wirkung.
TEST=1   LUMA spielt eine Aufzeichnung mit Messwerten, Funk und Text ab.
         START_NACH_SEKUNDEN ist die Wartezeit ab Empfang.

Übungen nur am getrennten Schulungsplatz starten. Die Steuerung
reagiert auf aufgezeichnete Messwerte wie auf echte.

TEXTKANAL DER ÜBUNG
Über diesen Kanal schickt die Übungsleitung kurze Nachrichten.
Bei TEXTKANAL=1 öffnet sich während der Wiedergabe das Meldungsfenster.
Es zeigt nur die jüngste gespeicherte Textzeile an.
Zeitbasis ist der digitalisierte Schlussausschnitt einer zwanzigminütigen Übung.
Im Schulungsraum waren die Ausgänge physisch getrennt. Das Profil wechselt
nur die Datenquelle, es trennt die Ausgänge nicht vom Stadtnetz.

WESTUFER   Zeit seit Beginn des Ausschnitts (Minuten:Sekunden)
+00:00     Lastgrenze erreicht
+00:09     Straßenlicht aus / Klinik versorgen
+00:12     Textkanal öffnen
+00:13     Ruhemodus
""")
d=folder('08_rueckkanal')
ticket='FB-1211-0640'
write(d/'vorgang.txt',f"""
FUNKARCHIV   /   Frühschicht 12.11.26   /   Anmeldungen
Gesucht ist der Wartungswagen zum Vorgang {ticket}.
Positionen ab Beginn des Mitschnitts, in Sekunden.

Beginn     Ende       Vorgang
01,00      04,25      FB-1211-0515
08,50      11,75      FB-1211-0640
15,00      18,25      FB-1211-0712
""")
letters=['10001','11011','10101','10001','10001','10001','10001']
digits={'2':['11111','00001','00001','11111','10000','10000','11111'],
        '7':['11111','00001','00010','00100','01000','01000','01000'],
        '9':['11111','10001','10001','11111','00001','00001','11111']}
rate=44100
n=rate//4
t=np.arange(n)/rate
fade=np.minimum(1,np.minimum(t,t[::-1])/0.009)
signal=np.zeros(rate*20)
for begin,digit in [(1,'9'),(8.5,'7'),(15,'2')]:
    start=int(begin*rate)
    # Kurze Start- und Endtöne außerhalb des Schriftbereichs.
    signal[start:start+n]=fade*np.sin(2*np.pi*3600*t)*0.08
    signal[start+12*n:start+13*n]=fade*np.sin(2*np.pi*350*t)*0.08
    for i,(left,right) in enumerate(zip(letters,digits[digit])):
        for j,key in enumerate(left+' '+right):
            if key=='1':
                for offset in range(-160,161,40):
                    signal[start+(j+1)*n:start+(j+2)*n]+=fade*np.sin(
                        2*np.pi*(3000-400*i+offset)*t+rng.random()*6.28)*0.008
with wave.open(str(d/'rueckkanal.wav'),'wb') as f:
    f.setparams((1,2,rate,0,'NONE','not compressed'))
    f.writeframes((signal*32767).astype('<i2').tobytes())
d=folder('09_belege')
write(d/'vorgang.txt',f"""WERKSTATT WEST  /  Schichtübergabe  12.11.2026
Gesucht   {ticket}  |  Übernahme 08:16:40  |  Frühschicht
Gerät     Ersatz aus dem Schulungsraum / Steuerung West
Die Exportdatei enthält ein Vorschaubild und dahinter die Belege.
Beim Archivieren hat sie die Endung des Vorschaubilds bekommen.
Für den Import brauchen wir die Startadresse des Anhangs.
Das erste Byte der Datei hat die Adresse 0.""")
write(d/'formate.txt', formats.split('Kontrollwert')[0]+"""
PNG   letzte acht Bytes    49 45 4E 44 AE 42 60 82
ZIP   erster Dateieintrag  50 4B 03 04
""")
# Vorschaubild des Belegexporteurs, mit gerastertem Metallhintergrund.
metal=np.random.default_rng(52).integers(0,7,(512,512,1),dtype=np.uint8)
symbol=Image.fromarray(metal+np.array([28,48,64],dtype=np.uint8))
g=ImageDraw.Draw(symbol)
g.rounded_rectangle((14,14,497,497),30,outline='#b9ccce',width=4)
g.text((256,63),'WERKSTATT  /  WEST',font=font(31),anchor='mm',fill='white')
g.text((256,450),'BELEGE   12.11.26   01–05',font=font(24),anchor='mm',fill='white')
g.line((132,370,350,152),fill='#ffbc63',width=62)
g.ellipse((82,320,182,420),fill='#ffbc63')
g.ellipse((115,353,149,387),fill='#203449')
g.ellipse((265,105,420,260),fill='#ffbc63')
g.polygon([(399,98),(333,151),(345,187),(389,200),(433,147)],'#203449')
buf=io.BytesIO()
symbol.save(buf,format='PNG')
receipts={}
for i,(job,clock,stamp,fault,band,note) in enumerate([
    ('0515','08:05:15','08:15:12','SENSOR DEFEKT',11,'Fühler am Prüfplatz ersetzt. Der Ersatz ist kalibriert.'),
    ('0640','08:16:40','08:23:11','PROFIL VERWECHSELT',17,'Beide Dateien lagen im selben Ordner. Ich habe SUED ausgewählt.'),
    ('0712','08:17:12','08:25:41','KABEL BESCHÄDIGT',21,'Steuerleitung am Anschluss getauscht. Reserveprüfung folgt.'),
    ('0650','08:16:50','08:27:02','PROFIL VERWECHSELT',14,'Am getrennten Prüfplatz wurde OST statt PARK übernommen.'),
    ('0639','08:16:39','08:22:05','SIGNAL UNVOLLSTÄNDIG',17,'Zweite Übertragung angefordert. Empfang anschließend bestätigt.')
],51):
    receipts[f'beleg_{i}.txt']=f"""FB-1211-{job}   12.11.2026   {clock}
Wartung West / Übernahme bestätigt
{stamp}  Nachtrag der Frühschicht
Fehler    {fault}
{note}
Übung     WESTUFER / Band {band}
""".encode()
(d/'beleg.png').write_bytes(buf.getvalue()+archive(receipts))
print('ZIP-Position',buf.tell(),hex(buf.tell()))
d=folder('10_huelle')
# Das Hüllenraster hat 24 nummerierte Zeilen. Farbkanäle enthalten
# unterschiedliche Daten. Eine Farbtabelle ermöglicht die Auswertung ohne Pipette.
cover=Image.new('RGB',(24,24))
for y in range(24):
    for x in range(24):
        color=(38+4*y,62+4*y,100+4*y) if y<16 else (34,74+4*(y%3),110)
        if (x-16)**2+(y-6)**2<8: color=(252,194,88)
        if y in (12,13) or y in (14,15) and x%7<2: color=(16,34,52)
        cover.putpixel((x,y),tuple(v+rng.randrange(-12,4) for v in color))
# 72 Einträge, acht Kursleitungen. Ein Kontrollbuchstabe je Band und Farbkanal.
codes=['RH','JT','LW','MA','FS','PD','EK','CB']*9
rng.shuffle(codes)
r=codes.index('RH')
codes[48],codes[r]=codes[r],codes[48]
for row in range(24):
    for channel in range(3):
        idx=row*3+channel
        initials=codes[idx]+('Q' if idx==48 else rng.choice(abc.replace('Q','') if codes[idx]=='RH' else abc))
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
P1 liegt ganz links, P24 ganz rechts. Lest von links nach rechts.
""")
write(d/'farbwerte.csv','Bildzeile;Farbe;'+';'.join(f'P{i}' for i in range(1,25))+'\n'+
    '\n'.join(f'{y+1};{name};'+';'.join(str(cover.getpixel((x,y))[c]) for x in range(24))
    for y in range(24) for c,name in enumerate(('Rot','Grün','Blau'))))
write(d/'kursheft.txt',"""
KURSHEFT   /   Nele Vogt   /   Versteckte Unterschriften

Meine Randnotiz
Wenn ich nur das letzte Bit ändere, sieht die Farbe fast gleich aus.
Genau dort verstecken wir die Unterschrift. Ein Bit pro Bildpunkt!
Zwei Buchstaben für die Leitung, ein dritter zur Kontrolle.

Farbwert              Binär       Letztes Bit
  42   gerade         00101010         0
  43   ungerade       00101011         1
  51   ungerade       00110011         1
  50   gerade         00110010         0

ASCII   /   Acht Bits pro Großbuchstabe
"""+'\n'.join(f'{ord(c):08b}   {c}' for c in abc))
print('SHA-256:',digest)
print('Bildkopf:',(DATA/'03_funk/funk.wav').read_bytes()[29:31].hex())
print('Funk:',log[12])

# Kurze Arbeitsaufträge und freiwillige Hilfen direkt aus dem Drehbuch übernehmen.
from html import escape
import textwrap
concept = (ROOT/'KONZEPT.md').read_text(encoding='utf-8')
tasks = re.split(r'^### \d+ · ',concept,flags=re.M)[1:]
formats=['Erste Lastwarnung mit Sekunden und Abstand bis Licht aus in Sekunden.',
         'Kamerakennung, Aufnahmezeit und Exportzeit mit Sekunden.',
         'Dateityp, vier Hexziffern des Kontrollwerts und Displaywort.',
         'Entschlüsselter Plan und Gruppenname.',
         'Gebäude, Anzahl der großen hellen Fenster und Feldkennung.',
         'ID, letzter Status und dessen Uhrzeit mit Sekunden.',
         'Dateiname, acht fehlende Hexziffern und berechnete Uhrzeit mit Sekunden. Schreibt für Ben auf Wunsch drei bis vier Sätze mit zwei Belegen und einer offenen Frage.',
         'Funkkennung. Die braucht ihr später im Archiv noch einmal.',
         'ZIP-Startadresse (dezimal oder mit 0x vor der Hexzahl), Fehler und Bandnummer.',
         'Kürzel und Kontrollbuchstabe, durch Leerzeichen getrennt.']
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
<p><a href="https://hexed.it/">HexEd.it</a> für Bytes · <a href="https://gchq.github.io/CyberChef/">CyberChef</a> für Datenanalyse · <a href="https://jimpl.com/">Jimpl</a> für Fotodaten (nur fiktive Kamerafotos hochladen). Verwendet am PC auch Editor, GIMP und Audacity. Falls ein Werkzeug fehlt, fragt eure Lehrkraft nach dem passenden Hilfsblatt.</p>"""
# Die ZIP-Fassung läuft ohne Terminal. Die fachlichen Schritte bleiben gleich.
offline_tools = {
    'Sucht mit grep WARN einsatz.log und grep LICHT einsatz.log.':
        'Öffnet einsatz.log im Editor. Sucht mit Strg+F erst nach WARN, dann nach LICHT.',
    'mit tools jimpl': 'mit Jimpl',
    'Sucht mit grep nach der Empfangszeit': 'Sucht im Editor mit Strg+F nach der Empfangszeit',
    'Holt mit get speicher.bin die Kopie und öffnet tools cyberchef.':
        'Öffnet CyberChef und sucht speicher.bin im entpackten Ordner.',
    'Mit get DATEINAME die passenden .cfg-Dateien einzeln holen. In tools cyberchef':
        'Die passenden .cfg-Dateien im entpackten Ordner auswählen. In CyberChef',
}
files={}
header=html
pages={}
dirs=sorted(DATA.glob('[0-9][0-9]_*'))
assert len(dirs)==len(tasks)==10
for i,(section,d,answer) in enumerate(zip(tasks,dirs,formats),1):
    title=section.split(' · ')[0]
    message='\n\n'.join(textwrap.fill(x[2:],76) for x in section.split('**Material.**')[0].splitlines() if x.startswith('> '))
    assert message
    write(d/'auftrag.txt', f'LEITSTELLE WEST    /    NELE VOGT    /    {i:02}    {title}\n\n'+message+
          '\n\nAntwortformat und freiwillige Notizen\n'+textwrap.fill(answer,76))
    html=header+f'<details><summary>{i:02} &nbsp; {escape(title)}</summary>'
    for label in ('Denkanstoß','Methodenhinweis'):
        hint=section.split('**'+label+'** – ')[1].splitlines()[0].replace(chr(96),'')
        for terminal, offline in offline_tools.items():
            hint=hint.replace(terminal,offline)
        html+=f'<details><summary>{label}</summary><p>{escape(hint)}</p></details>'
    pages[i]=html[len(header):]+'</details>'
html=header+''.join(pages.values())
write(DATA/'Hilfen.html',html+'<footer>Nur im Auftrag eurer Lehrkraft zur nächsten Spur wechseln.</footer></html>')
write(DATA/'Logbuch.txt','Freiwilliges Logbuch   /   Teamkürzel ___________________\n\n'+'\n'.join(
    f'{i:02}  Datei und Methode | Beobachtung | Schlussfolgerung\n\n' for i in range(1,11))+
    'Für Ben / Freiwillige Meldung mit zwei Belegen und einer offenen Frage\n\n\nWas verrät eine Prüfsumme allein nicht?')
write(DATA/'probe.txt','Verbindung steht')
# Nur freigegebene Materialien verpacken, keine zusätzlichen lokalen Dateien.
names=['einsatz.log systeminfo.txt','zufahrt_147.jpg zufahrt_148.jpg standorte.txt','funk.wav formate.txt','telegramm.txt funkkarte.txt','monitor.png display.png kameraring.txt',
    'speicher.bin handbuch.txt','leitstelle.txt handbuch.txt versorgung.csv '+' '.join(n+'.cfg' for n,_,_ in profiles),'vorgang.txt rueckkanal.wav',
    'vorgang.txt formate.txt beleg.png','brueckenbild.png archivkarte.txt kursheft.txt farbwerte.csv']
for d,n in zip(dirs,names):
    for file in ['auftrag.txt',*n.split()]:
        files[f'{d.name}/{file}']=(d/file).read_bytes()
for file in ('Hilfen.html','Logbuch.txt','probe.txt'):
    files[file]=(DATA/file).read_bytes()
(ROOT/'LUMA-Fallakte.zip').write_bytes(archive(files))

out=HERE/'etappen'
out.mkdir(exist_ok=True)
for stage,(title,ids) in enumerate([
    ('Einsatz',[1]),('Kamera_Funk',[2,3]),('Telegramm_Westufer',[4,5]),
    ('Speicher',[6]),('Empfang',[7]),('Nachtrag',[8,9]),('Bandhuelle',[10])],1):
    selected={k:v for k,v in files.items() if k[:2] in {f'{i:02}' for i in ids}}
    if stage==1:
        selected.update({f:files[f] for f in ('probe.txt','Logbuch.txt')})
    selected[f'Hilfen_{stage:02}.html']=(header+''.join(pages[i] for i in ids)+'</html>').encode()
    (out/f'{stage:02}_{title}.zip').write_bytes(archive(selected))
