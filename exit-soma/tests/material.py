"""Abgleich der Ausgaben und unabhängige Rechnung aus den Textkopien."""
from decimal import Decimal
from html import unescape
import json
from pathlib import Path
import random
import re
import subprocess
import tempfile
import zipfile

parts = sorted(Path('lehrkraft/etappen').glob('*.zip'))
expected = [[1], [2, 3], [4], [5], [6]]
extra = [{'Einstieg.html', 'Probe.txt', 'Logbuch.txt', '01/Streifen.html'}, set(),
         {'04/Vergleich.html'}, set(), {'06/Bauplan.html'}]
assert len(parts) == len(expected)
allfiles = {}
with tempfile.TemporaryDirectory() as folder:
    for packet, numbers, resources in zip(parts, expected, extra):
        with zipfile.ZipFile(packet) as z:
            assert z.testzip() is None
            names = {f'{i:02}/{name}' for i in numbers for name in ('Daten.txt', 'Auftrag.html', 'Hilfen.html')}
            assert set(z.namelist()) == names | resources
            z.extractall(folder)
            for name in z.namelist():
                data = (Path(folder)/name).read_bytes()
                assert data == (Path('material')/name).read_bytes()
                assert b'http' not in data and b'<script' not in data
                assert not any(word in data for word in [b'Kreis gr', 'Ida möchte'.encode(), b'L rechts AC'])
                if numbers in ([1], [2, 3]):
                    assert b'HECK SW' not in data and b'HECK FB' not in data
                allfiles[name] = data
    with zipfile.ZipFile('SOMA-Material.zip') as z:
        z.extractall(Path(folder)/'gesamt')
        assert set(z.namelist()) == set(allfiles)
        for name, value in allfiles.items():
            assert (Path(folder)/'gesamt'/name).read_bytes() == value

assert {p.relative_to('material').as_posix() for p in Path('material').rglob('*') if p.is_file()} == set(allfiles)
assert 'Die Lampe strahlt.' in allfiles['Probe.txt'].decode()
assert 'Das Glas ist dunkel.' in allfiles['Probe.txt'].decode()
for item in ['solve AN', 'solve AUS', 'quelle 1', 'open 2', 'status', 'daten']:
    assert item in allfiles['Einstieg.html'].decode()
reserve = unescape(Path('lehrkraft/Reserve.html').read_text())
assert reserve.count('<article>') == 21
for paper in [reserve, allfiles['Einstieg.html'].decode()]:
    assert paper.index('Funkprobe und Glossar') < paper.index('Wachwechsel')
    assert '<figcaption>Bild 1</figcaption>' in paper and '<figcaption>Bild 2</figcaption>' in paper
for file in Path('dist/daten').glob('*.js'):
    card = json.loads(file.read_text().split('=', 1)[1])
    if 'data' not in card:
        continue
    base = f"{card['id']:02}/"
    assert card['data']+'\n' == allfiles[base+'Daten.txt'].decode()
    hints = unescape(allfiles[base+'Hilfen.html'].decode())
    assert hints.count('<details>') == 4 and all(h in hints and h in reserve for h in card['hints'])
    task = unescape(allfiles[base+'Auftrag.html'].decode())
    for field in ('goal', 'scene', 'format', 'example'):
        assert card[field] in task and card[field] in reserve
    if card['id'] == 5:
        for row in card['tables'][0]['rows']:
            assert ''.join('<td>'+str(c)+'</td>' for c in row) in task
    elif card['id'] == 3:
        directory, files = card['data'].split('\n\n', 1)
        assert directory in task and files in task and task.index(directory) < task.index(card['scene'])
    else:
        assert card['data'] in task
    if card['id'] == 4:
        pair = allfiles['04/Vergleich.html'].decode()
        assert pair.index(card['comparison']) < pair.index('<details') < pair.index(card['again'])
        assert card['realization'] not in pair
        assert 'class="paper"' in pair and 'class="delay"' in pair


def data(n):
    return allfiles[f'{n:02}/Daten.txt'].decode()


def size(value):
    m = re.fullmatch(r'([\d ,]+) ([kMGT]?i?B)', value)
    scale = {'B': 1, 'kB': 1000, 'MB': 10**6, 'GB': 10**9, 'TB': 10**12, 'MiB': 2**20}
    return Decimal(m[1].replace(' ', '').replace(',', '.')) * scale[m[2]]


def solve(seed):
    def lines(i):
        result = data(i).splitlines()
        random.Random(seed).shuffle(result)
        return result

    log = next(x for x in lines(1) if x.startswith('Fahrtenbuch'))
    trip = []
    for step in log.split(' · ')[1:]:
        trip.append((trip[-1] if trip else 0)+(0 if step == 'Halt' else int(step.split()[0])))
    rows = {r[0]: list(map(int, r[1:])) for r in map(str.split, lines(1)) if len(r) == 6 and r[0] in 'ABCD'}
    frame = max(map(int, next(x for x in lines(1) if x.startswith('Kanal')).split()[1:]))
    depth = trip[-1]
    assert [k for k, v in rows.items() if v == trip] == [k for k in 'CD' if rows[k][0] != rows[k][1]] == ['C']
    assert frame == 18 and depth == 76

    def packet(source):
        result, = [list(map(int, r[2:])) for r in map(str.split, lines(2)) if r[:2] == [str(frame), source]]
        return result
    numbers = packet('Bord')
    assert [a-b for a, b in zip(numbers, packet('Test'))] == [0, -10, 0, 3, -1, 1]
    live = ''.join(map(chr, numbers))
    assert live == 'HECKSW'
    assert live[:4]+' '+live[4:] in data(4) and 'background-color' in data(4)

    drive = next(x for x in lines(3) if x.startswith('1 TB'))
    total, used, chart, sonar = map(size, re.split('  +', drive))
    films = {}
    for line in lines(3):
        if re.match('^[A-D]  ', line):
            name, width, length = re.split('  +', line)
            films[name] = (int(width.split()[0]), total-used-chart-sonar-size(length))
    assert max((width, name, free) for name, (width, free) in films.items() if free >= 0) == (1600, 'C', 40000000)
    assert films['D'][1] == -6632960

    grid = {r[1]: r[2:] for r in map(str.split, lines(5)) if r[:1] == ['Zeile']}
    grid['4'] = next(row[3:] for row in map(str.split, lines(5)) if row[:3] == ['4', '·', 'Kennung'])
    sums = list(map(int, next(x for x in lines(5) if x.startswith('Summe')).split()[1:]))
    bits = ''
    for col, n in enumerate(sums):
        values = [row[col] for row in grid.values()]
        assert values.count('?') == 1
        bit = str(n-values.count('1'))
        assert {grid['2'][col], grid['4'][col]} == {'?', bit}
        bits += bit
    buoy = f'{int(bits, 2):02X}'
    assert bits == '00101101' and buoy == '2D'
    signals = {}
    for row in map(str.split, lines(6)):
        if len(row) == 6 and row[2] == 'm':
            name, d, _, left, right, code = row
            signals[name, int(d)] = (chr(int(code)), f'{int((left+right)[::-1], 2):02X}')
    assert signals[buoy, depth] == ('L', 'AC')
    assert signals[buoy, depth-4] == ('R', 'B2')
    assert signals['53', depth] == ('R', 'C5') and signals['53', depth-4] == ('L', 'C6')


for order in range(12):
    solve(order)
print('Alle fünf Etappen, Webkarten, Druckreserve und Textkopien geprüft. Zwölf Zeilenfolgen gelöst.')
with zipfile.ZipFile('SOMA-Spiel.zip') as z, tempfile.TemporaryDirectory() as folder:
    z.extractall(folder)
    dist = Path('dist')
    assert set(z.namelist()) == {p.relative_to(dist).as_posix() for p in dist.rglob('*') if p.is_file()}
    for name in z.namelist():
        assert (Path(folder)/name).read_bytes() == (dist/name).read_bytes()
print('Spielarchiv bytegleich mit dist/.')
subprocess.run(['python3', 'lehrkraft/spielzip.py', '--check'], check=True)
with zipfile.ZipFile('SOMA-Lehrkraft.zip') as z:
    assert z.testzip() is None
    assert {'SOMA-Spiel.zip', 'SOMA-Material.zip', 'ToDo.md', *map(str, parts)} <= set(z.namelist())
    for name in z.namelist():
        assert z.read(name) == Path(name).read_bytes(), name
print('Lehrkraftpaket samt Anleitungen und Etappen geprüft.')
