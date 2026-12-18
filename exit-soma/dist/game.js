// Kleine, geschlossene Befehlssprache. Spiellogik ohne DOM.
const requirements = [[],[],[1],[1],[2,3],[4],[5]]
const ids = [1,2,3,4,5,6]
function available(done) {
  return ids.filter(id=>requirements[id].every(x=>done.includes(x)))
}
function checksum(text) {
  let n = 0
  for (const char of text) n = (Math.imul(n, 31) + char.charCodeAt(0)) >>> 0
  return n
}
const options = [['p','h1'],['licht','still'],['p','h1'],['licht','still'],
  ['h1','p','.licht','.still'],['color','background-color']]
function preview(value) {
  const [a,b,c,d,selector,prop] = value.split(' ')
  return [[a,b],[c,d]].map(([tag,cls])=>{
    const hit = selector===tag || selector==='.'+cls
    return {tag,cls,ink:hit && prop==='color',bg:hit && prop==='background-color'}
  })
}
const clean = s=>s.trim().replace(/\s+/gu,' ')
const normalHex = s=>s.replace(/^0x/i,'').toUpperCase()
function judge(id, raw, target) {
  const s = clean(raw).toUpperCase()
  const check = (v,reason)=>({ok:checksum(v)===target,reason})
  const bad = {ok:false,format:true}
  if (!s || s.length>200) return bad
  switch(id) {
    case 0: return {ok:s==='AN',reason:'Das ist noch nicht der Zustand der Lampe. Probiert solve AN.'}
    case 1: {
      const match = /^([A-D])\s*0*(\d{1,4})(?:[.,]0+)?\s*(M|METER)?$/.exec(s)
      return match?check(match[1]+' '+Number(match[2]),'Welche Messreihe passt zur gesamten Fahrt, auch zum Halt?'):bad
    }
    case 2: return /^[A-Z]{4}$/.test(s.replaceAll(' ','')) ?
      check(s.replaceAll(' ',''),'Vergleicht die Reihenfolge der Zahlen mit der Zeichenfolge. Ist das wirklich das empfangene Paket?'):bad
    case 3: {
      const m = /^(\d+(?: \d{3})*(?:[.,]\d+)?)\s*([KMGT]?I?B|BYTE)\s*([A-D])$/i.exec(clean(raw))
      if (!m || /^ib$/i.test(m[2])) return bad
      if (m[2].endsWith('b')) return {...bad,reason:'B bedeutet Byte, b bedeutet Bit. Gebt die Größe in Byte oder einer passenden größeren Einheit an.'}
      const [whole,frac=''] = m[1].replaceAll(' ','').split(/[.,]/)
      const unit = m[2].toUpperCase()
      const power = 'KMGT'.indexOf(unit[0])+1
      const scale = (unit.includes('I')?1024n:1000n)**BigInt(power)
      const bytes = BigInt(whole+frac)*scale
      return check(bytes%10n**BigInt(frac.length)===0n ? (bytes/10n**BigInt(frac.length))+' '+m[3].toUpperCase() : '-',
        'Prüft die Größe vor dem Clip. Passt der größte eurer Kandidaten wirklich? Achtet auf das i.')
    }
    case 4: {
      const value = s.toLowerCase(), fields=value.split(' ')
      if(fields.length!==6 || !fields.every((v,i)=>options[i].includes(v))) return bad
      const [a,b] = preview(value)
      const structure = a.tag==='p' && b.tag==='h1'
      return {value,ok:structure && b.ink && !a.ink && !a.bg && !b.bg,
        reason:structure?'Prüft Textfarbe und Hintergrund beider Zeilen. Welche Elemente trifft der Selektor?':'Welches Element bezeichnet die aktive Kamera als Hauptüberschrift?'}
    }
    case 5: {
      const m=/^([01](?: ?[01]){7}) (?:0X)?([0-9A-F]{2})$/.exec(s)
      if(!m) return bad
      const bits=m[1].replaceAll(' ','')
      return {...check(bits+' '+m[2],parseInt(bits,2)!==parseInt(m[2],16)?
        'Bits und Hexwert beschreiben verschiedene Zahlen. Prüft beide Viererblöcke.':'Die Spaltensummen passen noch nicht. An welcher Achse spiegelt ihr?'),value:bits+' '+m[2]}
    }
    case 6: {
      const m=/^([LR]) (L|R|LINKS|RECHTS|BACKBORD|STEUERBORD) ((?:0X)?[A-F0-9]{2})$/.exec(s)
      return m?check(m[1]+' '+(['L','LINKS','BACKBORD'].includes(m[2])?'LINKS':'RECHTS')+' '+normalHex(m[3]),
        'Kein Echo vom Gitter. Stimmen Tiefe und Boje? Vergleicht Blickrichtungen und prüft das ganze Byte.'):bad
    }
    default:return bad
  }
}
function fresh() {
  return {version:1,active:1,started:false,done:[],answers:{},notes:{},team:'',report:'',
    drafts:{},work:{},large:false,contrast:false,scene:null,view:'home'}
}
function valid(s) {
  const str=v=>typeof v==='string' && v.length<=5000
  const obj=v=>v && typeof v==='object' && !Array.isArray(v)
  if(!obj(s)||s.version!==1 || !Array.isArray(s.done) || s.done.length>6 ||
     ![s.started,s.large,s.contrast].every(x=>typeof x==='boolean') || ![s.team,s.report].every(str) ||
     !['home','play','log','bericht','tutorial'].includes(s.view))return false
  let done=[]
  for(const id of s.done) {
    if(done.includes(id)|| !available(done).includes(id))return false
    done.push(id)
  }
  const keys=(o,list)=>obj(o)&&Object.keys(o).every(k=>list.map(String).includes(k)&&str(o[k]))
  const open=available(done)
  if(!open.includes(s.active)||!keys(s.work,open)||!keys(s.notes,open)||!keys(s.drafts,open)||!keys(s.answers,done)||
     !done.every(i=>s.answers[i])||(!s.started&&(done.length||!['home','tutorial'].includes(s.view)))) return false
  return s.scene===null || (Number.isInteger(s.scene)&&s.scene>=0&&s.scene<3)
}
Object.assign(globalThis,{Soma:{available,checksum,options,preview,clean,judge,fresh,valid,ids}})
