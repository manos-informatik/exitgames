"""Druckseiten für Geräte ohne die Analysewerkzeuge, nur zur gezielten Ausgabe."""
from pathlib import Path
from html import escape
from PIL import Image
import base64
import hashlib
import re
import zipfile

HERE = Path(__file__).resolve().parent
DATA = HERE.parent / 'fall'
pages = []

def page(title, prompt, lines=(), image=None):
    text = escape('\n'.join(lines))
    picture = f'<img src="{image}" alt="Kontrollansicht {escape(title)}">' if image else ''
    pages.append(f'<section><h2>{escape(title)}</h2><p>{escape(prompt)}</p>{picture}<pre>{text}</pre></section>')

photos=[]
for file in sorted((DATA/'02_kamera').glob('*.jpg')):
    with Image.open(file) as jpg:
        exif=jpg.getexif()
        photos.extend([file.name, '  Kameramodell       '+exif[272],
                       '  DateTimeOriginal   '+exif.get_ifd(34665)[36867],
                       '  ModifyDate         '+exif[306], ''])
page('02 · Kamera', 'Sucht den Gurt auf einem der beiden Fotos. Was passt zum Wartungsende?', photos)
head=(DATA/'03_funk/funk.wav').read_bytes()[:64]
page('03 · Dateikopf', 'Vergleicht mit formate.txt. Erst nach der Bestimmung eine Kopie passend umbenennen.',
     ['     '+' '.join(f' {n:X}' for n in range(16))]+
     [f'{n:02X}   '+head[n:n+16].hex(' ').upper() for n in range(0,64,16)])
lines=(DATA/'04_telegramm/telegramm.txt').read_text(encoding='utf-8').splitlines()[2:]
page('04 · Textteile nach Base64', 'Findet euren Eintrag. Macht die Verschiebung mit der Funkkarte rückgängig.',
     [l.rsplit(' ',1)[0]+' '+base64.b64decode(l.split()[-1]).decode() for l in lines])
page('05 · Tonwerte', 'GIMP, 16 Bit beibehalten, nichtlineare Werte. Weißpunkt zuerst 1 auf der Skala 0 bis 255. Bestätigen, erneut öffnen und auf 28 setzen. Bei einer Skala bis 65535 entsprechen diese relativen Grenzen etwa 257 und 7196. Gamma bleibt jeweils 1. Keine Bildschirmkopie verwenden.')
page('05 · Kontrollansicht', 'Erst ausgeben, wenn das Team die Kamera zugeordnet hat. Was belegt ein helles Fenster?', image='tonwerte.png')
rows=[' '.join(s.decode().split()) for s in re.findall(rb'[ -~]{6,}', (DATA/'06_speicher/speicher.bin').read_bytes())]
for n in range(0,len(rows),45):
    page(f'06 · Lesbare Zeichenfolgen · Blatt {n//45+1}/2',
         'Beide Blätter verwenden. Markiert die IDs zu euren zwei Funden in verschiedenen Farben.', rows[n:n+45])
page('07 · Vergleichswerte', 'Bei Ausfall der Webanwendung für SHA-256 zuerst die Originaldateien in Windows PowerShell mit Get-FileHash -Algorithm SHA256 -Path *.cfg prüfen. Nur falls das ausfällt, die folgenden Werte verwenden. Welche Profile könnt ihr zeitlich ausschließen? Welches passt zum Beleg?',
     [f.name+'\n'+hashlib.sha256(f.read_bytes()).hexdigest()+'\n' for f in sorted((DATA/'07_empfang').glob('*.cfg'))])
page('08 · Frequenz über Zeit', 'Ordnet den Auftrag mit vorgang.txt zu. Die Zeitachse ist in Sekunden beschriftet.',image='spektrum.png')
file=DATA/'09_belege/beleg.png'
payload=file.read_bytes()
offset=payload.index(bytes.fromhex('49454e44ae426082'))//16*16
page('09 · Dateigrenze', 'Links steht die hexadezimale Adresse des ersten Bytes einer Zeile. Wo beginnt das Archiv?',
     [f'{n:08X}   '+payload[n:n+16].hex(' ').upper() for n in range(offset-64,offset+96,16)])
with zipfile.ZipFile(file) as z:
    page('09 · Anhang', 'Erst nach der Bestimmung der Startadresse ausgeben. Welcher Nachtrag gehört zum Auftrag?',
         [n+'\n'+z.read(n).decode() for n in z.namelist()])
page('10 · Farbwerte', 'Öffnet farbwerte.csv im Texteditor. Sucht mit Strg + F nach der Zeilennummer und der Farbe, getrennt durch ein Semikolon. Nutzt das Kursheft und tragt die Bits nacheinander ein.',
     ['P1–8     _ _ _ _ _ _ _ _      Buchstabe ____','P9–16    _ _ _ _ _ _ _ _      Buchstabe ____',
      'P17–24   _ _ _ _ _ _ _ _      Kontrolle ____'])
(HERE/'Reserve.html').write_text("""<!doctype html><html lang="de"><meta charset="utf-8">
<title>LUMA · Werkzeugreserve</title><style>
@page{size:A4;margin:16mm}body{max-width:178mm;margin:auto;color:#172c32;font:12pt/1.45 system-ui}
section{break-before:page;border-top:3px solid #197168;margin:1em auto}section:first-of-type{break-before:auto}
img{width:100%}pre{font:10.5pt/1.3 monospace;white-space:pre-wrap}h2{font-size:17pt}
@media print{header{display:none}section{margin:0}}</style>
<header><h1>LUMA · Werkzeugreserve</h1>Nur für die Lehrkraft. Nur die benötigten Seiten einzeln drucken und ausgeben.</header>
"""+'\n'.join(pages)+'</html>\n',encoding='utf-8')
