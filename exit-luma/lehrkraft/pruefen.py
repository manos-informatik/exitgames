"""Liest die Ausgabedateien direkt aus der Fallakte, ohne den Generator zu importieren."""
import base64, csv, hashlib, io, re, wave, zipfile
from pathlib import Path
from datetime import datetime, timedelta
from PIL import Image
import numpy as np

root=Path(__file__).resolve().parent.parent
doc=(root/'KONZEPT.md').read_text(encoding='utf-8')
minutes=list(map(int,re.findall(r'· (\d+) min',doc)))
assert sum(minutes[:7])==50 and sum(minutes[7:])==20
with zipfile.ZipFile(root/'LUMA-Fallakte.zip') as archive:
    assert archive.testzip() is None
    data={name:archive.read(name) for name in archive.namelist()}
    for name,value in data.items():
        assert value==(root/'fall'/name).read_bytes(),name
assert len(data)==45 and data['Hilfen.html'].count(b'<details>')==30
assert not re.search(rb'\b(grep|get|tools) ',data['Hilfen.html'])
stages=sorted((root/'lehrkraft/etappen').glob('*.zip'))
assert len(stages)==7
for i,(path,ids) in enumerate(zip(stages,[[1],[2,3],[4,5],[6],[7],[8,9],[10]]),1):
    with zipfile.ZipFile(path) as z:
        assert z.testzip() is None
        name=f'Hilfen_{i:02}.html'
        expected={k for k in data if k[:2] in {f'{n:02}' for n in ids}}
        if i==1:
            expected.update(['Logbuch.txt','probe.txt'])
        assert set(z.namelist())==expected|{name}
        assert all(z.read(k)==data[k] for k in expected)
        assert not re.search(rb'\b(grep|get|tools) ',z.read(name))
        assert list(map(int,re.findall(rb'<summary>(\d+)',z.read(name))))==ids
def get(n,file):
    value,=[v for k,v in data.items() if k.startswith(f'{n:02}_') and k.endswith('/'+file)]
    return value
for n in range(1,11):
    assert get(n,'auftrag.txt').startswith(b'LEITSTELLE')
def time(s):
    return datetime.strptime(s,'%H:%M:%S')
lines=get(1,'einsatz.log').decode().splitlines()[2:]
assert len(lines)==423
assert lines==sorted(lines,key=lambda line:time(line[:8]))
assert sum(' WARN ' in line for line in lines)==4
warnings=[l[:8] for l in lines if ' WARN NETZ ' in l]
assert warnings==['08:16:54']
off=next(l[:8] for l in lines if 'LICHT AUS' in l)
assert time(off)-time(warnings[0])==timedelta(seconds=9)
photo=Image.open(io.BytesIO(get(2,'zufahrt_148.jpg')))
exif=photo.getexif()
original=exif.get_ifd(34665)[36867]
assert exif[272]=='WEST-04' and original=='2026:11:12 08:16:40' and exif[306]=='2026:11:12 08:31:22'
other=Image.open(io.BytesIO(get(2,'zufahrt_147.jpg'))).getexif()
assert other[272]=='WEST-03' and other.get_ifd(34665)[36867].endswith('08:15:49')
assert original[-8:]+' INFO WARTUNG ENDE' in lines
assert get(3,'funk.wav').startswith(bytes.fromhex('89504e470d0a1a0a'))
Image.open(io.BytesIO(get(3,'funk.wav'))).verify()
assert get(3,'funk.wav')[29:31].hex()=='c7c0'
telegrams=get(4,'telegramm.txt').decode().splitlines()[2:]
assert len(telegrams)==20 and sum(l.startswith(warnings[0]) for l in telegrams)==3
# Am gesuchten Zeitpunkt haben die drei Gruppen gleich lange, gültige Nachrichten.
simultaneous=[base64.b64decode(l.split()[-1],validate=True) for l in telegrams if l.startswith(warnings[0])]
assert len(set(simultaneous))==3 and {len(s) for s in simultaneous}=={14}
assert all(s.startswith(b'QRWVWURP ') for s in simultaneous)
payload,=[l.split()[-1] for l in telegrams if l.split()[:4]==[warnings[0],'B','41','02/02']]
cipher=base64.b64decode(payload,validate=True)
plain=''.join(' ' if b==32 else chr(65+(b-65-3)%26) for b in cipher)
assert plain=='NOTSTROM FALKE'
img=np.array(Image.open(io.BytesIO(get(5,'monitor.png'))))
other_img=np.array(Image.open(io.BytesIO(get(5,'display.png'))))
assert other_img.shape==img.shape and other_img.dtype==img.dtype
assert b'WEST-01   display.png' in get(5,'kameraring.txt')
assert b'WEST-02   monitor.png' in get(5,'kameraring.txt')
assert img.shape==(540,960) and set(np.unique(img))=={0,1,2,3,7,14,21,28,65535}
assert np.all(np.rint(img[img!=65535] * (1023/65535))==0)
assert img[29,917]==65535 and not np.any(img[40:]==65535)
# Beide Tonwertspreizungen mit nichtlinearen Eingabewerten simulieren.
revealed=np.clip(img.astype(float)/65535 * 255 * (255/28),0,1)
assert np.allclose(revealed, np.asarray(Image.open(root/'lehrkraft/tonwerte.png'))/255, atol=.03)
assert sorted(map(len,re.findall(b"\x01+",(img[180]==28).tobytes())))==[30]+[51]*6
dump=get(6,'speicher.bin')
assert len(dump)==128*1024 and b'Hexdump' in get(6,'handbuch.txt')
def messages(raw):
    return [' '.join(s.decode().split()) for s in re.findall(rb'[ -~]{6,}',raw)]
records=messages(dump)
assert len(records)==89
assert all(line.startswith(off) for line in records if 'LICHT AUS' in line)
# Beim Kopieren aus einem 16-Byte-Hexdump dürfen die äußeren Spalten fehlen.
cropped=bytes(b for i,b in enumerate(dump) if 2<=i%16<=14)
assert [s for s in messages(cropped) if 'ID:' in s]==[s for s in records if 'ID:' in s]
def ids(label):
    return {s.split(' | ')[1] for s in records if label in s}
assert len(ids('STATUS:'))==12
plans=ids('PLAN: NOTSTROM')
targets=ids('ZIEL: KLINIK')
assert (len(plans),len(targets))==(5,4) and len(ids('STATUS: RUHEMODUS'))>=3
key,=plans & targets
assert '08:16:54 | NETZWAECHTER | QUELLE: MESSWERT' in records
last=max(s for s in records if key in s and 'STATUS:' in s)
assert last=='08:17:07 | ID: K8 | STATUS: RUHEMODUS'
ref=get(7,'leitstelle.txt').decode()
manual=get(7,'handbuch.txt').decode()
received=time(re.search(r'(\d\d:\d\d:\d\d) +Profil empfangen',ref)[1])
assert received==time(original[-8:])
assert re.search(warnings[0]+r' +61 %',ref) and '95 %' in ref
prefix=re.search(r'([0-9a-f]{56})\?{8}',ref)[1]
profiles={Path(k).name:v for k,v in data.items() if k.endswith('.cfg')}
assert len(profiles)==6
match,=[name for name,raw in profiles.items() if hashlib.sha256(raw).hexdigest().startswith(prefix)]
digest=hashlib.sha256(profiles[match]).hexdigest()
assert digest in doc and digest.endswith('8cea220b') and match=='sued.cfg'
assert all(digest[-8:].encode() not in v for v in data.values())
assert {n for n,b in profiles.items() if b'TEST=1' in b and b'START_NACH_SEKUNDEN=14' in b}=={'sued.cfg','ost.cfg'}
events=re.findall(r'^\+(\d\d):(\d\d) +(.+)$',manual,re.M)
offsets={label:timedelta(minutes=int(m),seconds=int(s)) for m,s,label in events}
for name,expected in [(match,'08:17:06'),('reserve.cfg','08:17:22')]:
    conf=profiles[name].decode()
    delay=int(re.search(r'START_NACH_SEKUNDEN=(\d+)',conf)[1])
    start=received+timedelta(seconds=delay)
    assert 'TEST=1' in conf and start+offsets['Textkanal öffnen']==time(expected)
    if name==match:
        for label,stamp in [('Lastgrenze erreicht',warnings[0]),('Straßenlicht aus / Klinik versorgen',off),
                            ('Textkanal öffnen',expected),('Ruhemodus',last[:8])]:
            assert start+offsets[label]==time(stamp)
assert '08:17:06' not in doc.split('## Was in dieser Frühschicht')[0]
assert not any('TEXTFENSTER AKTIV' in l for l in lines)
with wave.open(io.BytesIO(get(8,'rueckkanal.wav'))) as f:
    assert (f.getnchannels(),f.getsampwidth(),f.getframerate())==(1,2,44100)
    samples=np.frombuffer(f.readframes(f.getnframes()),dtype='<i2').reshape(80,-1)
    assert np.abs(samples).max()<32767
    amp=np.abs(np.fft.rfft(samples,axis=1))
    digits=[]
    for begin in (4,34,60):
        assert amp[begin,3600//4]>100000 and amp[begin+12,350//4]>100000
        pattern=[''.join('1' if x>100000 else '0' for x in amp[begin+1:begin+12,hz//4]) for hz in range(3000,599,-400)]
        assert [p[:6] for p in pattern]==['100010','110110','101010']+['100010']*4
        digits.append([p[6:] for p in pattern])
    assert digits==[['11111','10001','10001','11111','00001','00001','11111'],
                    ['11111','00001','00010','00100','01000','01000','01000'],
                    ['11111','00001','00001','11111','10000','10000','11111']]
payload=get(9,'beleg.png')
Image.open(io.BytesIO(payload)).verify()
tail=payload.split(bytes.fromhex('49454e44ae426082'))[1]
assert tail.startswith(b'PK\x03\x04')
assert len(payload)-len(tail)==173068
ticket=b'FB-1211-0640'
assert ticket in get(9,'vorgang.txt') and b'08,50      11,75      '+ticket in get(8,'vorgang.txt')
with zipfile.ZipFile(io.BytesIO(tail)) as z:
    assert len(z.namelist())==5 and z.testzip() is None
    assert all(re.search(rb'Fehler +\S+ \S+\n',z.read(n)) for n in z.namelist())
    assert sum(b'PROFIL VERWECHSELT' in z.read(n) for n in z.namelist())==2
    entry,=[z.read(n) for n in z.namelist() if ticket in z.read(n)]
    assert b'PROFIL VERWECHSELT' in entry
    band=int(re.search(rb'Band (\d+)',entry)[1])
channel=re.search(r'M7 +(\w+)',get(10,'archivkarte.txt').decode())[1]
cover=np.array(Image.open(io.BytesIO(get(10,'brueckenbild.png'))))
rows=list(csv.reader(io.StringIO(get(10,'farbwerte.csv').decode()),delimiter=';'))[1:]
course=get(10,'kursheft.txt').decode()
examples=re.findall(r'(\d+) +(un)?gerade +([01]{8}) +([01])',course)
assert len(examples)==4
for value,odd,binary,bit in examples:
    assert int(value)==int(binary,2) and int(value)%2==int(bit)==bool(odd)
assert cover.shape==(24,24,3) and len(rows)==72
found=[]
codes=[]
for number,color,*values in rows:
    raw=list(map(int,values))
    assert raw==cover[int(number)-1,:,['Rot','Grün','Blau'].index(color)].tolist()
    bits=''.join(str(v%2) for v in raw)
    code=int(bits,2).to_bytes(3,'big').decode('ascii')
    codes.append(code[:2])
    if code=='RHQ':
        found.append((int(number),color))
        assert all(f'{bits[i*8:i*8+8]}   {c}' in course for i,c in enumerate(code))
assert len(set(codes))==8 and all(codes.count(c)==9 for c in set(codes))
assert found==[(band,channel)]==[(17,'Rot')]
print(f'OK: {len(data)} Dateien, 7 Etappen, 10 Spuren, {minutes}, Archiv und Arbeitskopien identisch.')
