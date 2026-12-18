import { archive, scenes, facts } from './archiv.js'
import { check } from './check.js'
import { needed } from './etappen.js'

// Frage, Eingabeformat und Formprüfung. Nur bei passender Form den gesamten Wert prüfen.
export const tasks = [
  ['Was meldet die Verbindung?', 'WORT', /^\S+$/],
  ['Wann kam die erste Lastwarnung? Wie viele Sekunden bis Licht aus?', 'HH:MM:SS SEKUNDEN', /^\d{1,2}:\d\d:\d\d \d+$/],
  ['Welche Kamera, Aufnahmezeit und Exportzeit gehören zum Wagen?', 'KENNUNG AUFNAHME EXPORT', /^\S+( \d{1,2}:\d\d:\d\d){2}$/],
  ['Welcher Dateityp, Kontrollwert und welches Wort?', 'TYP HEX WORT', /^\S+ [0-9a-f]{4} \S+$/],
  ['Welcher Plan und welche Gruppe wurden gefunkt?', 'PLAN GRUPPE', /^\S+ \S+$/],
  ['Welches Gebäude, wie viele große helle Fenster oben und welches Feld?', 'GEBÄUDE ANZAHL FELD', /^\S+ \S+ \S+$/],
  ['Welche ID, welcher letzte Status und wann?', 'ID STATUS HH:MM:SS', /^\S+ \S+ \d{1,2}:\d\d:\d\d$/],
  ['Welche Datei, welches Hashende und wann kam die Nachricht?', 'DATEI HASHENDE HH:MM:SS', /^\S+\.cfg [0-9a-f]{8} \d{1,2}:\d\d:\d\d$/],
  ['Wie lautet die Funkkennung?', 'FUNKKENNUNG', /^[a-z]\d$/],
  ['Wo beginnt das ZIP? Welcher Fehler und welches Band?', 'ADRESSE FEHLER BAND', /^(?:0x[\da-f]+|\d+) \S+ \S+ (band )?\d+$/],
  ['Welches Kürzel und welcher Kontrollbuchstabe?', 'KÜRZEL KONTROLLE', /^[a-z]{2} [a-z]$/]
]
export const investigations = {
  6: ['Was lässt sich im Hexdump lesen?', 'Welcher Vorgang passt zu beiden Funden?', 'Wann galt welcher letzte Status?'],
  7: ['Welche .cfg-Datei und welche acht fehlenden Hexziffern?', 'Warum gab es bei 61 % Last Alarm?', 'Wann müsste die Übungsnachricht erscheinen?'],
  10: ['Wo im Brückenbild müsst ihr suchen?', 'Was verrät Neles Randnotiz über die Farbwerte?', 'Welches Kürzel und welcher Kontrollbuchstabe?']
}
export const examples = ['bereit', '12:34:56 11', 'NORD-01 12:34:56 12:44:12', 'JPG A308 MOND', 'MORGEN ADLER',
  'SCHULE 4 T15', 'A1 PAUSE 12:34:56', 'test.cfg a1b2c3d4 12:34:56', 'A1', '0x1F KABEL DEFEKT 42', 'AB C']
const formats = [
  'Gebt das zweite Wort der Datei ein.', 'Uhrzeit mit Sekunden, dann Abstand in Sekunden.',
  'Kamerakennung, dann zwei Uhrzeiten mit Sekunden.',
  'Dateityp, vier Hexziffern ohne Leerzeichen und Wort.', 'Zwei Wörter, zuerst der Plan.',
  'Gebäude, Anzahl und Feldkennung.', 'ID, Status und Uhrzeit mit Sekunden.',
  'Datei mit .cfg, acht Hexziffern und Uhrzeit mit Sekunden.',
  'Die Kennung besteht aus einem Buchstaben und einer Ziffer.',
  'Startadresse (dezimal oder mit 0x), zwei Wörter und Bandnummer.', 'Zwei Buchstaben, ein Leerzeichen und ein Kontrollbuchstabe.'
]
const reflect = [null, 'Welche Warnung betrifft wirklich das Netz?', 'Welches Datum beschreibt nur den Export?',
  'Habt ihr den Kontrollwert aus dem Dateikopf abgelesen?', 'Passen Kanal, RX und Teilnummer?',
  'Welche Kamera gehört zur Schranke?', 'Gehören Plan, Ziel und Zeit zur selben ID?',
  'Habt ihr die unveränderte Datei geprüft und beide Zeitabstände berücksichtigt?',
  'Welcher Zeitbereich gehört zum Wagen?', 'Wo beginnt der Anhang und welche Nummer trägt der Beleg?',
  'Passen Farbe, Zeile und Leserichtung?']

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
  dir, solved: [], broadcast: false, extra: false, seen: [], team: '', notes: {}, report: '', editor: '', elapsed: 0
})
export const initial = () => ({version: 2, game: null, picture: true, effects: true})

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
    if (id === 7 && g.broadcast) {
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
    if (key === 'reply7') out.push(info('Redaktion    bericht – schreiben    sendung – direkt zu Ben'))
    else if (key === 'window' || key === 'tilt') out.push(summary(g))
    else out.push(info('Weiter mit    ' + open(g).map(id => 'cd ' + archive[id].folder + '  –  ' + archive[id].title).join('\n             ')))
  }
  return out
}

export function validSave(save) {
  if (save?.version !== 2 || typeof save.picture !== 'boolean' || typeof save.effects !== 'boolean') return false
  for (const name of ['sound','contrast','large','focus']) {
    if (Object.hasOwn(save,name) && typeof save[name] !== 'boolean') return false
  }
  const g = save.game
  if (g === null) return true
  if (!g || !Array.isArray(g.solved) || !Array.isArray(g.seen) || typeof g.extra !== 'boolean' || typeof g.broadcast !== 'boolean' ||
      !['','log','bericht'].includes(g.editor) || typeof g.team !== 'string' || typeof g.report !== 'string' ||
      !g.notes || typeof g.notes !== 'object' || Array.isArray(g.notes) ||
      !Number.isSafeInteger(g.elapsed) || g.elapsed < 0 || g.elapsed > 8.64e15 - 86_400_000) return false
  // Rekonstruktion verhindert inkonsistente Paare oder übersprungene Szenen.
  const check = newGame()
  for (const id of g.solved) {
    if (!open(check).includes(id)) return false
    check.solved.push(id)
    if (id === 7) {
      check.broadcast = g.broadcast
      check.extra = g.extra
    }
    check.seen = timeline(check)
  }
  if (g.broadcast !== check.broadcast || (g.broadcast && !g.seen.includes('clocks')) ||
      g.extra !== check.extra || (g.extra && !g.seen.includes('extra')) ||
      !unlocked(g).includes(g.dir) || g.dir === 0 ||
      !g.seen.every((key, i) => key === check.seen[i]) || g.seen.length > check.seen.length ||
      (g.solved.length && !g.seen.includes('reply' + g.solved.at(-1))) ||
      (pending(g) && (g.editor || g.dir !== g.solved.at(-1))) ||
      ((g.editor === 'bericht' || g.report) && !g.solved.includes(7))) return false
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
  hilfe: ['hilfe 1 / hilfe 2', 'Wie hint 1 oder hint 2'],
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
  zeitlinie: ['zeitlinie', 'Belegte Ereignisse chronologisch lesen'],
  status: ['status', 'Spuren und Nachrichten nachlesen'],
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
const closing = g => complete(g) ? finalCommands : g.solved.includes(7) ?
  {bericht:finalCommands.bericht,sendung:['sendung','Bens Korrektur hören, auch ohne Bericht']} : {}
const available = g => ({...shell, ...common, ...(g.dir ? gameCommands : tutorialCommands), ...closing(g)})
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
      if (cmd === 'cd' && !g.dir) list = ['probe','..','~']
      if (cmd === 'cd' && g.dir) list = ['~','..', ...unlocked(g).slice(1).map(id => archive[id].folder)]
      if (cmd === 'help') list = choices
      if (cmd === 'tools') list = Object.keys(tools)
      if (cmd === 'hint' || cmd === 'hilfe') list = ['1', '2']
      if ((g.dir || g.practiceFolder) && ['get','cat'].includes(cmd)) list = archive[g.dir].files.map(f => f.name)
    }
    if ((g.dir || g.practiceFolder) && cmd === 'grep' && args.length === 2) list = archive[g.dir].files.map(f => f.name)
  }
  return list.filter(item => item.startsWith(args.at(-1) ?? cmd))
}

function normalizeAddress(id,answer) {
  return id===9 ? answer.replace(/^0x0+(?=[0-9a-f])/,'0x') : answer
}
function matches(id,answer) {
  return id ? archive[id].checks.includes(check(id,normalizeAddress(id,answer))) : answer === 'steht'
}

// Vor der Zustandsänderung laden. Bei einem Netzfehler bleibt die Eingabe wiederholbar.
export function prerequisites(g,raw) {
  if (!g || !g.dir || pending(g)) return []
  const cmd=normalize(raw)
  if (cmd==='sendung' && g.solved.includes(7) && !g.broadcast) return ['radio']
  if (cmd==='nachtrag' && complete(g) && !g.extra) return ['extra']
  if (cmd.startsWith('solve ') && !g.solved.includes(g.dir) && matches(g.dir,cmd.slice(6))) {
    return needed([...g.solved,g.dir],g.broadcast,g.extra)
  }
  return []
}

function solve(g, answer) {
  const id = g.dir
  if (g.solved.includes(id)) return [info('Bereits gelöst')]
  const [,format, shape] = tasks[id]
  if (!shape.test(answer)) return [warn(formats[id] + '\nsolve ' + format + '   Beispiel: solve ' + examples[id])]
  if (!matches(id,answer)) return [{...warn('Die Antwort passt noch nicht zu den Belegen. Prüft eure Fundstelle.'), retry:true, reflection:reflect[id]}]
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
  if (!g.dir && !g.practiceFolder) return [info('Wechselt mit cd probe in den Übungsordner.')]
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
      'Gelöst. ' + (g.solved.includes(7) && !g.broadcast ? 'bericht    sendung' : nextCommands(g).join('    ')) : tasks[g.dir][0] + '  -  solve ' + tasks[g.dir][1])),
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
  if (['cat','get','cd','hint','hilfe'].includes(cmd) && args.length !== 1 ||
      cmd === 'grep' && args.length !== 2 ||
      !['log','solve','grep','cat','get','cd','hint','hilfe','help','tools'].includes(cmd) && args.length) return usage
  switch (cmd) {
    case 'help':
      if (arg) return Object.hasOwn(commands, arg) ? [info(commands[arg].join(' - '))] : [unknown]
      return [{type:'data', text:'LINUX\n' + helpList(shell) + '\n\nSPIEL\n' +
        helpList({...common, ...(g.dir ? gameCommands : tutorialCommands), ...closing(g)})},
        info('Tab ergänzt Namen - ↑ ↓ Verlauf - Bild ↑ ↓ scrollen - Esc ' +
          (g.dir ? 'zurück' : 'beendet das Tutorial'))]
    case 'pwd': return [info(g.practiceFolder?'~/tutorial/probe':path(g.dir))]
    case 'ls': {
      if (!g.dir && !g.practiceFolder) return [{type:'data',text:'probe/'}]
      const dirs = unlocked(g).slice(1).map(id => archive[id].folder + '/  -  ' + stateLabel(g, id))
      const files = archive[g.dir].files.map(f => f.name).join('    ')
      return [{type:'data', text:[files, ...(g.dir === 1 ? dirs : [])].join('\n')}]
    }
    case 'cd': {
      const folder = arg.replace(/\/$/,'')
      if (!g.dir) {
        if (!['probe','..','~'].includes(folder)) return [inaccessible]
        g.practiceFolder = folder==='probe'
        return [info(g.practiceFolder?'~/tutorial/probe':'~/tutorial')]
      }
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
    case 'zeitlinie': {
      const rows=g.solved.flatMap(id=>facts[id] || []).sort(([a],[b])=>a.localeCompare(b))
      return [{type:'data',text:rows.length ? rows.map(row=>row.join('  ')).join('\n') : 'Noch keine gesicherten Zeiten.'}]
    }
    case 'sendung':
      g.broadcast=true
      g.dir=7
      return advance(g)
    case 'hilfe': case 'hint':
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
