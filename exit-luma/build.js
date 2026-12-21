// Nur ausgewählte Passagen aus dem Drehbuch und die originalen Beweiskopien ausliefern.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, copyFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { strict as assert } from 'node:assert'
import { gzipSync } from 'node:zlib'
import { createHash } from 'node:crypto'
import { facts, findings } from './lehrkraft/befunde.js'
import { check } from './src/check.js'
import { panorama } from './src/panorama.js'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n')
const write = (file, value) => writeFileSync('dist/' + file, value)
mkdirSync('dist/daten', { recursive: true })
const script = read('KONZEPT.md').replaceAll('\u00b7', '-')
const part = (from, to, source = script) => {
  const start = source.indexOf(from)
  const end = source.indexOf(to, start + from.length)
  assert(start >= 0 && end > start, 'Drehbuch prüfen ab ' + from)
  return source.slice(start + from.length, end).trim()
}
const clean = str => str.replace(/^> ?/gm, '').replaceAll('**', '').replaceAll('`', '').trim()
const code = str => part('```text\n', '\n```', str)
const quotes = str => [...str.matchAll(/^> (.*)$/gm)].map(m => clean(m[1].replace(/^\*\*.*?\*\* — /, '')))
const blocks = script.split(/^### \d+ - /m)
assert.equal(blocks.length, 11)
const scenes = {}
function add(key, type, text, label = '') {
  assert(text && !text.includes('**'), 'Drehbuch prüfen bei ' + key)
  scenes[key] = { type, text, label }
}
// Nur die Antworttabelle der Lehrkraft enthält Klartext. Pro Variante zwei Prüfwerte.
const answers = [...part('### Antwortformate und Prüfung','Großschreibung ignorieren')
  .matchAll(/^\| (\d+) \| [^|]+ \| [^|]+ \| `([^`]+)`/gm)].map(([,id,answer])=>{
    let forms = [answer]
    const variant = (from,to) => { forms = forms.flatMap(v=>[v,v.replace(from,to)]) }
    if (id==='2') variant('WEST-','WEST')
    if (id==='3') variant('DREI','3')
    if (id==='5') { variant('KLINIK','KRANKENHAUS'); variant(' 6 ',' sechs ') }
    if (id==='7') variant('sued','süd')
    if (id==='9') {
      variant(/^\d+/,n=>'0x'+Number(n).toString(16))
      variant(' 17',' BAND 17')
    }
    for (let i=0;i<answer.split(' ').length;i++) {
      if (/^0\d:/.test(answer.split(' ')[i])) {
        forms.push(...forms.map(v=>v.split(' ').map((word,j)=>j===i?word.slice(1):word).join(' ')))
      }
    }
    return forms.map(v=>check(id,v))
  })
assert.equal(answers.length,10)
let serial = 0
const address = key => 'daten/' + createHash('sha256').update(key).digest('hex').slice(0,20) + '.bin'
function fileData(path, name, original = name) {
  const source = 'fall/' + path + original
  const url = address(source)
  serial++
  let buffer = readFileSync(source)
  if (name === 'auftrag.txt') {
    // Die Unterrichtsnotizen gehören nur zur Papierfassung. Terminal, Suche
    // und Download verwenden dieselbe Nachricht aus der Leitstelle.
    const message = read(source).split('\n\nAntwortformat und freiwillige Notizen\n')[0]
    buffer = Buffer.from(message.trimEnd() + '\n')
  }
  write(url, buffer)
  return { name, url, bytes: buffer.length,
    text: /\.(txt|log|cfg|csv)$/.test(name) ? buffer.toString('utf8') : undefined }
}
const folders = readdirSync('fall').filter(f => /^\d\d_/.test(f)).sort()
assert.equal(folders.length, 10)
const archive = [{ folder: 'tutorial', title: 'Verbindungstest', files: [fileData('', 'tutorial.txt', 'probe.txt')],
  hints: ['Was meldet die Verbindung?', 'Lest die Datei mit cat tutorial.txt.'] }]
for (const [i, folder] of folders.entries()) {
  const n = i + 1
  const source = blocks[n]
  const files = []
  for (const name of readdirSync('fall/' + folder).sort()) {
    files.push(fileData(folder + '/', name))
  }
  files.push(...files.splice(files.findIndex(f => f.name === 'auftrag.txt'), 1)) // Auftrag hinter den Beweisen
  assert.equal(files.at(-1).name, 'auftrag.txt')
  const hints = [...source.matchAll(/^- \*\*(?:Denkanstoß|Methodenhinweis)\*\* – (.+)$/gm)].map(m => clean(m[1]))
  assert.equal(hints.length, 2)
  const title = source.split(' - ')[0]
  assert(files.at(-1).text.split('\n')[0].endsWith(title))
  archive.push({ checks:answers[i], findings:findings[n], folder: n === 1 ? '~' : folder.slice(3), files, hints, title })
  const marker = n === 10 ? '**Nach der Eingabe von' : '**Nele**'
  const response = source.slice(source.indexOf(marker)).split('\n\n')[1]
  assert(response.startsWith('> '))
  add('reply' + n, 'nele', quotes(response).join('\n\n'))
}
assert.equal(serial,43)
const names = archive.flatMap(a=>a.files.map(f=>f.name))
for (const [i,a] of archive.entries()) for (const f of a.files) {
  f.download = names.indexOf(f.name)===names.lastIndexOf(f.name) ? f.name : String(i).padStart(2,'0')+'_'+f.name
}
const after = (n, marker) => blocks[n].slice(blocks[n].indexOf(marker) + marker.length)
add('tin', 'nele', quotes(after(3, '**Sobald Foto'))[0])
const memory = after(5, '**Sobald Funkwort')
add('memory', 'nele', quotes(memory).join('\n\n'))
add('backup', 'data', code(memory))
const meter = after(6, '**Nele**')
add('meter', 'data', code(meter))
add('question', 'nele', quotes(meter.split('```')[2]).join('\n\n'))
const math = after(7, '**Nele**')
add('clocks', 'data', code(math))
add('call', 'nele', quotes(math.split('####')[0]).slice(1).join('\n\n'))
const radio = part('**Zurück in der Leitstelle**', '```text', math)
add('ben', 'radio', quotes(radio)[0], 'Ben - Radio Falkenbrück')
add('mouse', 'nele', quotes(radio)[1])
add('window', 'story', radio.split('\n\n').at(-1), 'Zurück in der Leitstelle')
add('extra', 'nele', quotes(after(7, '## Nachspiel')).join('\n\n'), 'Nachtrag der Frühschicht')
add('cellar', 'nele', quotes(after(9, '**Sobald Kennung')).join('\n\n'))
const tape = after(10, '**Nach der Eingabe von')
add('tape', 'data', code(tape))
add('period', 'nele', quotes(tape)[1])
const phone = part('#### Abspann - Ein Anruf nach acht Jahren', '*Die Verbindung zum Archiv', tape).split('\n\n')
assert.equal(phone.length, 8)
add('phone', 'story', phone.slice(0, 4).join('\n\n'), 'Ein Anruf nach acht Jahren')
add('answer', 'story', phone.slice(4,6).join('\n\n'), 'Ein Anruf nach acht Jahren')
add('tilt', 'story', phone.slice(6).join('\n\n'), 'Ein Anruf nach acht Jahren')
const bensNote = part('### Bens Notizzettel für die Sendung', '### Die letzten').replace(/^> /gm, '').replace(/ +$/gm, '')
const logTip = quotes(part('## Ermittlungslogbuch', 'Alle Einträge sind freiwillig.'))[0]
assert(logTip.startsWith('„Wenn Ben'))

const opening = part('die dunkle Konsole der Leitstelle.*', '*Hier übernehmen')
const paras = opening.split('\n\n')
assert.equal(paras.length, 22)
const prologue = [
  {text: paras[0], label: 'Falkenbrück - Donnerstag, 12. November 2026'},
  {text: paras.slice(1,5).join('\n\n')},
  {text: paras[5], blackout: true},
  {text: clean(paras.slice(6,11).join('\n\n'))},
  {text: code(paras[11]), signal: true},
  {text: paras[12]},
  {text: code(paras[13]), signal: true, warning: true},
  {text: paras.slice(14,16).join('\n\n')},
  {text: clean(paras[18]), label: clean(paras[17]), type: 'radio'},
  {text: clean(paras[21]), label: clean(paras[19]), header: code(paras[20]), type: 'nele'}
]
assert(prologue.at(-1).text.endsWith('aus dem Kopf.'))
// Die Browser-Startseite erhält nur Prolog, Übung und erste Spur.
const packages = {}
function pack(key, sceneKeys, dirs=[]) {
  const url=address('etappe/'+key)
  const subset=(obj,keys)=>Object.fromEntries(keys.map(k=>{
    assert(obj[k], 'Fehlender Inhalt '+k)
    return [k,obj[k]]
  }))
  const data={key, scenes:subset(scenes,sceneKeys),archive:subset(archive,dirs),
    facts:facts[key]?{[key]:facts[key]}:{}}
  packages[key]=url
  write(url,gzipSync(JSON.stringify(data)))
}
pack(1,['reply1'],[2,3])
for (const id of [2,3,4,5,7,8,9]) pack(id,['reply'+id])
pack('pair2',['tin'],[4,5])
pack('pair4',['memory','backup'],[6])
pack(6,['reply6','meter','question'],[7])
pack('radio',['clocks','call','ben','mouse','window'])
pack('extra',['extra'],[8,9])
pack('pair8',['cellar'],[10])
pack(10,['reply10','tape','period','phone','answer','tilt'])
write('archiv.js', Object.entries({ archive:archive.slice(0,2), scenes:{}, facts:{}, packages, prologue, bensNote, logTip })
  .map(([key, data]) => 'export const ' + key + ' = ' + JSON.stringify(data, null, 2)).join('\n'))
for (const name of ['app.js', 'game.js', 'check.js', 'etappen.js', 'style.css', 'bruecke.svg', 'favicon.svg']) copyFileSync('src/' + name, 'dist/' + name)
write('index.html', read('src/index.html').replace('<!-- Panorama -->', () => panorama(read('src/panorama.svg'))))
console.log('dist/ fertig - ' + serial + ' Downloads')
