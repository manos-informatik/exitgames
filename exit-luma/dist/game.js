import { archive, scenes } from './archiv.js'

// Nur Formate und Fragen werden angezeigt. Der gesamte normalisierte Text muss passen.
export const tasks = [
  ['Was meldet die Verbindung?', ''],
  ['Wann kam die erste Warnung?', 'HH:MM:SS', /^\d{1,2}:\d\d:\d\d$/, /^0?8:16:54$/],
  ['Welche Kamera hat den Wagen wann aufgenommen?', 'KENNUNG HH:MM:SS', /^\S+ \d{1,2}:\d\d:\d\d$/, /^west-?04 0?8:16:40$/],
  ['Was für eine Datei ist das und welches Wort steht darin?', 'DATEITYP WORT', /^\S+ \S+$/, /^png (drei|3)$/],
  ['Welches Wort wurde gefunkt?', 'KLARTEXT', /^\S+$/, /^notstrom$/],
  ['Welches Gebäude hat Vorrang und wie viele große Fenster sind oben hell?', 'GEBÄUDE ANZAHL', /^\S+ \S+$/, /^(klinik|krankenhaus) (6|sechs)$/],
  ['Welche ID passt zu beiden Funden und was war ihr letzter Status?', 'ID STATUS', /^\S+ \S+$/, /^k8 ruhemodus$/],
  ['Welche Datei wurde geladen und wann müsste das Textfenster aufgehen?', 'DATEINAME HH:MM:SS', /^\S+\.\S+ \d{1,2}:\d\d:\d\d$/, /^s(ue|ü)d\.cfg 0?8:17:06$/],
  ['Wie lautet die Funkkennung?', 'FUNKKENNUNG', /^[a-z]\d$/, /^m7$/],
  ['Welcher Fehler und welche Bandnummer stehen auf dem passenden Beleg?', 'FEHLER BANDNUMMER', /^\S+ \S+ (band )?\d+$/, /^profil verwechselt (band )?17$/],
  ['Welches Kürzel gehört zu unserer Aufnahme?', 'KÜRZEL', /^[a-z]{2}$/, /^rh$/]
]

export const tools = {
  hexedit: ['HexEd.it - Bytes untersuchen', 'https://hexed.it/'],
  cyberchef: ['CyberChef - Daten analysieren', 'https://gchq.github.io/CyberChef/'],
  jimpl: ['Jimpl - EXIF-Daten lesen', 'https://jimpl.com/']
}
export const uploadWarning = 'Jimpl verlangt einen Upload. Ladet dort nur das fiktive Foto aus dem Fall hoch.'
export const fields = ['Methode', 'Beobachtung', 'Schlussfolgerung oder offene Frage']
export const number = id => String(id).padStart(2, '0')
export const names = id => archive[id].files.filter(f => f.name !== 'auftrag.txt').map(f => f.name).join(', ')
export const path = id => id === 1 ? '~' : '~/' + archive[id].folder
export const normalize = text => text.trim().replace(/\s+/gu, ' ').toLowerCase()
export const newGame = (dir = 1) => ({
  dir, solved: [], extra: false, seen: [], team: '', notes: {}, report: '', editor: '', elapsed: 0
})
export const initial = () => ({version: 1, game: null, picture: true, effects: true})

// Eine Freigabe gehört zur letzten gelesenen Seite eines Übergangs.
const gates = {
  reply1: [2,3], tin: [4,5], backup: [6], question: [7], extra: [8,9], cellar: [10]
}
export const unlocked = g => g.dir === 0 ? [0] : [1, ...g.seen.flatMap(key => gates[key] || [])]
export const open = g => unlocked(g).filter(id => !g.solved.includes(id))
export const complete = g => g.seen.includes('window')
export const nextCommands = g => open(g).map(id => 'cd ' + archive[id].folder)
export const stateLabel = (g, id) => g.solved.includes(id) ? 'gelöst' : 'offen'
export const clue = (g, id) => 'Spur ' + number(id) + ' - ' + archive[id].title + ' - ' + stateLabel(g, id)

function timeline(g) {
  const events = []
  for (const id of g.solved) {
    events.push('reply' + id)
    if ([2,3].includes(id) && events.includes('reply' + (5-id))) events.push('tin')
    if ([4,5].includes(id) && events.includes('reply' + (9-id))) events.push('memory', 'backup')
    if (id === 6) events.push('meter', 'question')
    if (id === 7) {
      events.push('clocks', 'call', 'ben', 'mouse', 'window')
      if (g.extra) events.push('extra')
    }
    if ([8,9].includes(id) && events.includes('reply' + (17-id))) events.push('cellar')
    if (id === 10) events.push('tape', 'period', 'phone', 'answer', 'tilt')
  }
  return events
}
export const pending = g => timeline(g)[g.seen.length]
export function advance(g) {
  const key = pending(g)
  if (!key) return []
  g.seen.push(key)
  const out = [scenes[key]]
  if (!pending(g)) {
    if (key === 'window') out.push(info('HAUPTFALL GELÖST    bericht    nachtrag    log    export'))
    else if (key === 'tilt') out.push(info('Das Archiv bleibt offen.    log    export'))
    else out.push(info('Weiter mit    ' + nextCommands(g).join('    oder    ')))
  }
  return out
}

export function validSave(save) {
  if (save?.version !== 1 || typeof save.picture !== 'boolean' || typeof save.effects !== 'boolean') return false
  const g = save.game
  if (g === null) return true
  if (!g || !Array.isArray(g.solved) || !Array.isArray(g.seen) || typeof g.extra !== 'boolean' ||
      !['','log','bericht'].includes(g.editor) || typeof g.team !== 'string' || typeof g.report !== 'string' ||
      !g.notes || typeof g.notes !== 'object' || Array.isArray(g.notes) ||
      !Number.isSafeInteger(g.elapsed) || g.elapsed < 0 || g.elapsed > 8.64e15 - 86_400_000) return false
  // Rekonstruktion verhindert inkonsistente Paare oder übersprungene Szenen.
  const check = newGame()
  for (const id of g.solved) {
    if (!open(check).includes(id)) return false
    check.solved.push(id)
    if (id === 7) check.extra = g.extra
    check.seen = timeline(check)
  }
  if (g.extra !== check.extra || (g.extra && !g.seen.includes('extra')) ||
      !unlocked(g).includes(g.dir) || g.dir === 0 ||
      !g.seen.every((key, i) => key === check.seen[i]) || g.seen.length > check.seen.length ||
      (g.solved.length && !g.seen.includes('reply' + g.solved.at(-1))) ||
      (pending(g) && (g.editor || g.dir !== g.solved.at(-1))) ||
      ((g.editor === 'bericht' || g.report) && !complete(g))) return false
  return Object.entries(g.notes).every(([id, note]) => unlocked(g).includes(Number(id)) &&
    Array.isArray(note) && note.length === fields.length && note.every(v => typeof v === 'string'))
}

const shell = {
  pwd: ['pwd', 'Aktuellen Pfad zeigen'],
  ls: ['ls', 'Dateien und Ordner auflisten'],
  cd: ['cd ORDNER', 'Ordner wechseln - cd .. oder cd ~ führt zur Wurzel'],
  cat: ['cat DATEI', 'Text lesen - z. B. cat tutorial.txt'],
  grep: ['grep WORT DATEI', 'Zeilen suchen - z. B. grep steht tutorial.txt'],
  clear: ['clear', 'Sichtbaren Verlauf leeren'],
  help: ['help [BEFEHL]', 'Hilfe anzeigen - z. B. help cat']
}
const common = {
  get: ['get DATEI', 'Kopie herunterladen - z. B. get tutorial.txt'],
  hint: ['hint 1 / hint 2', 'Denkanstoß oder Methode lesen'],
  tools: ['tools [NAME]', 'Werkzeuge auflisten oder im neuen Tab öffnen'],
  log: ['log', 'Logbuch öffnen'],
  export: ['export', 'Logbuch als Textdatei speichern'],
  bild: ['bild', 'Panorama ein- oder ausklappen'],
  effekte: ['effekte', 'Übergänge und Schreibeffekt umschalten']
}
const gameCommands = {
  status: ['status', 'Spuren, Nachrichten und Prolog nachlesen'],
  prolog: ['prolog', 'Die Geschichte erneut lesen'],
  solve: ['solve ANTWORT', 'Antwort zur aktuellen Spur prüfen'],
  reset: ['reset', 'Spielstand nach Bestätigung löschen']
}
const finalCommands = {
  bericht: ['bericht', 'Radiotext bearbeiten'],
  nachtrag: ['nachtrag', 'Zusatzgeschichte öffnen']
}
const available = g => ({...shell, ...common, ...(g.dir ? gameCommands : {}), ...(complete(g) ? finalCommands : {})})
const info = text => ({ type:'info', text })
export const warn = text => ({ type:'warn', text })
const action = (name, value) => ({ action: name, value })
const inaccessible = warn('Hier nicht gefunden. Prüft die Namen mit ls.')
const unknown = warn('Befehl unbekannt. Mit help seht ihr alle Befehle.')
const helpList = obj => Object.values(obj).map(([cmd, desc]) => cmd.padEnd(19) + desc).join('\n')

export function suggestions(g, input, startCommands = []) {
  const [cmd, ...args] = input.trimStart().toLowerCase().split(/\s+/)
  if (!input.trim()) return []
  const choices = g ? Object.keys(available(g)) : startCommands
  let list = []
  if (!args.length) list = choices
  else if (g) {
    if (args.length === 1) {
      if (cmd === 'cd' && g.dir) list = ['~','..', ...unlocked(g).slice(1).map(id => archive[id].folder)]
      if (cmd === 'help') list = choices
      if (cmd === 'tools') list = Object.keys(tools)
      if (cmd === 'hint') list = ['1', '2']
      if (['get','cat'].includes(cmd)) list = archive[g.dir].files.map(f => f.name)
    }
    if (cmd === 'grep' && args.length === 2) list = archive[g.dir].files.map(f => f.name)
  }
  return list.filter(item => item.startsWith(args.at(-1) ?? cmd))
}

function solve(g, answer) {
  const id = g.dir
  if (g.solved.includes(id)) return [info('Bereits gelöst')]
  const [,format, shape, correct] = tasks[id]
  if (!shape.test(answer)) return [warn('solve ' + format)]
  if (!correct.test(answer)) return [warn('Das passt noch nicht. Prüft die Belege noch einmal.')]
  g.solved.push(id)
  return advance(g)
}

function fileCommand(g, cmd, args) {
  const file = archive[g.dir].files.find(f => f.name === args.at(-1))
  if (!file) return [inaccessible]
  if (cmd === 'get') return [action('download', file)]
  if (file.text === undefined) return [info('Bitte als Kopie untersuchen - get ' + file.name)]
  if (cmd === 'cat') return [{type: file.name === 'auftrag.txt' ? 'auftrag' : 'data', text: file.text}]
  const hits = file.text.split('\n').filter(line => line.toLowerCase().includes(args[0]))
  return hits.length ? [{type:'data', text:hits.join('\n')}] : [info('Keine Treffer.')]
}

function status(g) {
  const now = archive[g.dir]
  return [
    {type:'data', text: unlocked(g).map(id => path(id).padEnd(15) + clue(g, id)).join('\n')},
    info('Aktuell - ' + now.title + '\n' + tasks[g.dir][0] + '  -  solve ' + tasks[g.dir][1]),
    ...g.seen.map(key => scenes[key]),
    ...(complete(g) ? [info('Hauptfall gelöst - bericht    nachtrag    log    export')] : [])
  ]
}

export function run(g, input) {
  if (pending(g)) return input === '' ? advance(g) : [info('Mit Enter weiterlesen.')]
  const [cmd, ...args] = normalize(input).split(' ')
  const arg = args.join(' ')
  const commands = available(g)
  if (!Object.hasOwn(commands, cmd)) return [unknown]
  const usage = [warn('Eingabe - ' + commands[cmd][0])]
  if (['cat','get','cd','hint'].includes(cmd) && args.length !== 1 ||
      cmd === 'grep' && args.length !== 2 ||
      !['solve','grep','cat','get','cd','hint','help','tools'].includes(cmd) && args.length) return usage
  switch (cmd) {
    case 'help':
      if (arg) return Object.hasOwn(commands, arg) ? [info(commands[arg].join(' - '))] : [unknown]
      return [{type:'data', text:'LINUX\n' + helpList(shell) + '\n\nSPIEL\n' +
        helpList({...common, ...(g.dir ? gameCommands : {}), ...(complete(g) ? finalCommands : {})})},
        info('Tab ergänzt Namen - ↑ ↓ Verlauf - Bild ↑ ↓ scrollen - Esc ' +
          (g.dir ? 'zurück' : 'beendet das Tutorial'))]
    case 'pwd': return [info(path(g.dir))]
    case 'ls': {
      const dirs = unlocked(g).slice(1).map(id => archive[id].folder + '/  -  ' + stateLabel(g, id))
      const files = archive[g.dir].files.map(f => f.name).join('    ')
      return [{type:'data', text:[files, ...(g.dir === 1 ? dirs : [])].join('\n')}]
    }
    case 'cd': {
      const id = g.dir && ['..','~'].includes(arg) ? 1 :
        unlocked(g).find(id => id && archive[id].folder === arg)
      if (!id) return [inaccessible]
      g.dir = id
      return [info(clue(g, id) + '\nls    cat auftrag.txt')]
    }
    case 'cat': case 'get': case 'grep': return fileCommand(g, cmd, args)
    case 'status': return status(g)
    case 'hint':
      if (!['1','2'].includes(arg)) return usage
      return [{type:arg === '1' ? 'nele' : 'manual', text:archive[g.dir].hints[arg-1]}]
    case 'solve': return solve(g, arg)
    case 'tools':
      if (!arg) return [
        {type:'data', text:Object.entries(tools).map(([name,[label]]) => ('tools ' + name).padEnd(18) + label).join('\n')},
        warn(uploadWarning),
        info('Lokal öffnen - GIMP für Bilder, Audacity für Ton, Windows-Explorer für Dateien und Eigenschaften, optional 7-Zip für Archive.')]
      if (!Object.hasOwn(tools, arg)) return [warn('Werkzeug unbekannt. Gebt tools ein.')]
      return [...(arg === 'jimpl' ? [warn(uploadWarning)] : []), action('tool', tools[arg][1])]
    case 'log': case 'bericht':
      g.editor = cmd
      return [action('edit')]
    case 'nachtrag':
      if (!g.extra) {
        g.extra = true
        return advance(g)
      }
      return [info(g.seen.includes('tilt') ? 'Nachtrag abgeschlossen. Mit status nachlesen.' :
        'Nachtrag läuft - ' + nextCommands(g).join('    oder    '))]
    default: return [action(cmd)]
  }
}

export function logbook(g) {
  const lines = ['LUMA - Ermittlungslogbuch']
  if (g.team.trim()) lines.push('Team - ' + g.team)
  for (const id of unlocked(g)) {
    lines.push('', id ? clue(g,id) : 'Tutorial', names(id))
    fields.forEach((field, i) => {
      const note = g.notes[id]?.[i]
      if (note?.trim()) lines.push(field, note)
    })
  }
  if (g.report.trim()) lines.push('', 'Radio Falkenbrück', g.report)
  return lines.join('\n') + '\n'
}
