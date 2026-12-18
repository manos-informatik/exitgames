"""A4-Reserve und deterministische Archive. Aufruf über npm run build."""
import html
import json
from pathlib import Path
import sys
import zipfile

src = json.load(sys.stdin)
root = Path('material')
packets = Path('lehrkraft/etappen')
packets.mkdir(exist_ok=True)
root.mkdir(exist_ok=True)
escape = html.escape
head = """<!doctype html><html lang="de"><meta charset="utf-8">
<title>SOMA · Bordmappe</title>
<style>@page{size:A4;margin:16mm}
body{max-width:175mm;margin:auto;font:12pt/1.4 Arial,sans-serif;color:#092738}
h1{font-size:19pt;border-bottom:3px solid #176a78}h2{font-size:14pt}
pre{font:11pt/1.28 monospace;white-space:pre-wrap}p{margin:8pt 0}
summary{cursor:pointer;font-weight:bold}details{margin:12pt 0}
article{break-before:page}article:first-child{break-before:auto}
aside{border-top:1px dashed;padding:14pt 0;break-inside:avoid}
</style><body>"""


def archive(path, files):
    with zipfile.ZipFile(path, 'w') as z:
        for name, value in sorted(files.items()):
            info = zipfile.ZipInfo(name, date_time=(2026, 12, 18, 12, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, value.encode('utf-8'))


def page(title, text):
    return '<article><h1>SOMA · '+escape(title)+'</h1>'+text+'</article>'


def paragraphs(*lines):
    return ''.join('<p>'+escape(line)+'</p>' for line in lines)


def instruction(i, card):
    paper = {
        1: 'Markiert die Messwerte und schreibt eure Antwort auf.',
        2: 'Schreibt die vier Zeichen unter das Paket.',
        3: 'Rechnet auf Papier. Tragt jeweils Zahl und Einheit ein.',
        4: 'Schreibt zwei HTML-Zeilen und eine CSS-Regel mit den Bausteinen. Unterstreicht die Treffer. Die Lehrkraft zeigt auf Wunsch die Wirkung eures Entwurfs.',
        5: 'Zeichnet die Pixel auf kariertes Papier. Markiert Einsen und notiert den Hexwert.',
        6: 'Nutzt eure bisherigen Blätter. Gebt den Funkspruch an die Lehrkraft weiter.'
    }
    return page(str(i)+' · '+card['title'], paragraphs(card['scene']) +
                '<h2>Auftrag</h2>'+paragraphs(card['goal'])+
                '<pre>'+escape(card['data'])+'</pre>'+
                paragraphs(paper[i], card['format']+' · Formatbeispiel '+card['example']))


prologue = page('Bordfunk', paragraphs(*src['intro'])+
                '<h2>Funkprobe auf Papier</h2><pre>'+escape(src['exercise']['data'])+'</pre>'+
                paragraphs('Probiert AUS. Diese Antwort gehört zum Motor. Probiert AN. Die Lampe bestätigt eure Verbindung.',
                           'Wechselt nach jeder Station die Rollen. Eine Person bearbeitet die Daten, eine prüft und eine kann Notizen machen. Gebt die Antwort an die Lehrkraft. Hebt alle früheren Blätter auf.'))
glossary = page('Glossar', paragraphs(*src['glossary'].splitlines()))
journal = 'SOMA · Logbuch (freiwillig)\nTeamkürzel ohne Namen __________\n\n'+''.join(
    f'{i} · Methode / Beobachtung / Deutung\n\n______________________________________________\n\n' for i in range(1, 7))
total = {}
reserve = [prologue, glossary, page('Logbuch', '<pre>'+journal+'</pre>')]
help_pages = []
cards = []
for k, stage in enumerate(src['stages'], 1):
    files = {}
    if k == 1:
        files.update({'Einstieg.html': head+prologue+glossary, 'Logbuch.txt': journal,
                      'Probe.txt': src['exercise']['data']+'\n'})
    for i in stage:
        card = src['sheets'][i-1]
        name = f'{i:02}'
        sheet = instruction(i, card)
        if i == 6:
            sheet = sheet.replace('</article>', '<h2>Nach der Fahrt</h2>'+paragraphs(src['report'])+'</article>')
        reserve.append(sheet)
        files[name+'/Auftrag.html'] = head+sheet
        files[name+'/Daten.txt'] = card['data']+'\n'
        hints = ''
        slips = ''
        for n, hint in enumerate(card['hints']):
            title = f'Station {i} · '+('Anderer Weg' if n == 3 else 'Hinweis '+str(n+1))
            hints += '<details><summary>'+title+'</summary>'+paragraphs(hint)+'</details>'
            slips += '<aside><b>'+title+'</b>'+paragraphs(hint)+'</aside>'
        files[name+'/Hilfen.html'] = head+page(card['title'], hints)
        help_pages.append(page('Zum Ausschneiden', slips))
        cards.append('## '+name+' · '+card['title']+'\n\n'+card['scene']+'\n\n'+card['goal']+
                     '\n\n```text\n'+card['data']+'\n```\n\n'+card['format']+' · Beispiel `solve '+card['example']+
                     '`\n\n'+'\n'.join('- '+x for x in card['hints'])+'\n\n**Nach Erfolg**\n\n'+card['success'])
    archive(packets/f'{k:02}_SOMA.zip', files)
    total.update(files)

for name, text in total.items():
    path = root/name
    path.parent.mkdir(exist_ok=True)
    path.write_bytes(text.encode('utf-8'))
archive('SOMA-Material.zip', total)
Path('lehrkraft/Reserve.html').write_text(head+''.join(reserve+help_pages), encoding='utf-8')
Path('lehrkraft/Karten.md').write_text('# SOMA · Sichtbare Rätselkarten und Übergänge\n\nNur für die Lehrkraft. Die vier Hilfen stehen in der Reihenfolge 1, 2, 3 und alternativ.\n\n'+'\n\n'.join(cards)+'\n', encoding='utf-8')
