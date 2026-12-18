// Zwei unabhängige 32-Bit-Prüfwerte gegen versehentliche Spoiler im Quelltext.
// Keine Geheimhaltung oder Zugriffskontrolle. Läuft auch im Schulnetz ohne HTTPS.
export function check(id, text) {
  let a = 2166136261, b = 5381
  for (const char of id + '/' + text.toLowerCase()) {
    const n = char.codePointAt(0)
    a = Math.imul(a ^ n, 16777619)
    b = Math.imul(b, 33) ^ n
  }
  return (a >>> 0).toString(36) + '-' + (b >>> 0).toString(36)
}
