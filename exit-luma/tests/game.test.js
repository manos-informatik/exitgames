import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { archive, scenes, prologue, packages } from '../dist/archiv.js'
import { newGame, initial, validSave, run, pending, open, unlocked, complete, suggestions, logbook, tasks, path } from '../dist/game.js'
import { routes, solutions, wrong } from './cases.js'

const text = (g,cmd)=>run(g,cmd).map(x=>x.text).join('\n')
const folder = id => archive[id].folder
const play = (g,id) => {
  run(g,'cd '+folder(id))
  const result = run(g,'solve '+solutions[id][0])
  while (pending(g)) result.push(...run(g,''))
  return result
}
const roundTrip = g => {
  const saved = JSON.parse(JSON.stringify({...initial(),game:g}))
  assert(validSave(saved))
  return saved.game
}

test('Aufträge, Hinweise, Dateiinhalt und Veröffentlichungsumfang',()=>{
  assert.equal(archive.flatMap(a=>a.files).length,43)
  assert.equal(prologue.length,10)
  assert.doesNotMatch(JSON.stringify(prologue),/08:17:06/)
  assert.match(prologue[4].text,/08:17 +Nele/)
  assert.match(prologue[6].text,/08:17:07/)
  assert.deepEqual(readdirSync('dist/daten').sort(),[...archive.flatMap(a=>a.files.map(f=>f.url)),...Object.values(packages)].map(f=>f.slice(6)).sort())
  assert.equal(new Set(archive.flatMap(a=>a.files.map(f=>f.download))).size,43)
  assert.deepEqual(readdirSync('dist').sort(),['app.js','archiv.js','bruecke.svg','check.js','daten','etappen.js','favicon.svg','game.js','index.html','style.css'])
  for (const file of ['app.js','archiv.js','check.js','etappen.js','favicon.svg','game.js','index.html','style.css']) {
    assert.doesNotMatch(readFileSync('dist/'+file,'utf8'),/\u00b7|Antwortformat|freiwillig|Ruth Hansen|8cea220b|08:17:06|NOTSTROM|WEST-04|K8 RUHEMODUS|173068/i)
  }
  const dirs = readdirSync('fall').filter(f=>/^\d\d_/.test(f)).sort()
  for (const [id,a] of archive.entries()) {
    const dir = id ? 'fall/'+dirs[id-1]+'/' : 'fall/'
    if (id) {
      assert.deepEqual(a.files.map(f=>f.name).sort(),readdirSync(dir).sort())
      assert.equal(a.hints.length,2)
      assert.equal(a.folder,id===1?'~':dirs[id-1].slice(3))
    }
    const g = newGame(id)
    assert.equal(text(g,'pwd'),path(id))
    if (!id) run(g,'cd probe')
    for (const {name,url} of a.files) {
      const original = readFileSync(dir+(id ? name : 'probe.txt'))
      let expected = original
      if (name === 'auftrag.txt') {
        const message = original.toString().split(/\r?\n\r?\nAntwortformat /)[0]
        assert(message.includes('NELE VOGT') && message.length > 150)
        expected = Buffer.from(message.replaceAll('\r\n','\n')+'\n')
        assert.match(text(g,'grep Antwortformat auftrag.txt'),/Keine Treffer/)
        assert.doesNotMatch(text(g,'cat auftrag.txt'),/Logbuch|Notizen|Wenn ihr mögt|Fürs Logbuch|Uhrzeit mit Sekunden/)
      }
      assert.deepEqual(readFileSync('dist/'+url),expected)
      assert.equal(run(g,'get '+name)[0].value.url,url)
      if (/\.(txt|log|cfg|csv)$/.test(name)) {
        assert.equal(text(g,'cat '+name),expected.toString('utf8'))
      } else {
        for (const cmd of ['cat ','grep Bild ']) assert(text(g,cmd+name).includes('get '+name))
      }
    }
  }
  const content = readFileSync('dist/archiv.js','utf8')
  for (const hidden of ['Mögliche Fassung','Lehrkraft','Material.','Denkanstoß**','Befundkarte','Sämtliche','Die Teams','In Falkenbrück ist heute Morgen eine Übung']) assert(!content.includes(hidden))
})

test('Shell - Suche, Pfade, unzulässige Eingaben und Vervollständigung',()=>{
  const g = newGame()
  assert.equal(text(g,'grep wArN einsatz.log'),'08:15:18 WARN PARK BATTERIE SCHWACH\n08:15:54 WARN HAFEN FUNKPAKET UNVOLLSTAENDIG\n08:16:54 WARN NETZ LASTGRENZE\n08:17:04 WARN VERBINDUNG INSTABIL')
  assert.match(text(g,'grep .* einsatz.log'),/Keine Treffer/)
  assert.match(text(g,'grep frühschicht einsatz.log'),/Frühschicht/)
  assert.match(text(g,'help'),/LINUX[\s\S]*SPIEL/)
  assert.match(text(g,'help get'),/get DATEI/)
  assert.match(text(g,'tools'),/hexedit[\s\S]*cyberchef[\s\S]*jimpl[\s\S]*GIMP[\s\S]*Audacity[\s\S]*Explorer[\s\S]*7-Zip/)
  assert.match(text(g,'tools jimpl'),/nur das fiktive Foto/)
  for (const cmd of ['__proto__','constructor','tools toString','cd /','pwd ..','grep','cat','hint 3','unknown','cat ../tutorial.txt','solve','bericht','nachtrag','ls kamera','cd kamera','log 2']) {
    assert.equal(run(g,cmd)[0].type,'warn',cmd)
  }
  assert.deepEqual(g,newGame())
  assert.deepEqual(suggestions(g,'c'),['cd','cat','clear'])
  assert.deepEqual(suggestions(g,'grep WARN ein'),['einsatz.log'])
  assert.deepEqual(suggestions(g,'solve 0'),[])
  assert.deepEqual(suggestions(g,'cat a'),['auftrag.txt'])
  assert.deepEqual(suggestions(g,'cd k'),[])
  run(g,'cd ..')
  assert.equal(g.dir,1)
  play(g,1)
  assert.deepEqual(suggestions(g,'cd k'),['kamera'])
  assert.match(text(g,'ls'),/kamera\/  -  offen/)
  run(g,'cd funk')
  run(g,'cd kamera')
  assert.equal(g.dir,2)
  assert.deepEqual(suggestions(g,'cat '),['standorte.txt','zufahrt_147.jpg','zufahrt_148.jpg','auftrag.txt'])
  assert.equal(text(g,'cat formate.txt'),text(g,'get /'))
  run(g,'cd ~')
  assert.equal(g.dir,1)
})

test('Tutorial ist isoliert',()=>{
  const g = newGame(0)
  assert.equal(text(g,'pwd'),'~/tutorial')
  assert.match(logbook(g),/Tutorial\ntutorial.txt/)
  assert.equal(text(g,'ls'),'probe/')
  assert.deepEqual(suggestions(g,'cd p'),['probe'])
  run(g,'cd probe')
  assert.equal(text(g,'pwd'),'~/tutorial/probe')
  assert.equal(text(g,'grep steht tutorial.txt'),'Verbindung steht')
  assert.deepEqual(suggestions(g,'cat t'),['tutorial.txt'])
  assert.equal(text(g,'ls'),'tutorial.txt')
  assert.equal(text(g,'cat tutorial.txt').trim(),'Verbindung steht')
  assert.equal(text(g,'hint 1'),'Was meldet die Verbindung?')
  assert.match(text(g,'hint 2'),/cat tutorial.txt/)
  for (const cmd of ['cd kamera','solve 08:16:54','nachtrag','status','reset','cat einsatz.log']) assert.equal(run(g,cmd)[0].type,'warn')
  run(g,'cd ..')
  assert.equal(text(g,'ls'),'probe/')
  assert.deepEqual(g,{...newGame(0),practiceFolder:false})
})

for (const [i,route] of routes.entries()) test('Spielweg '+route.join(' → '),()=>{
  let g = newGame()
  const emitted = []
  for (const [step,id] of route.entries()) {
    const last = [1,3,3,5,5,6,7,9,9,10][step]
    const allowed = Array.from({length:last},(_,i)=>i+1)
    assert.deepEqual(unlocked(g),allowed)
    assert(open(g).length <= 2 && open(g).includes(id))
    assert.equal(complete(g),step>=7)
    run(g,'cd ~')
    const before = structuredClone(g)
    const listed = text(g,'ls')
    const read = text(g,'status')
    const dump = logbook(g)
    const choices = suggestions(g,'cd ')
    for (const n of allowed.slice(1)) {
      assert(choices.includes(folder(n)))
      assert(listed.includes(folder(n)+'/  -  '+(g.solved.includes(n)?'gelöst':'offen')))
    }
    for (let n=last+1;n<=10;n++) {
      const a = archive[n]
      assert(!choices.includes(a.folder))
      assert(!listed.includes(a.folder+'/'))
      assert(!read.includes(a.title))
      assert(!dump.includes(a.title))
      assert(!read.includes(a.hints[0]))
      for (const cmd of ['cd '+a.folder, 'cat '+a.folder+'/auftrag.txt', 'get '+a.folder+'/auftrag.txt']) {
        assert.deepEqual(run(g,cmd),run(g,'cd nirgendwo'))
      }
      assert.equal(run(g,'hint '+n+' 1')[0].type,'warn')
      assert.equal(run(g,'solve '+solutions[n][0])[0].type,g.solved.includes(1)?'info':'warn')
    }
    if (last<10) assert(!read.includes('Ruth Hansen'))
    if (last<9) assert(!read.includes('Hecktür geht übrigens'))
    if (step < 7) for (const cmd of ['nachtrag','bericht']) assert.equal(run(g,cmd)[0].type,'warn')
    assert.deepEqual(g,before)
    run(g,'cd '+folder(id))
    assert.equal(g.dir,id)
    const original = structuredClone(g)
    for (const n of [2,1,1,2]) assert.equal(text(g,'hint '+n),archive[id].hints[n-1])
    assert(text(g,'solve').includes(tasks[id][1]))
    for (const error of [...wrong[id],solutions[id][0]+' x']) assert.equal(run(g,'solve '+error)[0].type,'warn',error)
    assert.deepEqual(g,original)
    for (const solution of solutions[id]) {
      const copy = roundTrip(g)
      const events = run(copy,'   SoLvE    '+solution.toLowerCase().replaceAll(' ','    ')+'  ')
      assert.equal(events[0],scenes['reply'+id],solution)
      assert.equal(copy.solved.at(-1),id)
    }
    const out = run(g,'solve '+solutions[id].at(-1))
    assert.equal(out[0],scenes['reply'+id])
    if ([1,3,7].includes(step)) assert.deepEqual(out.filter(e=>e.type==='nele'),[scenes['reply'+id]])
    if (id===7) {
      assert(!complete(g))
      assert.doesNotMatch(text(g,'status'),/Die Nachricht erschien drei Sekunden danach/)
      assert.equal(run(g,'nachtrag')[0].type,'warn')
      assert.equal(run(roundTrip(g),'bericht')[0].action,'edit')
      out.push(...run(g,'sendung'))
    }
    while (pending(g)) {
      g = roundTrip(g)
      const saved = structuredClone(g)
      run(g,'solve '+solutions[id][0])
      assert.deepEqual(g,saved)
      out.push(...run(g,''))
    }
    emitted.push(...out)
    assert.equal(g.dir,id)
    const solved = roundTrip(g)
    assert.equal(text(g,'solve '+solutions[id][0]),'Bereits gelöst')
    assert.deepEqual(g,solved)
    if (id === 7) {
      assert.deepEqual(open(g),[])
      assert.equal(g.extra,false)
      assert.equal(g.seen.at(-1),'window')
      for (const message of [out.at(-1).text,text(g,'bilanz'),text(g,'status')]) {
        assert.match(message,/Küche geschrieben.*\n.*drei weitere Rätsel.*nachtrag.*Enter/)
      }
      assert(!text(g,'status').includes('Hecktür geht übrigens'))
      assert(!suggestions(g,'cd ').includes('belege'))
      assert.equal(run(g,'cd rueckkanal')[0].type,'warn')
      g = roundTrip(g)
      emitted.push(...run(g,'nachtrag'))
    }
    if (g.extra) {
      assert.doesNotMatch(text(g,'bilanz'),/drei weitere Rätsel/)
      const snap = roundTrip(g)
      emitted.push(...run(g,'nachtrag'))
      assert.deepEqual(g,snap)
    }
  }
  assert.equal(g.seen.length,Object.keys(scenes).length)
  for (const [key,scene] of Object.entries(scenes)) assert.equal(emitted.filter(e=>e===scene).length,1,key)
  assert.deepEqual(g.seen.slice(-6),['reply10','tape','period','phone','answer','tilt'])
  assert.deepEqual(g.solved,route)
  assert(!logbook(g).includes('Ruth Hansen'))
  assert.match(text(g,'status'),/Ruth Hansen/)
  assert(run(g,'status').some(e => e.label === 'Ein Anruf nach acht Jahren'))
  assert.match(text(g,'status'),/Keksdose/)
})

test('Lokale Entwürfe, Exportgrenzen und Version',()=>{
  const g = newGame()
  play(g,1)
  play(g,3)
  g.team = 'Käuze'
  g.notes[3] = ['Öffnen\nZweite Zeile','<img>','Was heißt das?']
  assert.deepEqual(g,roundTrip(g))
  const dump=logbook(g)
  assert.doesNotMatch(dump,/\u00b7/)
  for (const expected of [g.team,...g.notes[3],'Spur 02','Spur 03','funk.wav','gelöst','offen']) assert(dump.includes(expected))
  for (const hidden of ['auftrag.txt','solve','Spur 04','DREI','08:16:54','NELE']) assert(!dump.includes(hidden))
  for (const invalid of [null,{}, {version:10}, {...initial(),game:{...g,dir:9}}, {...initial(),game:{...g,solved:[7]}}]) assert.equal(validSave(invalid),false)
})

test('Bedienhilfen verraten keine gesperrten Namen, Notizen wechseln den Ordner nicht',()=>{
  const g = newGame()
  assert.match(text(g,'cat auftrg.txt'),/auftrag.txt/)
  assert.match(text(g,'hlep'),/help/)
  assert.match(text(g,'12:34:56'),/solve/)
  assert.match(text(g,'solve 12:34'),/Sekunden/)
  assert.match(text(g,'bedienung'),/Strg \+ J/)
  assert.doesNotMatch(text(g,'akte'),/Spur 02|Metadaten|Zeitstempel/)
  assert.equal(run(g,'bilanz')[0].type,'warn')
  assert.equal(run(g,'log 02')[0].type,'warn')
  play(g,1)
  run(g,'cd kamera/')
  assert.equal(g.dir,2)
  assert.match(text(g,'solve NORD-01'),/Kamerakennung/)
  assert.match(text(g,'akte'),/Zeitstempel/)
  assert.doesNotMatch(text(g,'akte'),/Spur 04|Dateisignaturen/)
  assert.equal(run(g,'log 01')[0].action,'edit')
  assert.equal(roundTrip(g).noteId,1)
  assert.equal(g.dir,2)
  assert(!validSave({...initial(),game:{...g,noteId:4}}))
  assert(!validSave({...initial(),game:g,large:'ja'}))
})

test('Tutorial unterstützt solve ohne eine Fallspur freizugeben',()=>{
  const g = newGame(0)
  assert.equal(run(g,'solve bereit')[0].type,'warn')
  assert.equal(run(g,'solve steht')[0].type,'success')
  assert.deepEqual(g,newGame(0))
})

test('Spur 06 führt zum Hexdump und lässt die Auswertung offen',()=>{
  const g = newGame(6)
  const brief = text(g,'cat auftrag.txt')
  const manual = text(g,'cat handbuch.txt')
  assert.match(brief,/Hexdump[\s\S]*handbuch.txt/)
  assert.match(manual,/Hexdump[\s\S]*ASCII/)
  assert.doesNotMatch(manual,/PLAN|ZIEL|STATUS|K8|NOTSTROM|KLINIK|RUHEMODUS/)
  assert.doesNotMatch(brief+manual+text(g,'hint 1'),/CyberChef|Strings|K8|RUHEMODUS/i)
  assert.match(text(g,'hint 2'),/get speicher.bin.*tools cyberchef.*Strings/)
  assert.match(text(g,'cat speicher.bin'),/get speicher.bin/)
})

test('Spur 07 verbindet den Widerspruch am Messpunkt mit Wartung und Küchenzeile',()=>{
  const g = newGame(7)
  const brief = text(g,'cat auftrag.txt')
  const receipt = text(g,'cat leitstelle.txt')
  const manual = text(g,'cat handbuch.txt')
  assert.match(scenes.question.text,/QUELLE[\s\S]*Wartungswagen/)
  assert.match(prologue[3].text,/Meldungsfenster[\s\S]*Stadt-KI[\s\S]*Übungsleitung/)
  assert.match(brief,/Konfigurationsdatei[\s\S]*\.cfg[\s\S]*leitstelle\.txt[\s\S]*Prüfsumme/)
  assert.match(brief,/Textkanal der Übung[\s\S]*Meldungsfenster[\s\S]*Küche[\s\S]*handbuch\.txt/)
  assert.match(manual,/Textdatei[\s\S]*cat DATEINAME[\s\S]*TON=1[\s\S]*SHA-256[\s\S]*Fingerabdruck/)
  assert.match(manual,/TEXTKANAL=1[\s\S]*Meldungsfenster/)
  assert.match(receipt,/08:16:40[\s\S]*SHA-256[\s\S]*[0-9a-f]{56}\?{8}/)
  assert.match(manual,/TEST=0[\s\S]*TEST=1[\s\S]*START_NACH_SEKUNDEN[\s\S]*\+00:12 +Textkanal/)
  assert.doesNotMatch(brief+receipt+manual+text(g,'hint 1'),/sued\.cfg|08:17:06|CyberChef/i)
  assert.match(text(g,'hint 2'),/tools cyberchef.*SHA2.*256 Bit.*56 lesbaren Zeichen/)
  assert.match(scenes.clocks.text,/08:16:54[\s\S]*08:17:03[\s\S]*08:17:06[\s\S]*08:17:07/)
})

test('Spur 10 lässt sich mit Archivkarte und Kursheft ohne Hilfen entschlüsseln',()=>{
  const g = newGame(10)
  const brief = text(g,'cat auftrag.txt')
  const card = text(g,'cat archivkarte.txt')
  const course = text(g,'cat kursheft.txt')
  for (const name of ['archivkarte.txt','kursheft.txt','brueckenbild.png','farbwerte.csv']) {
    assert.ok(brief.includes(name))
  }
  assert.match(card,/M7 +Rot/)
  assert.match(course,/letzte Bit[\s\S]*gerade +[01]{7}0 +0[\s\S]*ungerade +[01]{7}1 +1/)
  const row = text(g,'grep 17;Rot farbwerte.csv')
  const bits = row.split(';').slice(2).map(n=>Number(n)%2).join('')
  assert.equal(bits.length,24)
  const initials = bits.match(/.{8}/g).map(b=>course.match(new RegExp(b+' +([A-Z])'))[1]).join('')
  assert.ok(solutions[10].includes(initials.slice(0,2)+' '+initials[2]))
  const first = text(g,'hint 1')
  assert.match(first,/archivkarte\.txt.*Spur 08.*Spur 09/)
  assert.doesNotMatch(first,/Zettel|Rot|ungerade/)
  assert.doesNotMatch(brief+card+course+first+text(g,'hint 2'),/\bRH\b|Ruth Hansen/)
})

test('Zeitlinie enthält nur ermittelte Daten, deutsche Hilfe bleibt freiwillig',()=>{
  const g = newGame()
  assert.match(text(g,'zeitlinie'),/Noch keine/)
  assert.equal(text(g,'hilfe 1'),text(g,'hint 1'))
  play(g,1)
  assert.doesNotMatch(text(g,'zeitlinie'),/WEST-04|08:17:06/)
  play(g,2)
  assert.match(text(g,'zeitlinie'),/08:16:40.*WEST-04[\s\S]*08:16:54[\s\S]*08:17:03/)
})
