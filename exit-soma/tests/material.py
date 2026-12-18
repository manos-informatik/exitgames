from pathlib import Path
import tempfile
import zipfile
import json
import re
from html import unescape

expected = [[1], [2,3], [4], [5], [6]]
parts = sorted(Path('lehrkraft/etappen').glob('*.zip'))
assert len(parts) == len(expected)
allfiles = {}
with tempfile.TemporaryDirectory() as folder:
    for packet, numbers in zip(parts, expected):
        with zipfile.ZipFile(packet) as z:
            assert z.testzip() is None
            names = {f'{i:02}/{name}' for i in numbers for name in ('Daten.txt','Auftrag.html','Hilfen.html')}
            if 1 in numbers:
                names.update(['Einstieg.html','Logbuch.txt','Probe.txt'])
            assert set(z.namelist()) == names
            z.extractall(folder)
            for name in names:
                data = (Path(folder)/name).read_bytes()
                assert data == (Path('material')/name).read_bytes()
                assert b'http' not in data and b'<script' not in data
                allfiles[name] = data
    with zipfile.ZipFile('SOMA-Material.zip') as z:
        z.extractall(Path(folder)/'gesamt')
        assert set(z.namelist()) == set(allfiles)
        for name,value in allfiles.items():
            assert (Path(folder)/'gesamt'/name).read_bytes()==value

for path in Path('dist/daten').glob('*.js'):
    card=json.loads(path.read_text().split('=',1)[1])
    if 'data' not in card:
        continue
    base=f"{card['id']:02}/"
    assert card['data']+'\n'==allfiles[base+'Daten.txt'].decode()
    hints=unescape(allfiles[base+'Hilfen.html'].decode())
    assert hints.count('<details>')==4 and all(h in hints for h in card['hints'])
    for field in ('data','goal','scene','format','example'):
        assert card[field] in unescape(allfiles[base+'Auftrag.html'].decode())
# Unabhängige Kontrolle der Befunde direkt aus den Kopien.
data=lambda n:allfiles[f'{n:02}/Daten.txt'].decode()
assert 'C         72     74     76     76' in data(1)
words=[list(map(int,re.findall(r'\d+',l))) for l in data(2).splitlines()[1:3]]
assert ''.join(map(chr,words[0]))=='HECK'
assert [x-y for x,y in zip(*words)]==[0,-10,0,3]
assert 10**12-998*10**9-650*10**6-350000*1000==1000000*1000<1024**3
assert 'background-color' in data(4)
rows=[l.split() for l in data(6).splitlines()[2:6]]
assert [chr(int(x[2])) for x in rows if x[:2]==['2D','76']]==['L']
assert '2↔4' in data(6) and 'B↔D' in data(6)
print('5 Etappen und Gesamtarchiv entpackt, alle Kopien und Freigabegrenzen geprüft.')
with zipfile.ZipFile('SOMA-Spiel.zip') as z, tempfile.TemporaryDirectory() as folder:
    z.extractall(folder)
    dist=Path('dist')
    assert set(z.namelist()) == {p.relative_to(dist).as_posix() for p in dist.rglob('*') if p.is_file()}
    for name in z.namelist():
        assert (Path(folder)/name).read_bytes()==(dist/name).read_bytes()
print('Spielarchiv bytegleich mit dist/.')
with zipfile.ZipFile('SOMA-Lehrkraft.zip') as z, tempfile.TemporaryDirectory() as folder:
    z.extractall(folder)
    for name in ['README.md','KONZEPT.md','lehrkraft/Karten.md','lehrkraft/README.md','lehrkraft/Reserve.html','SOMA-Spiel.zip',*map(str,parts)]:
        assert (Path(folder)/name).read_bytes()==Path(name).read_bytes()
print('Lehrkraftpaket mit Karten, Druckreserve und Etappen geprüft.')
