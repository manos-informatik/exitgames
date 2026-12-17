import { archive, scenes } from './archiv.js'

// Nur Formate und Fragen werden angezeigt. Der gesamte normalisierte Text muss passen.
export const tasks = [
  ['Was meldet die Verbindung?', 'WORT', /^\S+$/, /^steht$/],
  ['Wann kam die erste Warnung?', 'HH:MM:SS', /^\d{1,2}:\d\d:\d\d$/, /^0?8:16:54$/],
  ['Welche Kamera hat den Wagen wann aufgenommen?', 'KENNUNG HH:MM:SS', /^\S+ \d{1,2}:\d\d:\d\d$/, /^west-?04 0?8:16:40$/],
  ['Was für eine Datei ist das und welches Wort steht darin?', 'DATEITYP WORT', /^\S+ \S+$/, /^png (drei|3)$/],
  ['Welches Wort wurde gefunkt?', 'KLARTEXT', /^\S+$/, /^notstrom$/],
  ['Welches Gebäude hat Vorrang und wie viele große Fenster sind oben hell?', 'GEBÄUDE ANZAHL', /^\S+ \S+$/, /^(klinik|krankenhaus) (6|sechs)$/],
  ['Welche ID gehört zu euren beiden Funden? Welcher Status galt zuletzt?', 'ID STATUS', /^\S+ \S+$/, /^k8 ruhemodus$/],
  ['Welche Konfigurationsdatei hat LUMA geladen und wann müsste die Übungsnachricht erscheinen?', 'DATEINAME HH:MM:SS', /^\S+\.\S+ \d{1,2}:\d\d:\d\d$/, /^s(ue|ü)d\.cfg 0?8:17:06$/],
  ['Wie lautet die Funkkennung?', 'FUNKKENNUNG', /^[a-z]\d$/, /^m7$/],
  ['Welcher Fehler und welche Bandnummer stehen auf dem passenden Beleg?', 'FEHLER BANDNUMMER', /^\S+ \S+ (band )?\d+$/, /^profil verwechselt (band )?17$/],
  ['Welches Kürzel gehört zu unserer Aufnahme?', 'KÜRZEL', /^[a-z]{2}$/, /^rh$/]
]

export const investigations = {
  6: {
    questions: ['Was lässt sich im Hexdump lesen?', 'Welcher Vorgang passt zu beiden Funden?', 'Was war sein letzter Status?'],
    findings: [['Spur 04','NOTSTROM'],['Spur 05','KLINIK']]
  },
  7: {
    questions: ['Welche .cfg-Datei hat LUMA geladen?', 'Warum gab es bei 61 % Last Alarm?', 'Wann müsste die Übungsnachricht erscheinen?'],
    findings: [['08:16:54','Alarm bei 61 % Last'],['08:17:07','K8 im Ruhemodus']]
  },
  10: {
    questions: ['Wo im Brückenbild müsst ihr suchen?', 'Was verrät Neles Randnotiz über die Farbwerte?', 'Welche zwei Buchstaben lest ihr?'],
    findings: [['Spur 08','Funkplatz M7'],['Spur 09','Band 17']]
  }
}

// Beispiele enthalten keine Falldaten. Erkenntnisse erscheinen erst nach der Lösung.
export const examples = ['bereit', '12:34:56', 'NORD-01 12:34:56', 'JPG MOND', 'MORGEN',
  'SCHULE 4', 'A1 PAUSE', 'test.cfg 12:34:56', 'A1', 'KABEL DEFEKT 42', 'AB']
const formats = [
  'Gebt das zweite Wort der Datei ein.', 'Die Uhrzeit braucht Stunden, Minuten und Sekunden.',
  'Gebt zuerst die Kamerakennung und dann die Uhrzeit mit Sekunden ein.',
  'Gebt zuerst den Dateityp und dann das Wort ein.', 'Gesucht ist ein einziges Wort.',
  'Gebt das Gebäude und danach die Anzahl ein.', 'Gebt die ID und danach den Status ein.',
  'Gebt den Dateinamen mit .cfg und die berechnete Uhrzeit der Übungsnachricht ein.',
  'Die Kennung besteht aus einem Buchstaben und einer Ziffer.',
  'Gebt zwei Wörter für den Fehler und danach die Bandnummer ein.', 'Gesucht sind zwei Buchstaben.'
]
export const lessons = [null,
  ['Protokolle', 'Zeitstempel zeigen, in welcher Reihenfolge Ereignisse erfasst wurden.'],
  ['Metadaten', 'Aufnahme und Export eines Fotos können verschiedene Zeitstempel haben.'],
  ['Dateisignaturen', 'Die ersten Bytes können ein Dateiformat verraten, auch wenn die Endung irreführt.'],
  ['Codierung und Verschlüsselung', 'Base64 codiert Daten. Bei der Caesar-Verschlüsselung bestimmt ein Schlüssel die Verschiebung.'],
  ['Tonwerte', 'Eine Tonwertkorrektur kann geringe Helligkeitsunterschiede sichtbar machen.'],
  ['Hexdump', 'Zwischen den Bytes lassen sich lesbare Zeichenfolgen finden. Die ID verbindet die Meldungen eines Vorgangs, die Uhrzeiten zeigen ihre Reihenfolge.'],
  ['Prüfsummen', 'Der SHA-256-Vergleich identifiziert das Profil. Die Zeitrechnung prüft, ob der Ablauf zu den Beobachtungen passt.'],
  ['Spektrogramme', 'Ein Spektrogramm zeigt, zu welchen Zeiten bestimmte Frequenzen im Signal vorkommen.'],
  ['Dateiaufbau', 'Hinter den Bilddaten können weitere Daten liegen, die ein Bildbetrachter nicht zeigt.'],
  ['Steganografie', 'Das letzte Bit eines Farbwerts ist bei geraden Zahlen 0 und bei ungeraden 1. Ändert man nur dieses Bit, ist der Farbunterschied kaum sichtbar.']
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
    if (key === 'window' || key === 'tilt') out.push(summary(g))
    else out.push(info('Weiter mit    ' + open(g).map(id => 'cd ' + archive[id].folder + '  –  ' + archive[id].title).join('\n             ')))
  }
  return out
}

export function validSave(save) {
  if (save?.version !== 1 || typeof save.picture !== 'boolean' || typeof save.effects !== 'boolean') return false
  for (const name of ['sound','contrast','large','focus']) {
    if (Object.hasOwn(save,name) && typeof save[name] !== 'boolean') return false
  }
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
  if (g.noteId !== undefined && (g.editor !== 'log' || !unlocked(g).includes(g.noteId))) return false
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
  solve: ['solve ANTWORT', 'Antwort zur aktuellen Spur prüfen'],
  bedienung: ['bedienung', 'Tastatur, Downloads und Werkzeugwechsel'],
  fokus: ['fokus', 'Nur Terminal anzeigen oder Ansicht zurücksetzen'],
  schrift: ['schrift', 'Schriftgröße wechseln'],
  kontrast: ['kontrast', 'Hoher Kontrast ein oder aus'],
  ton: ['ton', 'Bestätigungston ein oder aus'],
  export: ['export', 'Logbuch als Textdatei speichern'],
  bild: ['bild', 'Panorama ein- oder ausklappen'],
  effekte: ['effekte', 'Übergänge und Schreibeffekt umschalten']
}
const tutorialCommands = {start:['start','Tutorial verlassen und den Fall öffnen']}
const gameCommands = {
  status: ['status', 'Spuren, Nachrichten und Prolog nachlesen'],
  prolog: ['prolog', 'Die Geschichte erneut lesen'],
  log: ['log [NUMMER]', 'Aktuelle oder freigeschaltete Spur bearbeiten'],
  akte: ['akte', 'Alle eigenen Einträge und Erkenntnisse lesen'],
  reset: ['reset', 'Spielstand nach Bestätigung löschen']
}
const finalCommands = {
  bilanz: ['bilanz', 'Auswertung erneut lesen'],
  bericht: ['bericht', 'Radiotext bearbeiten'],
  nachtrag: ['nachtrag', 'Drei weitere Rätsel im Archiv starten oder fortsetzen']
}
const available = g => ({...shell, ...common, ...(g.dir ? gameCommands : tutorialCommands), ...(complete(g) ? finalCommands : {})})
const info = text => ({ type:'info', text })
export const warn = text => ({ type:'warn', text })
const action = (name, value) => ({ action: name, value })
const inaccessible = warn('Hier nicht gefunden. Prüft die Namen mit ls.')
const unknown = warn('Befehl unbekannt. Mit help seht ihr alle Befehle. Antworten beginnt ihr mit solve.')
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
  if (!shape.test(answer)) return [warn(formats[id] + '\nsolve ' + format + '   Beispiel: solve ' + examples[id])]
  if (!correct.test(answer)) return [{...warn('Die Antwort passt noch nicht zu den Belegen. Prüft eure Fundstelle.'), retry:true}]
  if (!id) return [{type:'success',text:'✓ Verbindung bestätigt. Mit solve reicht ihr eure Antwort ein.'}]
  g.solved.push(id)
  return advance(g)
}

// Genau ein fehlendes, zusätzliches, vertauschtes oder falsches Zeichen.
function nearby(word, names) {
  if (word.length < 3 || word.includes('/')) return
  return names.find(name => {
    if (Math.abs(name.length-word.length)>1) return false
    let i = 0
    while (i < name.length && name[i] === word[i]) i++
    const a = name.slice(i), b = word.slice(i)
    return a.slice(1) === b || b.slice(1) === a || a.slice(1) === b.slice(1) ||
      (a[0] === b[1] && a[1] === b[0] && a.slice(2) === b.slice(2))
  })
}
function fileCommand(g, cmd, args) {
  const file = archive[g.dir].files.find(f => f.name === args.at(-1))
  if (!file) {
    const match = nearby(args.at(-1), archive[g.dir].files.map(f=>f.name))
    return [match ? warn('Datei nicht gefunden. Meint ihr „' + match + '“? Tab ergänzt Namen.') : inaccessible]
  }
  if (cmd === 'get') return [action('download', file)]
  if (file.text === undefined) return [info('Bitte als Kopie untersuchen - get ' + file.name)]
  if (cmd === 'cat') return [{type: file.name === 'auftrag.txt' ? 'auftrag' : 'data', text: file.text}]
  const hits = file.text.split('\n').filter(line => line.toLowerCase().includes(args[0]))
  return hits.length ? [{type:'data', text:hits.join('\n')}] : [info('Keine Treffer.')]
}

const invitation = '„Wer hat den Satz mit der Küche geschrieben?“, fragt Nele.\n' +
  'Lust auf drei weitere Rätsel im Archiv? Tippt nachtrag und drückt Enter.'

export function summary(g) {
  const end = g.seen.includes('tilt')
  return {type:'summary', label:end ? 'Nachtrag abgeschlossen' : 'Hauptfall gelöst',
    text:'✓ 7 von 7 Hauptspuren' + (end ? ' und 3 von 3 Zusatzspuren' : '') +
      (g.extra ? '' : '\n' + invitation + '\n') +
      '\n' + g.solved.filter(id=>end || id<=7).sort((a,b)=>a-b).map(id=>lessons[id][0]).join('  /  ') +
      '\n\nWelche zwei Belege erklären den Ablauf? Was bleibt über LUMAs Absichten offen?' +
      '\nbericht   akte   log    export'}
}

function dossier(g) {
  return [{type:'info',text:'Ermittlungsakte' + (g.team ? ' – ' + g.team : '') + '\nMit log NUMMER bearbeitet ihr eine Spur.'},
    ...unlocked(g).map(id => {
      const entries = fields.flatMap((field,i) => {
        const value = g.notes[id]?.[i]
        return value?.trim() ? [field + '\n' + value] : []
      })
      return {type:'record',label:clue(g,id),text:names(id) + '\n\n' +
        (entries.join('\n\n') || 'Noch keine eigenen Notizen.') +
        (g.solved.includes(id) ? '\n\nErkenntnis – ' + lessons[id][1] : '')}
    }), ...(g.report ? [{type:'record',label:'Radiobericht',text:g.report}] : [])]
}

function status(g) {
  const now = archive[g.dir]
  return [
    {type:'map', text: unlocked(g).map(id => path(id).padEnd(15) + clue(g, id)).join('\n')},
    info('Aktuell - ' + now.title + '\n' + (g.solved.includes(g.dir) ?
      'Gelöst. ' + nextCommands(g).join('    ') : tasks[g.dir][0] + '  -  solve ' + tasks[g.dir][1])),
    ...g.seen.map(key => scenes[key]),
    ...(complete(g) ? [summary(g)] : [])
  ]
}

export function run(g, input) {
  if (pending(g)) return input === '' ? advance(g) : [info('Mit Enter weiterlesen.')]
  const [cmd, ...args] = normalize(input).split(' ')
  const arg = args.join(' ')
  const commands = available(g)
  if (!Object.hasOwn(commands, cmd)) {
    const match = nearby(cmd,Object.keys(commands))
    if (match) return [warn('Befehl unbekannt. Meint ihr „' + match + '“? Tab ergänzt Befehle.')]
    if (!g.solved.includes(g.dir) && (tasks[g.dir][2].test(normalize(input)) || /\d:\d/.test(cmd))) {
      return [warn('Eine Antwort? Gebt solve vor eurer Antwort ein. Beispiel: solve ' + examples[g.dir])]
    }
    return [unknown]
  }
  const usage = [warn('Eingabe - ' + commands[cmd][0])]
  if (['cat','get','cd','hint'].includes(cmd) && args.length !== 1 ||
      cmd === 'grep' && args.length !== 2 ||
      !['log','solve','grep','cat','get','cd','hint','help','tools'].includes(cmd) && args.length) return usage
  switch (cmd) {
    case 'help':
      if (arg) return Object.hasOwn(commands, arg) ? [info(commands[arg].join(' - '))] : [unknown]
      return [{type:'data', text:'LINUX\n' + helpList(shell) + '\n\nSPIEL\n' +
        helpList({...common, ...(g.dir ? gameCommands : tutorialCommands), ...(complete(g) ? finalCommands : {})})},
        info('Tab ergänzt Namen - ↑ ↓ Verlauf - Bild ↑ ↓ scrollen - Esc ' +
          (g.dir ? 'zurück' : 'beendet das Tutorial'))]
    case 'pwd': return [info(path(g.dir))]
    case 'ls': {
      const dirs = unlocked(g).slice(1).map(id => archive[id].folder + '/  -  ' + stateLabel(g, id))
      const files = archive[g.dir].files.map(f => f.name).join('    ')
      return [{type:'data', text:[files, ...(g.dir === 1 ? dirs : [])].join('\n')}]
    }
    case 'cd': {
      const folder = arg.replace(/\/$/,'')
      const id = g.dir && ['..','~'].includes(folder) ? 1 :
        unlocked(g).find(id => id && archive[id].folder === folder)
      if (!id) return [inaccessible]
      g.dir = id
      return [info(clue(g, id) + '\nls    cat auftrag.txt')]
    }
    case 'cat': case 'get': case 'grep': return fileCommand(g, cmd, args)
    case 'akte': return dossier(g)
    case 'bilanz': return [summary(g)]
    case 'bedienung': return [info([
      'Tab ergänzt Befehle oder Dateinamen. ↑ ↓ holen frühere Eingaben zurück.',
      'Bild ↑ ↓ scrollt im Verlauf. F2 wechselt zur Lesehilfe und zurück.',
      'get DATEI fordert eine Kopie an. Strg + J öffnet die Downloads in Chrome.',
      'tools zeigt die Werkzeuge. tools NAME öffnet ein Webwerkzeug in einem neuen Tab.',
      'Strg + Tab wechselt den Browsertab. Alt + Tab wechselt das Programm.',
      'Öffnet die Kopie über Datei → Öffnen oder zieht sie ins Werkzeug.',
      uploadWarning, 'Ansicht: bild, fokus, schrift, kontrast, effekte. Bestätigungston: ton.'
    ].join('\n'))]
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
      if (arg) {
        if (!g.dir || !/^\d{1,2}$/.test(arg) || !unlocked(g).includes(Number(arg))) return usage
        g.noteId = Number(arg)
      }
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
