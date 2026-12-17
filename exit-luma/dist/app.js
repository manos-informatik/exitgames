import { archive, scenes, prologue, bensNote, logTip } from './archiv.js'
import { newGame, initial, validSave, run, pending, suggestions, number, names, open,
  complete, tasks, path, stateLabel, warn, fields, logbook, normalize } from './game.js'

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

function sidebar() {
  side.replaceChildren()
  if (home()) {
    const menu = [['prolog','Geschichte lesen'],['tutorial','Terminal ausprobieren'],['start',save.game ? 'Einsatz fortsetzen' : 'Ermittlung starten']]
    if (save.game) menu.unshift(['weiter','Spielstand laden'])
    if (save.game || incompatible) menu.push(['reset','Spielstand löschen'])
    section('Befehle','console',menu)
    section('Tastatur','keyboard', [['Tab','Befehl ergänzen'],['↑ ↓','Verlauf durchsuchen'],['Esc','Zurück zur Eingabe']], true)
    return
  }
  const id = game.dir
  const editing = game.editor
  const notes = game.notes[id]
  const solved = game.solved.includes(id)
  const done = complete(game)
  const heading = id ? 'Spur ' + number(id) + '   /   ' + stateLabel(game,id) : 'Tutorial'
  const detail = section(heading,'folder')
  detail.className = 'task'
  detail.append(el('h3','',archive[id].title))
  if (!solved) {
    detail.append(el('p','',tasks[id][0]))
    if (id) detail.append(el('code','format','solve ' + tasks[id][1]))
  }
  if (editing) {
    const shortcuts = [['Tab','Weiter'],['⇧ Tab','Zurück'],['Enter','Neue Zeile im Text'],['Esc',escapeAction()]]
    section('Schreiben','keyboard',shortcuts,true)
    if (editing === 'log' && !tutorial()) section('Nele Vogt','book').append(el('p','logTip',logTip))
    return
  }
  if (inScene()) {
    section('Nachricht','book',[['Enter','Weiterlesen']],true)
    return
  }
  const todo = open(game)
  if (id && (solved || todo.length > 1 || !todo.includes(id))) {
    const rows = todo.map(n=>['cd ' + archive[n].folder,'Spur ' + number(n) + (id === n ? ' - hier' : '')])
    if (rows.length) section(rows.length === 2 ? 'Offene Spuren' : 'Offene Spur',null,rows)
  }
  if (done && (!game.extra || game.seen.includes('tilt') || id === 7)) {
    const rows = [['bericht','Für Ben schreiben'],['export','Logbuch sichern']]
    if (!game.extra) rows.unshift(['nachtrag','Zusatzfall öffnen'])
    section(game.seen.includes('tilt') ? 'Epilog gelesen' : 'Hauptfall gelöst','book',rows)
  }
  if (!solved) section('Hinweise','lightbulb',[['hint 1','Denkanstoß'],['hint 2','Methode']])
  if (notes?.some(Boolean) || game.team) {
    const box = section('Logbuch','book')
    box.id = 'notes'
    if (game.team) box.append(el('p','note',game.team))
    notes?.forEach((value,i)=>{
      if (value) box.append(el('strong','noteTitle',fields[i]),el('p','note',value))
    })
  }
  const commands = [['log','Logbuch öffnen'],['tools','Werkzeuge'],['help','Alle Befehle']]
  if (tutorial()) commands.unshift(['Esc',escapeAction()])
  else if (solved) commands.unshift(['status','Fall nachlesen'])
  section('Befehle','console',commands)
}

function picture() {
  const page = prologue[reading]
  const before = page && reading < 6
  const wide = page ? !page.header : home() || (complete(game) && (!game.extra || game.seen.includes('phone')))
  const mode = {
    home:home(), playing:!home(), prologue:!!page, signal:!!page?.signal, mail:!!page?.header,
    lights:page ? reading < 2 : home(), outage:!!page?.blackout,
    revealed:!page && !!game && complete(game), tilted:!page && !!game?.seen.includes('tilt'),
    compact:!wide, motion:effects(), folded:!page && !settings().picture,
    editing:!!game?.editor, continuing:inScene()
  }
  for (const [cls, flag] of Object.entries(mode)) body.classList.toggle(cls,flag)
  $('connection').classList.toggle('online', !!before)
  $('connection').lastElementChild.textContent = before ? 'LUMA Online' : 'LUMA Offline'
  $('view').setAttribute('viewBox', wide ? '0 0 1600 360' : '0 25 1600 274')
  $('panorama').setAttribute('aria-label',
    'Falkenbrück im Morgennebel. Ein Mann mit rotem Schirm und sein Dackel auf der Brücke. ' +
    (mode.lights ? 'Drei Laternen leuchten.' : 'Die Laternen sind aus.') +
    (mode.revealed ? ' Am anderen Ufer leuchten sechs hohe Fenster und ein kleines.' : '') +
    (mode.tilted ? ' Der obere Fensterflügel kippt nach innen.' : ''))
}

function refresh() {
  picture()
  sidebar()
  side.scrollTop = 0
  $('heading').textContent = home() ? 'Digitale Spurensicherung' : tutorial() ? 'Archiv   /   Tutorial' : 'Archiv   /   Frühschicht'
  $('position').textContent = home() ? '' : path(game.dir)
  $('prompt').textContent = confirming ? 'Bestätigung  ›' : 'archiv@falkenbrueck:' + (game ? path(game.dir) : '~') + '$'
  $('welcome').hidden = !home()
  $('editor').hidden = !game?.editor
  $('readMore').hidden = !inScene()
  $('commandLine').hidden = inScene() || !!game?.editor
  $('reading').hidden = reading < 0
  $('instruction').hidden = !home() && !confirming
  $('terminal').hidden = side.hidden = reading >= 0
  if (confirming) $('instruction').textContent = 'RESET JA löscht den Spielstand. Esc oder jede andere Eingabe bricht ab.'
  else if (home()) $('instruction').replaceChildren('Befehl tippen und mit ',el('kbd','','Enter'),' bestätigen')
}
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
  archiveStart = performance.now() - (game?.elapsed || 0)
  history.replaceChildren()
  $('editor').replaceChildren()
  session = []
  cursor = 0
  draft = input.value = ''
  if (tutorial()) {
    tutorialSettings = {picture:save.picture, effects:save.effects}
    system('Tutorial - Esc beendet das Tutorial.\n\nls                  Dateien auflisten\ncat tutorial.txt    Datei lesen\nget tutorial.txt    Kopie herunterladen\nhelp                Alle Befehle')
  } else if (game) {
    if (!game.seen.length) system('Sicherung der Frühschicht geöffnet - schreibgeschützt\n\nls                 Dateien auflisten\ncat auftrag.txt    Neles Auftrag lesen\nhelp               Befehle nachschlagen')
    else {
      system('Spielstand geladen.')
      print(scenes[game.seen.at(-1)])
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
  const id = game.dir
  const heading = el('div','editor-heading')
  const title = game.editor === 'bericht' ? 'Bens Notizzettel' : 'Logbuch - ' + (id ? 'Spur '+number(id) : 'Tutorial')
  const button = el('button','export','Logbuch exportieren')
  button.type = 'button'
  button.prepend(icon('download'))
  const receipt = el('span','receipt')
  receipt.setAttribute('role','status')
  button.addEventListener('click',()=>exportLog(receipt))
  heading.append(el('h2','',title),button)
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
  const footer = el('p','closing','Esc - ' + escapeAction())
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
    saveAs(new Blob([bytes],{type:'application/octet-stream'}),file.name)
    system('Kopie angefordert - ' + file.name)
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
    case 'bild': case 'effekte': {
      const prop = action === 'bild' ? 'picture' : 'effects'
      settings()[prop] = !settings()[prop]
      if (!tutorial()) persist()
      system(prop === 'picture' ? (settings().picture ? 'Panorama sichtbar.' : 'Panorama eingeklappt. Mit bild wieder öffnen.') :
        (effects() ? 'Effekte aktiv.' : effectPreference.matches ? 'Reduzierte Bewegung ist im System aktiv.' : 'Effekte aus.'))
      break
    }
    case 'edit': break
    default: print(event)
  }
}
function homeCommands() {
  return ['prolog','tutorial','start',...(save.game ? ['weiter'] : []),
    ...(save.game || incompatible ? ['reset'] : []),'bild','effekte','help','clear']
}
function menu(text) {
  const cmd = normalize(text)
  if (cmd === 'help') return [{type:'info',text:homeCommands().join('    ') + '\nIm Terminal zeigt help alle Befehle.'}]
  return homeCommands().includes(cmd) ? [{action:cmd}] : [warn('Befehl unbekannt. Gebt help ein.')]
}
function submit(raw) {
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
    const result = home() ? menu(raw) : run(game,raw)
    result.forEach(act)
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
    input.value = value + (!prefix && /^(cat|cd|grep|hint|get|solve)$/.test(value) ? ' ' : '')
  } else {
    system(options.join('    '))
    showLatest()
  }
  e.preventDefault()
}
document.addEventListener('keydown',e=>{
  if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return
  const k = e.key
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
    if (k === 'Escape') {
      e.preventDefault()
      game.editor = ''
      persist()
      $('editor').replaceChildren()
      refresh()
      focus()
      $('notes')?.scrollIntoView({block:'nearest'})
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
  } else if (!confirming && k === 'Tab') completeInput(e)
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
