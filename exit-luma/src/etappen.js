import { archive, scenes, packages, facts } from './archiv.js'

// Die Freigabe im Spiel folgt erst beim Lesen der letzten Seite einer Szene.
// Für den Spielstand genügen die bereits gelösten IDs und der Stand der Sendung.
export function needed(solved, broadcast, extra) {
  const keys = [...solved]
  for (const [a,b] of [[2,3],[4,5],[8,9]]) {
    if (solved.includes(a) && solved.includes(b)) keys.push('pair'+a)
  }
  if (broadcast) keys.push('radio')
  if (extra) keys.push('extra')
  return keys
}

const loaded = new Set()
export async function prepare(keys, fetchFile = fetch) {
  await Promise.all(keys.filter(k=>!loaded.has(k)).map(async key=>{
    const response = await fetchFile(packages[key])
    if (!response.ok) throw Error('Archiv nicht verfügbar')
    const stream = response.body.pipeThrough(new DecompressionStream('gzip'))
    const data = await new Response(stream).json()
    if (String(data.key) !== String(key)) throw Error('Falscher Abschnitt')
    Object.assign(archive,data.archive)
    Object.assign(scenes,data.scenes)
    Object.assign(facts,data.facts)
    loaded.add(key)
  }))
}
