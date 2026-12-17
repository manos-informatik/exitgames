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
assert len(data)==36 and data['Hilfen.html'].count(b'<details>')==30
def get(n,file):
    value,=[v for k,v in data.items() if k.startswith(f'{n:02}_') and k.endswith('/'+file)]
    return value
for n in range(1,11):
    assert get(n,'auftrag.txt').startswith(b'LEITSTELLE')
def time(s):
    return datetime.strptime(s,'%H:%M:%S')
lines=get(1,'einsatz.log').decode().splitlines()[2:]
assert len(lines)==281
assert lines==sorted(lines,key=lambda line:time(line[:8]))
assert not any(' WARN ' in line for line in lines[:80]+lines[-80:])
warnings=[l[:8] for l in lines if ' WARN ' in l]
assert warnings==['08:16:54','08:17:04']
off=next(l[:8] for l in lines if 'LICHT AUS' in l)
assert time(off)-time(warnings[0])==timedelta(seconds=9)
photo=Image.open(io.BytesIO(get(2,'zufahrt.jpg')))
exif=photo.getexif()
original=exif.get_ifd(34665)[36867]
assert exif[272]=='WEST-04' and original=='2026:11:12 08:16:40' and exif[306]!=original
assert original[-8:]+' INFO WARTUNG ENDE' in lines
assert get(3,'funk.wav').startswith(bytes.fromhex('89504e470d0a1a0a'))
Image.open(io.BytesIO(get(3,'funk.wav'))).verify()
cipher=base64.b64decode(get(4,'telegramm.txt').strip(),validate=True)
word=''.join(chr(65+(b-65-3)%26) for b in cipher)
assert word=='NOTSTROM'
img=np.array(Image.open(io.BytesIO(get(5,'monitor.png'))))
assert img.shape==(540,960) and set(np.unique(img))=={0,7,14,21,28,65535}
assert np.all(np.rint(img[img!=65535] * (1023/65535))==0)
assert img[29,917]==65535 and not np.any(img[40:]==65535)
# Beide Tonwertspreizungen mit nichtlinearen Eingabewerten simulieren.
revealed=np.clip(img.astype(float)/65535 * 255 * (255/28),0,1)
assert np.allclose(revealed, np.asarray(Image.open(root/'lehrkraft/tonwerte.png'))/255, atol=.03)
assert sorted(map(len,re.findall(b"\x01+",(img[180]==28).tobytes())))==[30]+[51]*6
dump=get(6,'speicher.bin')
assert len(dump)==4096 and b'Hexdump' in get(6,'handbuch.txt')
def messages(raw):
    return [' '.join(s.decode().split()) for s in re.findall(rb'[ -~]{6,}',raw)]
records=messages(dump)
assert len(records)==10
# Der gemeldete Lesefehler lässt drei Bytes pro Zeilenwechsel aus.
cropped=bytes(b for i,b in enumerate(dump) if 2<=i%16<=14)
assert messages(cropped)==records
plan,=[s for s in records if f'PLAN: {word} | ZIEL: KLINIK' in s]
key=plan.split(' | ')[1]
last=max(s for s in records if key in s and 'STATUS:' in s)
assert last=='08:17:07 | ID: K8 | STATUS: RUHEMODUS'
ref=get(7,'leitstelle.txt').decode()
manual=get(7,'handbuch.txt').decode()
received=time(re.search(r'(\d\d:\d\d:\d\d) +Profil empfangen',ref)[1])
assert received==time(original[-8:])
assert re.search(warnings[0]+r' +61 %',ref) and '95 %' in ref
digest=re.search('[0-9a-f]{64}',ref)[0]
assert digest in doc
profiles={name:get(7,name) for name in ['nord.cfg','sued.cfg','reserve.cfg']}
match,=[name for name,raw in profiles.items() if hashlib.sha256(raw).hexdigest()==digest]
assert match=='sued.cfg' and b'TEST=0' in profiles['nord.cfg']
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
assert '08:17:06 INFO TEXTFENSTER AKTIV' in lines
with wave.open(io.BytesIO(get(8,'rueckkanal.wav'))) as f:
    assert (f.getnchannels(),f.getsampwidth(),f.getframerate())==(1,2,44100)
    samples=np.frombuffer(f.readframes(f.getnframes()),dtype='<i2').reshape(13,-1)
    assert np.abs(samples).max()<32767
    amp=np.abs(np.fft.rfft(samples,axis=1))
    pattern=[''.join('1' if x>100000 else '0' for x in amp[1:-1,hz//4]) for hz in range(3000,599,-400)]
    assert pattern==['10001011111','11011000001','10101000010','10001000100']+['10001001000']*3,pattern
payload=get(9,'beleg.png')
Image.open(io.BytesIO(payload)).verify()
tail=payload.split(bytes.fromhex('49454e44ae426082'))[1]
assert tail.startswith(b'PK\x03\x04')
ticket=get(9,'vorgang.txt').split()[0]
assert ticket==get(8,'vorgang.txt').split()[0]
with zipfile.ZipFile(io.BytesIO(tail)) as z:
    assert len(z.namelist())==2 and z.testzip() is None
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
assert cover.shape==(24,16,3) and len(rows)==72
found=[]
for number,color,*values in rows:
    raw=list(map(int,values))
    assert raw==cover[int(number)-1,:,['Rot','Grün','Blau'].index(color)].tolist()
    bits=''.join(str(v%2) for v in raw)
    if int(bits,2).to_bytes(2,'big')==b'RH':
        found.append((int(number),color))
        assert all(f'{b}   {c}' in course for b,c in zip([bits[:8],bits[8:]],'RH'))
assert found==[(band,channel)]==[(17,'Rot')]
print(f'OK: {len(data)} Dateien, 10 Spuren, {minutes}, Archiv und Arbeitskopien identisch.')
