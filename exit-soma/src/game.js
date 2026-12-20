// Ohne DOM. Die bestätigten Werte sind von veränderlichen Entwürfen getrennt.
;(()=>{
const requirements=[[],[],[1],[1],[2,3],[4],[5]]
const ids=[1,2,3,4,5,6]
const available=done=>ids.filter(i=>requirements[i].every(x=>done.includes(x)))
const clean=s=>s.trim().replace(/\s+/gu,' ')
const answer=s=>clean(s).replace(/^solve(?: |$)/i,'')
const options=[['p','h1'],['licht','still'],['p','h1'],['licht','still'],
  ['h1','p','.licht','.still'],['color','background-color']]
function webFields(raw){
  const words=answer(raw).toLowerCase().split(' ')
  return options.map((list,i)=>words.length<=6 && list.includes(words[i])?words[i]:'')
}
function preview(raw){
  const [a,b,c,d,selector,prop]=webFields(raw)
  return [[a,b],[c,d]].map(([tag,cls])=>{
    const hit=!!selector && (selector===tag || selector==='.'+cls)
    return {tag,cls,hit,ink:hit && prop==='color',bg:hit && prop==='background-color'}
  })
}

// Erst nach der Multiplikation teilen. Auch Bruchteile eines Byte werden nie gerundet.
function bytes(size){
  const m=/^(\d+(?: \d{3})*(?:[.,]\d+)?)\s*((?:[kmgt]i?)?B|Byte)$/i.exec(clean(size))
  if(!m || m[2].endsWith('b'))return null
  const [whole,fraction='']=m[1].replaceAll(' ','').split(/[.,]/)
  const unit=m[2].toUpperCase()
  const scale=(unit.includes('I')?1024n:1000n)**BigInt('KMGT'.indexOf(unit[0])+1)
  const product=BigInt(whole+fraction)*scale, divisor=10n**BigInt(fraction.length)
  return product%divisor===0n?product/divisor:null
}
function storage(card){
  const [total,used,map,sonar]=card.tables[0].rows[0].map(bytes)
  const room=total-used-map-sonar
  const films=card.tables[1].rows.map(([name,width,size])=>({
    name,width:parseInt(width),size:bytes(size),free:room-bytes(size)
  }))
  const best=films.filter(f=>f.free>=0n).sort((a,b)=>b.width-a.width)[0]
  return {total,used,map,sonar,room,films,best}
}
function filmFields(raw){
  const text=answer(raw)
  const first=/^([A-D])\s*(.*)$/i.exec(text)
  if(first)return {name:first[1].toUpperCase(),size:first[2].trim()}
  const last=/^(.+?\D)\s*([A-D])$/i.exec(text)
  return last?{name:last[2].toUpperCase(),size:last[1].trim()}:{name:'',size:''}
}
function pixels(raw){
  const text=answer(raw)
  const m=/^([01?](?: ?[01?]){7})(?: (?:0x)?([\da-f]{0,2}))?$/i.exec(text)
  if(m)return {bits:m[1].replaceAll(' ',''),hex:(m[2]||'').toUpperCase(),valid:true}
  return {bits:(/^[01? ]{0,15}$/.test(text)?text.replaceAll(' ','').slice(0,8):'').padEnd(8,'?'),hex:'',valid:!text}
}
const group=bits=>bits.slice(0,4)+' '+bits.slice(4)
const asHex=bits=>parseInt(bits,2).toString(16).padStart(2,'0').toUpperCase()
const reverse=bits=>[...bits].reverse().join('')
const address=row=>row[0]+' · '+row[1]
function courseFields(raw){
  const [sign='',dir='',echo='',...extra]=answer(raw).toUpperCase().split(' ')
  const lever=['L','LINKS','BACKBORD'].includes(dir)?'links':['R','RECHTS','STEUERBORD'].includes(dir)?'rechts':''
  const hex=echo.replace(/^0X/,'')
  return {sign:/^[LR]$/.test(sign)?sign:'',lever,hex:/^[0-9A-F]{0,2}$/.test(hex)?hex:'',
    complete:!extra.length && /^[LR]$/.test(sign) && !!lever && /^[0-9A-F]{2}$/.test(hex)}
}
function course(row,stern){
  const sign=String.fromCharCode(row[3])
  const lever=(sign==='L')===stern?'rechts':'links'
  const bits=row[2].replaceAll(' ','')
  return {sign,lever,bits,hex:asHex(reverse(bits))}
}
function facts(cards,answers){
  return {
    frame:answers[1] && cards[1].tables[0].heads.at(-1),
    depth:answers[1]?.split(' ')[1]+' m',
    live:answers[2],stern:answers[2]?.split(' ')[0]==='HECK',
    buoy:answers[5]?.split(' ').at(-1)
  }
}
const fail=(reason,format=false)=>({ok:false,reason,format})
const pass=value=>({ok:true,value})
function judge(id,raw,card,ctx={}){
  const text=answer(raw),s=text.toUpperCase()
  if(id===0){
    const frames=ctx.pair?card.frames:card.frames.slice(0,1)
    const states=s.split(' ')
    if(states.length!==frames.length||states.some(v=>!['AN','AUS'].includes(v)))
      return fail(ctx.pair?'Hinter solve gehören zwei Angaben. Für jedes Bild einmal AN oder AUS.':'Gebt solve AN oder solve AUS ein. Zwischen den Wörtern steht ein Leerzeichen.',true)
    const mismatch=frames.findIndex((f,i)=>f.lit!==(states[i]==='AN'))
    if(mismatch<0)return pass(s)
    return fail('Bild '+(mismatch+1)+' · '+frames[mismatch].description+' Korrigiert eure Meldung und drückt Enter.')
  }
  const bad=fail('Eingabe nicht lesbar. Erwartet wird '+card.format+'.',true)
  if(text.length>220 || (!text && id!==5))return bad
  switch(id){
    case 1:{
      if(/^[A-D]$/.test(s))return fail('Die Tiefe fehlt.',true)
      const m=/^([A-D])\s*0*(\d{1,4})(?:[.,]0+)?\s*(M|METER)?$/.exec(s)
      if(!m)return bad
      const row=card.tables[0].rows.find(r=>r[0]===m[1])
      const value=m[1]+' '+Number(m[2])
      if(row.slice(1).every((n,i)=>n===card.trip[i]) && row.at(-1)===Number(m[2]))return pass(value)
      if(row.slice(1).every((n,i)=>n===card.trip[i]))return fail('Der letzte Messwert auf diesem Kanal ist ein anderer.')
      if(value==='D 76')return fail('Kanal D bleibt beim ersten Schub auf 72.')
      return fail('Messreihe und Fahrtenbuch stimmen so nicht überein.')
    }
    case 2:{
      const letters=s.replaceAll(' ','')
      if(/^[A-Z]{4}$/.test(letters))return fail('Die Spur fehlt.',true)
      if(!/^[A-Z]{6}$/.test(letters))return bad
      const row=card.tables[0].rows.find(r=>String.fromCharCode(...(r[2]+' '+r[3]).split(' '))===letters)
      if(!row)return fail('Diese Zeichenfolge steht in keinem Paket.')
      if(row[1]!=='Bord')return fail('Das Paket stammt vom Prüfgerät.')
      if(row[0]!==ctx.frame)return fail('Die Spur gehört zu Bild 17.')
      return pass(letters.slice(0,4)+' '+letters.slice(4))
    }
    case 3:{
      const {name,size}=filmFields(text)
      if(size.endsWith('b'))return fail('B steht für Byte, b für Bit. Das Laufwerk zählt Byte.',true)
      const rest=bytes(size)
      if(!name||rest===null)return bad
      const {films,best,room}=storage(card)
      const film=films.find(f=>f.name===name)
      if(name===best.name && rest===film.free)return pass(name+' '+rest+' B')
      if(rest===film.free)return fail('Die Datei passt. Die Gitterstäbe sind noch unscharf.')
      if(name==='D' && rest===best.free)return fail('Film D ist in MiB angegeben.')
      if(film.free<0n)return fail('Für diesen Film reicht der Speicher nicht.')
      if(name===best.name && rest===room)return fail('Das ist der freie Platz vor dem Laden.')
      return fail('Der freie Platz stimmt nicht mit der Belegung überein.')
    }
    case 4:{
      if(!webFields(text).every(Boolean))return bad
      const lines=preview(text),live=card.names.indexOf(ctx.live)
      if(live<0 || lines[live].tag!=='h1' || lines[1-live].tag!=='p')
        return fail('Das Livebild hat keine eindeutige Hauptüberschrift.')
      if(lines.every(l=>l.ink))return fail('Die Regel trifft beide Beschriftungen.')
      if(lines.some(l=>l.bg))return fail('Die Regel färbt die Fläche.')
      return lines[live].ink?pass(text.toLowerCase()):fail('Die Schrift über dem Livebild bleibt weiß.')
    }
    case 5:{
      const {bits,hex,valid}=pixels(text)
      if(!valid)return bad
      const rows=card.grid.map((row,r)=>[...row].map((v,c)=>v==='?'?bits[c]:v))
      for(const [r,row] of rows.entries()){
        const c=row.indexOf('?')
        if(c>=0)return fail('In Zeile '+(r+1)+', Spalte '+(c+1)+' fehlt noch ein Wert.',true)
      }
      if(hex.length!==2)return bad
      if(asHex(bits)!==hex)return fail('Bitfolge und Hexwert ergeben verschiedene Zahlen.')
      if(!rows.every((row,r)=>row.join('')===rows.at(-r-1).join('')) || rows[3].join('')!==bits ||
         !card.sums.every((sum,c)=>sum===rows.reduce((n,row)=>n+Number(row[c]),0)))
        return fail('Das Muster weicht vom Werftplan ab.')
      return pass(bits+' '+hex)
    }
    case 6:{
      const input=courseFields(text)
      if(!ctx.address)return fail('Die Adresse fehlt. Markiert eine Meldung.',true)
      if(!input.complete)return bad
      const row=card.tables[0].rows.find(r=>address(r)===ctx.address)
      const wrong=fail('Keine Freigabe. SOMA hält die Position.')
      if(!row || row[0]!==ctx.buoy || row[1]!==ctx.depth || typeof ctx.stern!=='boolean')return wrong
      const {sign,lever,bits,hex}=course(row,ctx.stern)
      if(input.sign!==sign)return wrong
      if(input.lever!==lever)return input.hex===hex?fail('Der Pfeil im Kamerabild zeigt zur anderen Seite als das Bildzeichen.'):wrong
      if(input.hex===hex)return pass([sign,lever,hex].join(' '))
      if(input.hex===asHex(reverse(bits.slice(0,4))+reverse(bits.slice(4))))return fail('Die beiden Vierergruppen sind einzeln gedreht.')
      if(input.hex===asHex(reverse(parseInt(ctx.buoy,16).toString(2).padStart(8,'0'))))return fail('Das ist die gespiegelte Kennung der Boje.')
      return fail('Der Empfänger erkennt das Muster nicht.')
    }
    default:return bad
  }
}
function fresh(){
  return {version:2,active:1,started:false,done:[],answers:{},notes:{},team:'',report:'',
    drafts:{},undo:{},panes:{},address:'',undoAddress:'',large:false,contrast:false,quiet:false,
    full:false,marked:false,hidden:false,replay:false,prolog:null,scene:null,compared:false,received:3,view:'play',frame:0}
}
function valid(s,introLength){
  const str=v=>typeof v==='string' && v.length<=5000
  const obj=v=>v && typeof v==='object' && !Array.isArray(v)
  const index=(v,n)=>Number.isInteger(v)&&v>=0&&v<n
  if(!obj(s)||s.version!==2 || !Array.isArray(s.done)||s.done.length>6 ||
    ![s.started,s.large,s.contrast,s.quiet,s.compared].every(x=>typeof x==='boolean') ||
    ![s.team,s.report,s.address,s.undoAddress].every(str)||!index(s.frame,3)||!index(s.received,1000000)||
    !(s.prolog===null || index(s.prolog,introLength)) ||
    ['full','marked','hidden','replay'].some(k=>k in s && typeof s[k]!=='boolean')||
    !['play','end','film','balance'].includes(s.view)||(!s.done.includes(6)&&s.view!=='play')||
    ![null,'short','compare','pair','second','course','passage'].includes(s.scene))return false
  const done=[]
  for(const id of s.done){
    if(done.includes(id)||!available(done).includes(id))return false
    done.push(id)
  }
  const open=available(done)
  const keys=(o,list,check=str)=>obj(o)&&Object.keys(o).every(k=>list.map(String).includes(k)&&check(o[k]))
  if(!s.started && done.length || !open.includes(s.active) || !keys(s.answers,done)||!done.every(i=>s.answers[i])||
    ![s.notes,s.drafts,s.undo].every(o=>keys(o,open)) ||
    !keys(s.panes,open,p=>obj(p)&&Object.values(p).every(v=>typeof v==='boolean'||Number.isFinite(v))))return false
  return (!s.scene || ({short:s.active===1,compare:done.includes(1),pair:open.includes(4),second:open.includes(4),passage:done.includes(6),course:s.active===6 && courseFields(s.drafts[6]||'').complete})[s.scene])
}
globalThis.Soma={ids,available,clean,answer,options,webFields,preview,bytes,storage,filmFields,pixels,group,
  address,courseFields,course,facts,judge,fresh,valid}
})()
