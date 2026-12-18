import { needed, prepare } from './etappen.js'
import { archive, scenes, prologue, bensNote, logTip } from './archiv.js'
import { newGame, prerequisites, initial, validSave, run, pending, suggestions, number, names, open,
  complete, summary, tasks, investigations, path, unlocked, examples, lessons, stateLabel, warn, fields, logbook, normalize } from './game.js'

const $ = id => document.getElementById(id)
const body = document.body
const input = $('command')
const side = $('side')
const scroll = $('scroll')
const history = $('history')
const key = 'luma:' + new URL('.', location.href).pathname
const effectPreference = matchMedia('(prefers-reduced-motion: reduce)')
let save = initial()
let incompatible = false
let memoryOnly = false
let game = null
let tutorialSettings
let practice = new Set()
let latestCopy = ''
let failures = {}
let audio
const rail = $('rail')
const steps = [
  ['cd probe','Wechselt mit cd in den Ordner probe.'],
  ['ls','Listet die Dateien im Übungsordner auf.'],
  ['cat tutorial.txt','Lest den Inhalt der Textdatei.'],
  ['grep steht tutorial.txt','Sucht nach einer Zeile mit steht.'],
  ['get tutorial.txt','Ladet eine Kopie herunter. Schaut im Downloadordner nach.'],
  ['tools','Zeigt die Auswahl. Übt mit tools hexedit den Tabwechsel. Zieht tutorial.txt ins Werkzeug. Strg + Tab führt zurück.'],
  ['solve bereit','Testet absichtlich eine falsche Antwort. Ihr verliert nichts.'],
  ['solve WORT','Was meldet die Verbindung? Ersetzt WORT durch das zweite Wort der Datei.']
]
function practiceStep(index) {
  if (practice.has(index)) return
  practice.add(index)
  if (practice.size === steps.length) {
    print({type:'success',text:'✓ Tutorial abgeschlossen. Mit start geht es in den Fall. Esc führt zum Startbildschirm.'})
    chime()
  } else {
    const [cmd,tip] = steps.find((_,i)=>!practice.has(i))
    print({type:'success',text:'✓ ' + ['Ordner gewechselt','Dateien aufgelistet','Datei gelesen','Zeile gefunden','Download angefordert','Werkzeuge gefunden','Fehlversuch ausprobiert','Antwort angenommen'][index] +
      '.  Weiter mit ' + cmd + '\n' + tip})
  }
}
function chime() {
  if (!settings().sound || !window.AudioContext) return
  try {
    audio ??= new AudioContext()
    audio.resume().catch(()=>{})
    const t = audio.currentTime
    for (const [delay,hz] of [[0,523],[.1,784]]) {
      const osc = audio.createOscillator(), gain = audio.createGain()
      osc.frequency.value = hz
      gain.gain.setValueAtTime(0,t+delay)
      gain.gain.linearRampToValueAtTime(.055,t+delay+.015)
      gain.gain.exponentialRampToValueAtTime(.0001,t+delay+.28)
      osc.connect(gain).connect(audio.destination)
      osc.start(t+delay)
      osc.stop(t+delay+.3)
    }
  } catch { /* Die visuelle Bestätigung bleibt auch ohne Audio verfügbar. */ }
}
let reading = -1
let confirming = false
let session = []
let cursor = 0
let draft = ''
let generation = 0
let prologueScroll = 0
let lastOutput
let archiveStart = performance.now()
const home = () => !game
const tutorial = () => game?.dir === 0
const escapeAction = () => tutorial() ? 'Tutorial beenden' : 'Zum Terminal'
const settings = () => tutorial() ? tutorialSettings : save
const effects = () => settings().effects && !effectPreference.matches
const inScene = () => !!game && !!pending(game)

function storageNotice() {
  $('notice').hidden = !memoryOnly && !incompatible
  $('notice').textContent = incompatible ?
    'Unbekanntes Speicherformat. Die Daten bleiben erhalten. Mit reset könnt ihr sie nach Bestätigung löschen.' :
    'Lokaler Speicher nicht verfügbar. Änderungen gehen beim Neuladen verloren. Sichert eure Notizen mit export.'
}
function restore() {
  try {
    const data = localStorage.getItem(key)
    if (data !== null) {
      try {
        const candidate = JSON.parse(data)
        // Die Reihenfolge der alten Szenen bleibt erhalten. Vor "clocks" liegt
        // jetzt die Redaktionspause, spätere Spielstände haben sie schon passiert.
        if (candidate?.version === 1) {
          if (candidate.game) candidate.game.broadcast = candidate.game.seen.includes('clocks')
          candidate.version = 2
        }
        if (!validSave(candidate)) throw Error()
        save = candidate
      } catch { incompatible = true }
    }
  } catch { memoryOnly = true }
  storageNotice()
}
function persist() {
  if (incompatible || memoryOnly || tutorial()) return
  try { localStorage.setItem(key, JSON.stringify(save)) }
  catch {
    memoryOnly = true
    storageNotice()
  }
}
function reset() {
  try {
    localStorage.removeItem(key)
    memoryOnly = false
  } catch { memoryOnly = true }
  incompatible = false
  save = initial()
  storageNotice()
  $('editor').replaceChildren()
  changeMode(null)
}

function el(tag, cls, text) {
  const node = document.createElement(tag)
  if (cls) node.className = cls
  if (text !== undefined) node.textContent = text
  return node
}
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  const use = document.createElementNS(svg.namespaceURI, 'use')
  svg.setAttribute('class','icon')
  svg.setAttribute('aria-hidden','true')
  use.setAttribute('href','#'+name)
  svg.append(use)
  return svg
}
function section(title, symbol, rows, keys = false) {
  const group = el('section')
  const head = el('h2','tag',title)
  if (symbol) head.prepend(icon(symbol))
  group.append(head)
  if (rows?.length) {
    const list = el('dl',keys ? 'keys' : '')
    for (const [label, text] of rows) {
      const dt = el('dt')
      if (keys) for (const part of label.split(' ')) dt.append(el('kbd','',part))
      else dt.append(el('code','',label))
      list.append(dt,el('dd','',text))
    }
    group.append(list)
  }
  side.append(group)
  return group
}

function track(branches = false) {
  const box = el('div',branches ? 'branch' : 'track')
  const stages = [[1],[2,3],[4,5],[6],[7]]
  if (game.extra) stages.push([8,9],[10])
  const ids = (game.extra && !branches ? stages.slice(5) : stages).flat()
  const count = ids.filter(id=>game.solved.includes(id)).length
  box.append(el('div','tag',(game.extra && !branches ? 'Nachtrag' : branches ? 'Spurenplan' : 'Hauptfall') + '   ' + count + ' / ' + ids.length))
  const row = el('div','nodes')
  function marker(id) {
    const current = game.dir === id
    const state = game.solved.includes(id) ? 'done' : unlocked(game).includes(id) ? 'open' : 'locked'
    const label = {done:'gelöst',open:'offen',locked:'ausstehend'}[state]
    const node = el('span',state + (current ? ' here' : ''), (state==='done' ? '✓' : state==='open' ? '◇' : '')+number(id))
    node.title = 'Spur ' + number(id) + ' – ' + label + (current ? ', hier' : '')
    node.setAttribute('aria-label',node.title)
    if (current) node.setAttribute('aria-current','step')
    return node
  }
  if (branches) {
    for (const stage of stages) {
      const group = el('div',stage.length===2 ? 'phase pair' : 'phase')
      group.append(...stage.map(marker))
      row.append(group)
    }
  } else row.append(...ids.map(marker))
  box.append(row)
  if (branches) box.append(el('small','','✓ gelöst　◇ offen　Markiert ist euer Ordner. Spuren übereinander könnt ihr in beliebiger Reihenfolge lösen.'))
  return box
}

function showNotes(id,parent) {
  const notes = game.notes[id]
  if (!notes?.some(Boolean)) return false
  const block = el('div','entryNotes')
  block.append(el('h3','','Spur ' + number(id) + ' – ' + archive[id].title))
  notes.forEach((value,i)=>{
    if (value) block.append(el('strong','noteTitle',fields[i]),el('p','note',value))
  })
  parent.append(block)
  return true
}

function sidebar() {
  const progress = $('progress'), dock = $('dock')
  progress.replaceChildren()
  dock.replaceChildren()
  side.replaceChildren()
  if (home()) {
    const menu = [['prolog','Geschichte lesen'],['tutorial','Terminal erproben'],['start','Direkt ermitteln']]
    if (save.game) {
      menu.pop()
      menu.unshift(['weiter','Ermittlung fortsetzen'])
      menu.push(['reset','Spielstand löschen'])
    }
    const start = section(save.game ? 'Zurück ins Archiv' : 'Erster Einsatz','console',menu)
    start.className = save.game ? 'resume' : 'onboarding'
    section('Tastatur','keyboard', [['Tab','Befehl ergänzen'],['↑ ↓','Eingaben durchblättern'],['Esc','Zurück zur Eingabe']], true)
    return
  }
  const id = game.noteId ?? game.dir
  const editing = game.editor
  const solved = game.solved.includes(id)
  const investigation = investigations[id]
  const done = complete(game)
  if (id) progress.append(track())
  if (editing === 'bericht') {
    section('Radiobericht','keyboard',[['Esc','Zum Terminal'],['F2','Notizen lesen']],true)
    const box = section('Eure Notizen','book')
    let any = false
    for (const n of unlocked(game)) if (showNotes(n,box)) any = true
    if (!any) box.append(el('p','logTip','Noch keine Einträge. Mit Esc zurück und log NUMMER eine Notiz ergänzen.'))
    return
  }
  if (tutorial()) {
    const next = steps.findIndex((_,i)=>!practice.has(i))
    const group = section('Tutorial   ' + practice.size + ' / ' + steps.length,'console',
      steps.map(([cmd],i)=>[practice.has(i) ? '✓' : i===next ? '›' : String(i+1),cmd]))
    group.className = 'training'
    group.append(el('p','logTip',next<0 ? 'Bereit für den Fall! Tippt start.' : steps[next][1]))
    group.append(el('p','noteTitle','Esc beendet das Tutorial und verwirft die Übungsnotizen.'))
  } else {
    const detail = section('Spur ' + number(id) + '   /   ' + stateLabel(game,id),'folder')
    detail.className = 'task'
    detail.append(el('h3','',archive[id].title))
    if (!solved) {
      if (investigation) {
        const steps = el('ol','investigation')
        for (const question of investigation) {
          steps.append(el('li','',question))
        }
        detail.append(steps)
      } else detail.append(el('p','',tasks[id][0]))
      const format = el('code','format','solve ')
      format.append(el('span','slots',tasks[id][1]))
      detail.append(format, el('small','example','Beispiel: solve ' + examples[id]))
    } else detail.append(el('p','lesson',lessons[id][1]))
  }
  if (editing) {
    section('Schreiben','keyboard',[['Tab','Weiter'],['⇧ Tab','Zurück'],['F2','Lesehilfe'],['Esc',escapeAction()]],true)
    if (!tutorial()) section('Nele Vogt','book').append(el('p','logTip',logTip))
    return
  }
  if (inScene()) {
    section('Nachricht','book',[['Enter','Weiterlesen']],true)
    return
  }
  const todo = open(game)
  if (id && (solved || todo.length > 1)) {
    const rows = todo.filter(n=>n!==id).map(n=>['cd ' + archive[n].folder,'Spur ' + number(n)])
    if (rows.length) section(rows.length === 2 ? 'Offene Spuren' : 'Offene Spur',null,rows)
  }
  if (game.solved.includes(7) && !game.broadcast) {
    section('Redaktion','book',[['bericht','Für Ben schreiben'],['sendung','Korrektur hören, auch ohne Text']])
  }
  if (done && (!game.extra || game.seen.includes('tilt') || id === 7)) {
    const rows = [['bericht','Für Ben schreiben'],['bilanz','Auswertung'],['export','Logbuch sichern']]
    if (!game.extra) rows.unshift(['nachtrag','Drei weitere Rätsel'])
    section(game.seen.includes('tilt') ? 'Epilog gelesen' : 'Hauptfall gelöst','book',rows)
  }
  if (investigation && !solved) {
    section('Bisherige Funde','book',archive[id].findings)
  }
  if (!solved && id) section('Hinweise','lightbulb',[['hint 1','Denkanstoß'],['hint 2','Methode']])
  if (latestCopy) section('Letzte Kopie','download').append(el('code','copy',latestCopy))
  if (game.notes[id]?.some(Boolean) || game.team) {
    const box = section('Logbuch','book')
    box.id = 'notes'
    if (game.team) box.append(el('p','note',game.team))
    showNotes(id,box)
  }
  section('Bedienung','keyboard',[
    ['bedienung','Dateien und Tastatur'],['bild','Panorama umschalten'],['fokus','Nur Terminal'],
    ['schrift','Schriftgröße'],['kontrast','Hoher Kontrast'],['ton','Bestätigungston']
  ])
  for (const cmd of ['tools','log',...(id ? ['akte','zeitlinie','status'] : []),'help']) dock.append(el('code','',cmd))
}

function picture() {
  const page = prologue[reading]
  const before = page && reading < 6
  const wide = page ? !page.header : home() || (complete(game) && (!game.extra || game.seen.includes('phone')))
  const mode = {
    home:home(), playing:!home(), prologue:!!page, signal:!!page?.signal, mail:!!page?.header,
    lights:page ? reading < 2 : home() || !!game?.seen.includes('mouse'), outage:!!page?.blackout,
    revealed:!page && !!game && complete(game), tilted:!page && !!game?.seen.includes('tilt'),
    compact:!wide, concentrated:!!game && !page && !!settings().focus,
    highContrast:!!settings().contrast, motion:effects(), folded:!page && !settings().picture,
    editing:!!game?.editor, continuing:inScene()
  }
  for (const [cls, flag] of Object.entries(mode)) body.classList.toggle(cls,flag)
  document.documentElement.classList.toggle('large',!!settings().large)
  const stage = page || !game ? 0 : Math.min(game.solved.length,7)
  body.style.setProperty('--mist',1 - stage * .08)
  body.style.setProperty('--dawn',1 + stage * .018)
  $('connection').classList.toggle('online', !!before)
  $('connection').lastElementChild.textContent = before ? 'LUMA Online' : 'LUMA Offline'
  $('view').setAttribute('viewBox', wide ? '0 0 1600 360' : page ? '0 25 1600 274' : '0 124 1600 166')
  $('panorama').setAttribute('aria-label',
    'Falkenbrück im Morgennebel. Ein Mann mit rotem Schirm und sein Dackel auf der Brücke. ' +
    (mode.lights ? 'Drei Laternen leuchten.' : 'Die Laternen sind aus.') +
    (mode.revealed ? ' Am anderen Ufer leuchten sechs hohe Fenster und ein kleines.' : '') +
    (mode.tilted ? ' Der obere Fensterflügel kippt nach innen.' : ''))
}

let previousPanel
function refresh() {
  const panel = [game?.dir,game?.editor,game?.solved.length,inScene(),reading].join('/')
  const position = panel === previousPanel ? side.scrollTop : 0
  previousPanel = panel
  picture()
  sidebar()
  side.scrollTop = position
  sidebarHint()
  $('heading').textContent = home() ? 'Digitale Spurensicherung' : tutorial() ? 'Archiv   /   Tutorial' : 'Archiv   /   Frühschicht'
  $('position').textContent = home() ? '' : game.practiceFolder?'~/tutorial/probe':path(game.dir)
  $('prompt').textContent = confirming ? 'Bestätigung  ›' : 'archiv@falkenbrueck:' + (game ? (game.practiceFolder?'~/tutorial/probe':path(game.dir)) : '~') + '$'
  $('welcome').hidden = !home()
  $('editor').hidden = !game?.editor
  $('readMore').hidden = !inScene()
  $('commandLine').hidden = inScene() || !!game?.editor
  $('reading').hidden = reading < 0
  $('instruction').hidden = !home() && !confirming
  $('terminal').hidden = rail.hidden = reading >= 0
  $('keyTip').hidden = home() || confirming
  if (confirming) $('instruction').textContent = 'RESET JA löscht den Spielstand. Esc oder jede andere Eingabe bricht ab.'
  else if (home()) $('instruction').replaceChildren(save.game ? 'Zum Fortsetzen ' : 'Neu hier? Tippt ',el('code','',save.game ? 'weiter' : 'tutorial'),' und drückt ',el('kbd','','Enter'),'.')
}
let editorFocus
function togglePanel() {
  if (side === document.activeElement) {
    if (game?.editor) (editorFocus?.isConnected ? editorFocus : $('editor').querySelector('input,textarea')).focus()
    else focus()
  } else {
    if ($('editor').contains(document.activeElement)) editorFocus = document.activeElement
    body.classList.add('panelOpen')
    side.focus({preventScroll:true})
  }
}
side.addEventListener('blur',()=>body.classList.remove('panelOpen'))
function focus() {
  const target = reading >= 0 ? $('page') : inScene() ? scroll : input
  target.focus({preventScroll:true})
  if (target === input && !home()) $('terminal').scrollIntoView({block:'nearest'})
}
function system(message, type = 'info') {
  print({type,text:message})
}
function print({type,text,label}) {
  const line = el('div','message '+type)
  const names = {nele:'Nele Vogt',manual:'Handbuch - Spurensicherung'}
  if (type === 'map') line.append(track(true))
  if (type === 'warn' || type === 'info') {
    // Die Stationsuhr läuft ab Neles Eingang um 08:33, ohne Zeitlimit.
    const time = new Date(30_780_000 + performance.now() - archiveStart).toISOString().slice(11,19)
    line.append(el('span','stamp', time + '  ARCHIV  ' + (type === 'warn' ? 'WARN  ' : '')))
  } else if (type === 'auftrag') {
    const split = text.indexOf('\n')
    line.append(el('span','tag',text.slice(0,split)))
    text = text.slice(split)
  } else if (label || Object.hasOwn(names,type)) {
    const name = type === 'nele' && label ? 'Nele Vogt - ' + label : label || names[type]
    line.append(el('div','tag',name))
  }
  line.append(document.createTextNode(type === 'data' ? text.replaceAll('•', '-') : text))
  history.append(line)
}
function sidebarHint() {
  const hint = $('sideMore')
  const space = side.clientHeight + hint.offsetHeight
  const more = game && space && side.scrollHeight - space > 3 && side.scrollHeight - side.clientHeight - side.scrollTop > 3
  const text = more ? '↓ Mehr in der Lesehilfe' : ''
  if (hint.textContent !== text) hint.textContent = text
}
side.addEventListener('scroll',sidebarHint)
new ResizeObserver(sidebarHint).observe(side)
function scrollHints() {
  const more = node => node.scrollHeight - node.clientHeight - node.scrollTop > 3
  $('below').hidden = home() ? !more(scroll) : !history.lastElementChild ||
    history.lastElementChild.getBoundingClientRect().bottom <= scroll.getBoundingClientRect().bottom + 2
  $('morePage').hidden = !more($('page'))
}
for (const node of [scroll, $('page')]) {
  node.addEventListener('scroll',scrollHints)
  new ResizeObserver(scrollHints).observe(node)
}
$('panorama').addEventListener('transitionend',e=>{
  if (e.target === $('panorama') && reading < 0 && !game?.editor) showLatest(lastOutput)
})
function showLatest(first) {
  const latest = history.lastElementChild
  if (!latest) return scrollHints()
  const start = first?.isConnected ? first : latest
  lastOutput = start
  const offset = start.getBoundingClientRect().top - scroll.getBoundingClientRect().top + scroll.scrollTop
  scroll.scrollTop = Math.max(0, Math.min(offset - 8, scroll.scrollHeight-scroll.clientHeight))
  scrollHints()
}
function changeMode(next) {
  generation++
  lastOutput = null
  game = next
  practice = new Set()
  latestCopy = ''
  failures = {}
  archiveStart = performance.now() - (game?.elapsed || 0)
  history.replaceChildren()
  $('editor').replaceChildren()
  session = []
  cursor = 0
  draft = input.value = ''
  if (tutorial()) {
    tutorialSettings = {...save,game:null}
    system('Hier könnt ihr üben. Euer Spielstand bleibt unverändert.\n\nTippt cd probe und drückt Enter. Dort übt ihr Suche, Download und Antwort.\nEsc beendet das Tutorial.')
  } else if (game) {
    if (!game.seen.length) system('Radio Falkenbrück meldet, die Stadt-KI habe Nele vor dem Lichtausfall eine persönliche Nachricht gezeigt. Nele ist unsicher. Klärt Reihenfolge und Ursache für die nächste Sendung.\n\nprolog             Geschichte nachlesen\ncat systeminfo.txt LUMAs Aufgaben\nzeitlinie          Gesicherte Zeiten\n\nls                 Dateien auflisten\ncat auftrag.txt    Neles Auftrag lesen\nhelp               Befehle nachschlagen')
    else {
      system('Spielstand geladen. Mit status seht ihr alle bisherigen Spuren.')
      print(scenes[game.seen.at(-1)])
      if (complete(game) && !game.extra) print(summary(game))
      if (!inScene() && open(game).length) system('Offen - ' + open(game).map(n=>'cd '+archive[n].folder).join('    '))
    }
  }
  refresh()
  if (game?.editor) edit()
  else focus()
  showLatest()
}

function prolog(index) {
  const page = prologue[index]
  if (reading < 0) prologueScroll = scroll.scrollTop
  reading = page ? index : -1
  const current = $('page')
  current.replaceChildren()
  refresh()
  if (page) {
    if (page.label) current.append(el('h2','tag',page.label))
    if (page.header) current.append(el('pre','',page.header))
    current.append(el('div',page.signal ? (page.warning ? 'transmission warn' : 'transmission') : page.type, page.text))
    $('pageCount').textContent = 'Prolog   ' + number(index+1) + ' / ' + prologue.length
    $('nextPage').textContent = index === prologue.length-1 ? 'Schließen' : 'Weiter'
    current.scrollTop = 0
  } else scroll.scrollTop = prologueScroll
  scrollHints()
  focus()
}

function edit() {
  const container = $('editor')
  const id = game.noteId ?? game.dir
  const heading = el('div','editor-heading')
  const title = game.editor === 'bericht' ? 'Bens Notizzettel' : 'Logbuch - ' + (id ? 'Spur '+number(id) : 'Tutorial')
  const button = el('button','export','Logbuch exportieren')
  button.type = 'button'
  button.prepend(icon('download'))
  const receipt = el('span','receipt')
  receipt.setAttribute('role','status')
  button.addEventListener('click',()=>exportLog(receipt))
  const saved = el('span','saveState')
  saved.setAttribute('role','status')
  const updateState = () => {
    saved.textContent = tutorial() ? 'Übung – nur bis zum Verlassen' : memoryOnly ? 'Nur in diesem Tab' : '✓ Lokal gespeichert'
  }
  updateState()
  heading.append(el('h2','',title),saved,button)
  container.replaceChildren(heading)
  function field(name,value,update,single = false) {
    const label = el('label','',name)
    const control = el(single ? 'input' : 'textarea')
    control.autocomplete = 'off'
    control.value = value || ''
    control.addEventListener('input',()=>{
      receipt.textContent = ''
      update(control.value)
      persist()
      updateState()
    })
    label.append(control)
    container.append(label)
  }
  if (game.editor === 'bericht') {
    container.append(el('p','',bensNote))
    field('Radiobericht',game.report,value=>game.report=value)
  } else {
    container.append(el('p','files',names(id)))
    field('Teamkürzel',game.team,value=>game.team=value,true)
    fields.forEach((name,i)=>field(name,game.notes[id]?.[i],value=>{
      game.notes[id] ??= ['','','']
      game.notes[id][i] = value
    }))
  }
  const footer = el('p','closing','Esc – ' + escapeAction() + '     F2 – Lesehilfe')
  footer.append(receipt)
  container.append(footer)
  container.scrollTop = 0
  container.querySelector('input,textarea').focus({preventScroll:true})
}

function saveAs(blob,name) {
  const a = el('a')
  a.href = URL.createObjectURL(blob)
  a.download = name
  document.body.append(a)
  try { a.click() }
  finally {
    a.remove()
    setTimeout(()=>URL.revokeObjectURL(a.href),60000)
  }
}
function exportLog(receipt) {
  const name = 'LUMA-Logbuch.txt'
  let message = 'Download angefordert - ' + name
  let type = 'info'
  try {
    saveAs(new Blob([logbook(game)],{type:'text/plain;charset=utf-8'}),name)
  } catch {
    message = 'Export fehlgeschlagen. Prüft die Download-Einstellungen des Browsers.'
    type = 'warn'
  }
  if (receipt) {
    receipt.textContent = message
    receipt.classList.toggle('warn',type === 'warn')
  } else system(message,type)
}
async function download(file) {
  const started = generation
  try {
    const response = await fetch(file.url)
    const bytes = await response.arrayBuffer()
    if (started !== generation) return
    if (!response.ok || bytes.byteLength !== file.bytes) throw Error()
    saveAs(new Blob([bytes],{type:'application/octet-stream'}),file.download)
    latestCopy = file.download
    system('↓ Kopie angefordert – ' + file.download + '\nIm Downloadordner nachsehen. Strg + J öffnet die Downloads in Chrome.\ntools zeigt die Werkzeuge, bedienung erklärt den Wechsel.')
    if (tutorial()) practiceStep(4)
    if (reading < 0 && !game.editor) refresh()
  } catch {
    if (started !== generation) return
    system('Download fehlgeschlagen. Noch einmal mit get ' + file.name, 'warn')
  }
  showLatest()
}
function act(event) {
  const {action,value} = event
  switch (action) {
    case 'clear': history.replaceChildren(); break
    case 'prolog': prolog(0); break
    case 'tutorial': changeMode(newGame(0)); break
    case 'start': case 'weiter':
      if (incompatible) return system('Speicherformat unbekannt. Mit reset könnt ihr neu anfangen.','warn')
      save.game ??= newGame()
      changeMode(save.game)
      persist()
      break
    case 'reset':
      confirming = true
      system('Lokalen Spielstand und Notizen löschen? Nur RESET JA bestätigt.','warn')
      break
    case 'tool': {
      const tab = window.open('about:blank','_blank')
      if (!tab) system('Tab blockiert. Adresse zum Kopieren - ' + value,'warn')
      else { tab.opener = null; tab.location.replace(value); system('Werkzeug geöffnet - ' + value) }
      break
    }
    case 'download': download(value); break
    case 'export': exportLog(); break
    case 'fokus': case 'schrift': case 'kontrast': case 'ton': {
      const [prop,label] = {
        fokus:['focus','Konzentrationsmodus'],schrift:['large','Große Schrift'],
        kontrast:['contrast','Hoher Kontrast'],ton:['sound','Bestätigungston']
      }[action]
      const prefs = settings()
      prefs[prop] = !prefs[prop]
      if (!tutorial()) persist()
      system(label + (prefs[prop] ? ' an' : ' aus') + '. Mit ' + action + ' zurückschalten.' +
        (prefs.focus ? ' F2 öffnet die Lesehilfe.' : ''))
      if (action === 'ton') chime()
      break
    }
    case 'bild': case 'effekte': {
      const prop = action === 'bild' ? 'picture' : 'effects'
      settings()[prop] = !settings()[prop]
      if (!tutorial()) persist()
      system(prop === 'picture' ? (settings().picture ? (settings().focus && game ? 'Panorama nach Verlassen von fokus sichtbar.' : 'Panorama sichtbar.') : 'Panorama eingeklappt. Mit bild wieder öffnen.') :
        (effects() ? 'Effekte aktiv.' : effectPreference.matches ? 'Reduzierte Bewegung ist im System aktiv.' : 'Effekte aus.'))
      break
    }
    case 'edit': break
    default: print(event)
  }
}
function homeCommands() {
  return ['prolog','tutorial','start',...(save.game ? ['weiter'] : []),
    ...(save.game || incompatible ? ['reset'] : []),'bild','effekte','schrift','kontrast','ton','help','clear']
}
function menu(text) {
  const cmd = normalize(text)
  if (cmd === 'help') return [{type:'info',text:homeCommands().join('    ') + '\nIm Terminal zeigt help alle Befehle.'}]
  return homeCommands().includes(cmd) ? [{action:cmd}] : [warn('Befehl unbekannt. Gebt help ein.')]
}
let loading = false
async function submit(raw) {
  if (loading) return
  const resume = !confirming && (!game || tutorial()) && ['start','weiter'].includes(normalize(raw))
  const g = resume ? save.game : game
  const keys = resume && g ? needed(g.solved,g.broadcast,g.extra) : prerequisites(g,raw)
  if (keys.length) {
    loading=true
    input.readOnly=true
    try {
      await prepare(keys)
    } catch {
      system('Abschnitt nicht geladen. Verbindung prüfen und Eingabe mit Enter wiederholen.','warn')
      showLatest()
      return
    } finally {
      loading=false
      input.readOnly=false
    }
  }
  input.value = draft = ''
  const previous = history.lastElementChild
  if (confirming) {
    confirming = false
    if (raw === 'RESET JA') return reset()
    system('Zurücksetzen abgebrochen.')
  } else {
    const current = game
    if (!inScene()) {
      if (!raw.trim()) return
      session.push(raw)
      cursor = session.length
      if (normalize(raw) !== 'prolog' || tutorial()) {
        const line = el('div','echo')
        line.append(el('span','',$('prompt').textContent + ' '),document.createTextNode(raw))
        history.append(line)
      }
    }
    const cmd = normalize(raw)
    const before = game?.solved.length
    const result = home() ? menu(raw) : run(game,raw)
    if (game && before < game.solved.length) {
      print({type:'success',text:'✓ Spur ' + number(game.dir) + ' abgeschlossen. ' + lessons[game.dir][1]})
      chime()
    }
    if (result[0]?.retry) {
      failures[game.dir] = (failures[game.dir] || 0) + 1
      if (failures[game.dir] > 1) result[0].text += '\n' + (result[0].reflection || '') + '\nFestgefahren? hint 1 gibt einen Denkanstoß. bedienung erklärt die Werkzeuge.'
    }
    result.forEach(act)
    if (tutorial() && current === game) {
      if (/^cd probe\/?$/.test(cmd) && game.practiceFolder) practiceStep(0)
      if (cmd === 'ls' && game.practiceFolder) practiceStep(1)
      if (cmd === 'cat tutorial.txt' && game.practiceFolder) practiceStep(2)
      if (cmd === 'grep steht tutorial.txt' && game.practiceFolder) practiceStep(3)
      if (cmd === 'tools' || result[0]?.action==='tool') practiceStep(5)
      if (result[0]?.retry) practiceStep(6)
      if (result[0]?.type === 'success') practiceStep(7)
    }
    if (current !== game || reading >= 0) return
    if (game && !tutorial()) {
      game.elapsed = Math.round(performance.now()-archiveStart)
      persist()
    }
  }
  refresh()
  if (game?.editor) edit()
  else {
    focus()
    const first = previous ? previous.nextElementSibling : history.firstElementChild
    showLatest(first?.classList.contains('echo') ? first.nextElementSibling : first)
  }
}
$('commandLine').addEventListener('submit',e=>{ e.preventDefault(); submit(input.value) })

function completeInput(e) {
  if (input.selectionEnd !== input.value.length || input.selectionStart !== input.selectionEnd) return
  const options = suggestions(game,input.value,homeCommands())
  if (!options.length) return
  const prefix = input.value.replace(/\S*$/,'')
  if (options.length === 1) {
    const value = prefix + options[0]
    if (input.value === value) return
    input.value = value + (!prefix && /^(cat|cd|grep|hint|hilfe|get|solve)$/.test(value) ? ' ' : '')
  } else {
    system(options.join('    '))
    showLatest()
  }
  e.preventDefault()
}
document.addEventListener('keydown',e=>{
  if (loading) return
  if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return
  const k = e.key
  if (reading < 0 && k === 'F2') {
    e.preventDefault()
    if (!e.repeat) togglePanel()
    return
  }
  if (k === 'Escape' && tutorial()) {
    e.preventDefault()
    return changeMode(null)
  }
  if (reading >= 0) {
    if (['Escape','Enter','ArrowLeft'].includes(k)) {
      e.preventDefault()
      if (!e.repeat) prolog(k === 'Escape' ? -1 : k === 'Enter' ? reading+1 : Math.max(0,reading-1))
    }
    return
  }
  if (game?.editor) {
    if (e.target === side && (k === 'Escape' || k === 'Tab')) {
      e.preventDefault()
      return togglePanel()
    }
    if (k === 'Escape') {
      e.preventDefault()
      game.editor = ''
      delete game.noteId
      persist()
      $('editor').replaceChildren()
      refresh()
      focus()
      side.scrollTop = 0
    } else if (k === 'Tab' && $('editor').contains(e.target)) {
      const controls = [...$('editor').querySelectorAll('button, input, textarea')]
      e.preventDefault()
      controls[(controls.indexOf(e.target)+(e.shiftKey ? -1 : 1)+controls.length)%controls.length].focus()
    }
    return
  }
  if (k === 'Escape') {
    e.preventDefault()
    if (confirming) return submit('')
    if (e.target !== input) return focus()
    input.value = ''
    return
  }
  if (inScene() && k === 'Enter') {
    e.preventDefault()
    if (!e.repeat) submit('')
    return
  }
  if (e.target !== input || e.shiftKey) return
  if (k === 'PageUp' || k === 'PageDown') {
    e.preventDefault()
    scroll.scrollBy(0,(k === 'PageUp' ? -1 : 1) * scroll.clientHeight * .85)
  } else if (!confirming && k === 'Tab') {
    completeInput(e)
    if (!e.defaultPrevented && !rail.offsetWidth) {
      e.preventDefault()
      togglePanel()
    }
  }
  else if (!confirming && (k === 'ArrowUp' || k === 'ArrowDown')) {
    e.preventDefault()
    if (cursor === session.length) draft = input.value
    cursor = Math.max(0,Math.min(session.length,cursor+(k === 'ArrowUp' ? -1 : 1)))
    input.value = session[cursor] ?? draft
  }
})
effectPreference.addEventListener('change',picture)
restore()
refresh()
focus()
