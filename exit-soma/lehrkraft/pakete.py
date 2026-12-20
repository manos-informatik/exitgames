"""Gemeinsame Quelle für Etappen, Lehrkraftkarten und Druckreserve."""
import base64
from html import escape
import json
from pathlib import Path
import sys
import zipfile

src = json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
root = Path('material')
packets = Path('lehrkraft/etappen')
packets.mkdir(exist_ok=True)
sheets = src['sheets']
head = """<!doctype html><html lang="de"><meta charset="utf-8">
<title>SOMA · Bordmappe</title>
<style>@page{size:A4;margin:15mm}
body{max-width:178mm;margin:auto;font:12pt/1.35 Arial,sans-serif;color:#092738}
h1{font-size:18pt;border-bottom:3px solid #176a78}h2{font-size:14pt}
pre{font:10.8pt/1.28 monospace;white-space:pre-wrap}p{margin:7pt 0}
summary{cursor:pointer;font-weight:bold}details{margin:12pt 0}
article{break-before:page}article:first-child{break-before:auto}
aside{border:1px dashed;padding:10pt;margin:10pt 0;break-inside:avoid}
figure{margin:0;text-align:center;flex:1}
img{width:100%;max-height:53mm;object-fit:contain}
figcaption{font-size:10pt}section>b{flex:1;text-align:center}section{display:flex;gap:4mm;align-items:center;margin:5mm 0}
.gray img{filter:grayscale(1)}
span{display:inline-block;border:1px dashed;padding:3mm 4mm;margin:1mm;font:12pt monospace}
table{width:100%;border-collapse:collapse;font:13pt monospace}
th,td{text-align:center;border:1px solid;padding:2mm}
td:nth-child(6){border-left:3px double}
.strip{text-align:center;font:12pt monospace;width:100mm;padding:2mm}
.strip i{display:inline-block;width:10mm;line-height:10mm;font-style:normal}
.boat{width:26mm;padding:1mm;text-align:center;font:bold 10pt/1.1 monospace}
.blueprint figure:last-child{flex:0 0 100mm}.blueprint img{max-height:70mm}
</style><body>"""


def archive(path, files):
    with zipfile.ZipFile(path, 'w') as z:
        for name, value in sorted(files.items()):
            info = zipfile.ZipInfo(name, date_time=(2026, 12, 20, 12, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, value.encode('utf-8'))


def page(title, text):
    return '<article><h1>SOMA · '+escape(title)+'</h1>'+text+'</article>'


def paragraphs(*lines):
    return ''.join('<p>'+escape(line)+'</p>' for line in lines)


def pre(text):
    return '<pre>'+escape(text)+'</pre>'


def pictures(*names, gray=False, layout=''):
    items = ''
    for key in names:
        encoded = base64.b64encode(src['images'][key].encode()).decode()
        items += ('<figure><img alt="" src="data:image/svg+xml;base64,'+encoded+
                  '"><figcaption>'+escape(src['captions'][key])+'</figcaption></figure>')
    return '<section class="'+('gray' if gray else layout)+'">'+items+'</section>'


def pieces(words):
    return ''.join('<span>'+escape(word)+'</span>' for word in words)


def instruction(i, card):
    paper = {
        1: 'Markiert die Messwerte für beide Halte und tragt Kanal und Tiefe auf dem Streifen ein.',
        2: 'Nehmt die Bildnummer aus dem Bordschreiber. Schreibt die sechs Zeichen unter die passende Zeile.',
        3: 'Zeichnet einen Balken für Karte, Sonar, Film und Rest. Schreibt die Einheiten dazu.',
        4: 'Legt die Bausteine für beide Zeilen und die CSS-Regel. Unterstreicht die Treffer. Gebt Textfarbe und Fläche für jede Zeile an.',
        5: 'Ersetzt nur Fragezeichen. Überprüft beide Zeilen und notiert die Kennung.',
        6: 'Kreist die Adresse ein. Zeichnet auf dem Plan euren Schub ein. Erklärt euch das erwartete Bild, bevor ihr den Funkspruch abgebt.'
    }
    example = ' · Beispiel '+card['example'] if card['example'] else ''
    body = paragraphs('Jona · '+card['scene'])+'<h2>Auftrag</h2>'+paragraphs(card['goal'])
    if i == 5:
        tab = card['tables'][0]
        body += '<table>'
        for row in [tab['heads'], *tab['rows']]:
            body += '<tr>'+''.join('<td>'+str(c)+'</td>' for c in row)+'</tr>'
        body += '</table>'+pre(card['data'].split('\n\n', 1)[1])
    else:
        body += pre(card['data'])
    body += paragraphs(paper[i], card['format']+example)
    if i == 4:
        body += pieces(['p', 'h1', 'licht', 'still']*2)+pieces(['p', 'h1', '.licht', '.still', 'color', 'background-color'])
    if i == 3:
        body += pictures('archiv')
    if i == 2:
        body += pictures('sand', gray=True)
    return page(str(i)+' · '+card['title'], body)


prologue = page('Bordfunk', paragraphs(src['briefing'])+pictures('riff1', 'fels')+
                ''.join('<h2>'+p['title']+'</h2>'+paragraphs(p['text'])+
                        (pre((src['received']+'\n')*3) if n == 1 else '')
                        for n, p in enumerate(src['intro'])))
glossary = page('Funkprobe und Glossar', paragraphs(src['exercise']['scene'], src['exercise']['data'],
                'Probiert AUS. Diese Antwort gehört zum Motor. Korrigiert den Versuch. Zeichnet eine Lampe als 1 ein und setzt sie auf 0 zurück.',
                'Wechselt nach jeder Station die Rollen. Eine Person bedient das Pult, eine sucht eine Gegenprobe. Die dritte kann zeichnen oder notieren. Gebt die Antwort an die Lehrkraft. Hebt alle früheren Blätter auf.')+
                ''.join(paragraphs(k+' · '+v) for k, v in src['glossary'].items()))
journal = 'SOMA · Logbuch (freiwillig)\nTeamkürzel ohne Namen __________\n\n'+''.join(
    f'{i} · Was habt ihr gesehen? Wo findet ihr die Stelle wieder?\n\n_________________________________________________\n\n' for i in range(1, 7))
strips = page('Zwei Anzeigen · Streifen', pictures('plan')+paragraphs(
    'Tragt euren Befund ein. Deckt danach allein die Kopie der Tiefenanzeige ab. Die Tiefenhaltung an Bord bleibt an. Legt den nächsten Empfangsstreifen darunter.')+
    '<aside>Tiefenmesser ______ · ______ m · Bild ______</aside>'+
    pre((src['received']+'\n')*3)+'<aside>'+pre(src['received'])+'</aside>')
pair = page('Die Hand am Hebel', paragraphs(*sheets[3]['comparison'].split('\n\n'))+
            '<section><b>1 · '+sheets[3]['names'][0]+'</b><b>2 · '+sheets[3]['names'][1]+'</b></section>'+
            pictures('film', 'sand', gray=True)+pictures('blick', 'karte')+
            paragraphs('Beide Monitore zeigen Graustufen. Vergleicht die Kennungen mit dem Empfänger und dem Archiv.'))
plan = page('Bauplan · Blick zum Meer', pictures('bojen', 'tor', layout='blueprint')+
            paragraphs('Legt die Schablone auf den Plan. Die Spitze zeigt zum Bug. Zeichnet euren Pfeil vom Boot aus ein.',
                       'Innen und außen zählt die Werft die Lampen von links nach rechts. Innen steht die erste Lampe dort, wo außen die achte steht. Übertragt den Streifen auf Transparentpapier und haltet ihn gegen das Licht. Oben bleibt oben.')+
            '<aside class="boat">Heck █ Bug ▶</aside>'+
            '<aside class="strip">oben · innen →<br>'+('<i>□</i>'*8)+'</aside>'+
            paragraphs('Boje ______　Tiefe ______　Bild ______　Hebel ______　Echo ______'))
ending = sheets[5]['success']
finale = page('Zurück an Deck · erst nach der Fahrt', pictures('tang')+
              paragraphs(*ending['rescue'].split('\n\n'))+pictures('riff1', 'riff2', 'riff3')+
              paragraphs(*ending['frames']))
after = page('Nach der Fahrt', paragraphs(ending['report'], 'Wie unterscheiden sich die beiden Anzeigen mit der 76?')+
             '<h2>Einzelauftrag</h2>'+paragraphs('In der Meldung einer anderen Boje steht im letzten Feld 82. Die Bugkamera blickt zum Meer. Zeichne den Schub ein. Gib 82 außerdem als acht Bits und als Hexzahl an. Woran erkennst du, dass die Zahl keine Tiefe ist?'))
support = page('Nur für die Lehrkraft · bei Zeitnot einzeln austeilen',
               ''.join('<aside>'+escape(' · '.join(c['success']['fact']))+'</aside>' for c in sheets[:5])+
               '<aside>Film C · HECK FB · 14. August, Vorjahr</aside>')
total = {}
reserve = [prologue, glossary, page('Logbuch', pre(journal))]
help_pages = []
cards = []
for k, stage in enumerate(src['stages'], 1):
    files = {}
    if k == 1:
        files.update({'Einstieg.html': head+prologue+glossary, 'Logbuch.txt': journal,
                      'Probe.txt': src['exercise']['data']+'\n', '01/Streifen.html': head+strips})
    if k == 3:
        files['04/Vergleich.html'] = head+pair
        reserve.append(pair)
    if k == 5:
        files['06/Bauplan.html'] = head+plan
    for i in stage:
        card = sheets[i-1]
        name = f'{i:02}'
        sheet = instruction(i, card)
        reserve.append(sheet)
        if i in (1, 6):
            reserve.append(strips if i == 1 else plan)
        files[name+'/Auftrag.html'] = head+sheet
        files[name+'/Daten.txt'] = card['data']+'\n'
        hints = ''
        slips = ''
        for n, hint in enumerate(card['hints']):
            title = f'Station {i} · '+('Anderer Weg' if n == 3 else 'Hinweis '+str(n+1))
            hints += '<details><summary>'+title+'</summary>'+paragraphs(hint)+'</details>'
            slips += '<aside><b>'+title+'</b>'+paragraphs(hint)+'</aside>'
        files[name+'/Hilfen.html'] = head+page(card['title'], hints)
        help_pages.append(page('Zum Ausschneiden · '+name, slips))
        if i == 4:
            cards.append('## Die Hand am Hebel · nach beiden Bildern\n\n'+card['comparison'])
        cards.append('## '+name+' · '+card['title']+'\n\n'+card['scene']+'\n\n'+card['goal']+
                     '\n\n```text\n'+card['data']+'\n```\n\n'+card['format']+
                     (' · Beispiel `'+card['example']+'`' if card['example'] else '')+
                     '\n\n'+'\n'.join('- '+x for x in card['hints'])+'\n\n**Nach Erfolg**\n\n'+card['success']['text'])
    archive(packets/f'{k:02}_SOMA.zip', files)
    total.update(files)

for name, text in total.items():
    path = root/name
    path.parent.mkdir(exist_ok=True)
    path.write_bytes(text.encode('utf-8'))
archive('SOMA-Material.zip', total)
Path('lehrkraft/Reserve.html').write_text(head+''.join(reserve+help_pages+[finale, after, support]), encoding='utf-8')
Path('lehrkraft/Karten.md').write_text('# SOMA · Rätselkarten und Übergänge\n\nNur für die Lehrkraft.\n\n'+
    '\n\n'.join(cards)+'\n\n## Riffaufnahme\n\n'+'\n\n'.join(ending['frames'])+'\n\n'+ending['report']+'\n', encoding='utf-8')
