import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import '../dist/game.js'
import '../dist/bord.js'
const {available,judge,fresh,valid,options,course,address,storage,facts,pixels}=Soma
for(const key of Object.values(Bord.files).flat())await import('../dist/daten/'+key+'.js')
const cards=Object.fromEntries(Soma.ids.map(i=>[i,Bord.content[Bord.files[i][0]]]))
const context={...facts(cards,{1:'C 76',2:'HECK SW',5:'00101101 2D'}),address:'2D · 76 m'}
const check=(i,v,ctx=context,card=cards[i])=>judge(i,v,card,ctx)
const correct=(...args)=>check(...args).ok
const hex=n=>n.toString(16).padStart(2,'0')
test('Zwei Reihenfolgen, geschützte Stände und getrennte Szenen',()=>{
  const routes=[]
  function visit(done) {
    const open=available(done)
    assert.deepEqual(open,done.length===0?[1]:done.length<3?[1,2,3]:
      done.length===3?[1,2,3,4]:done.length===4?[1,2,3,4,5]:[1,2,3,4,5,6])
    const state={...fresh(),started:true,done,answers:Object.fromEntries(done.map(i=>[i,'x']))}
    for(const i of [1,2,3,4,5,6,7])assert.equal(valid({...state,active:i}),open.includes(i))
    assert.equal(valid({...state,scene:'pair'}),done.length>=3)
    if(done.length===6)routes.push(done.join(''))
    for(const i of open.filter(i=>!done.includes(i)))visit([...done,i])
  }
  visit([])
  assert.deepEqual(routes,['123456','132456'])
  for(const partial of [{version:1},{scene:3},{notes:{2:'Text'}},{done:[1,1]},{view:'xxx'},{done:[4]},{team:1},{report:[]},{panes:{1:null}},{prolog:3}]){
    assert(!valid({...fresh(),...partial},Bord.intro.length))
  }
  assert(valid({...fresh(),prolog:3},4))
})
test('Funkprobe · Einzelbild, Reihenfolge und Rückmeldungen stimmen überein',()=>{
  const card=Bord.exercise
  const probe=(value,pair=false)=>judge(0,value,card,{pair})
  assert(probe('solve AN').ok&&probe('an').ok)
  assert.match(probe('solve AUS').reason,/Bild 1/)
  assert(probe('solve').format)
  assert(probe('solve AN',true).format)
  for(const a of ['AN','AUS'])for(const b of ['AN','AUS'])
    assert.equal(probe('solve '+a+' '+b,true).ok,a==='AN'&&b==='AUS')
  for(const frame of card.frames){
    const svg=readFileSync('dist/'+frame.pic+'.svg','utf8')
    assert.equal(svg.includes('url(#glow)'),frame.lit)
    assert(card.data.includes(frame.description))
  }
})
test('Eingaben, Einheiten, Formfehler und Kontrollfälle',()=>{
  const answers=[
    ['C 76','c76m',' C   076,0 Meter '],
    ['HECK SW','h e C k s W','hecksw'],
    ['C 40 MB','40 MB C','0,04 GB c','C 40 000 kB','40 000 000 B C','39062.5 KiB C','38,14697265625 MiB c'],
    ['p licht h1 licht h1 color','p still h1 licht .licht color'],
    ['0010 1101 0x2d','00101101 2D'],
    ['l rechts ac',' L   R   0xAC','L Steuerbord AC']
  ]
  const bad=[['76 C','A 76','C 72','C 76 cm','C','D 76'],['HOCH TV','HECK','HEK','HECK FB'],
    ['1 Gb C','40 Mb C','1000 MB A','D 40 MB','B 40 MB','1 GB','C 1 GB','C 40.000000000001 MB','1 GB C D','40 MiB C','A 100 MB'],
    ['p still h1 licht .licht','script licht h1 still .still color'],
    ['00101101 2','0010110 2D','00101101 D2','01001101 2D','0010?101 2D'],['L rechts 2D','R links B2','L links AC','L rechts A','L RECHTS AC!','L rechts CA','L rechts B4']]
  for(let i=1;i<=6;i++){
    for(const v of answers[i-1]){
      assert(correct(i,v),v)
      assert(correct(i,'solve '+v))
      assert(correct(i,check(i,v).value))
    }
    for(const v of ['',cards[i].example,...bad[i-1]])assert(!correct(i,v),v)
    assert.equal(cards[i].hints.length,4)
  }
  for(const letter of 'ABCD')for(let n=0;n<100;n++)assert.equal(correct(1,letter+n),letter==='C'&&n===76)
  assert.equal(storage(cards[3]).films[3].free,-6632960n)
  assert.deepEqual(pixels('solve 0010 1101 0x2d'),{bits:'00101101',hex:'2D',valid:true})
  for(const [id,value,pattern] of [[1,'C',/Welche Tiefe zeigt/],[1,'D 76',/Bild 15/],[2,'HOCH TV',/Werftprobe/],
    [2,'HECK FB',/Bild 17/],[2,'HECK',/Spur fehlt/],[3,'A 100 MB',/breitere/],[3,'D 40 MB',/MiB/],
    [3,'C 40 Mb',/Bit/],[4,'p licht h1 licht .licht color',/auch die Archivkennung/],[4,'p licht h1 still .still background-color',/Fläche/],
    [5,'00?01101 2D',/Zeile 4, Spalte 3/],[5,'00101101 D2',/verschiedene Zahlen/],
    [1,'76',/Buchstaben/],[1,'A 76',/Bild 14/],[3,'C 1040 MB',/Karte und Sonar/],[3,'C 40',/Einheit/],
    [4,'p licht schief licht h1 color',/Feld 3/],[5,'0110 1101 6D',/Spalte 2/],[5,'00101101',/Hexziffern/],
    [6,'L rechts 35',/von innen/],[6,'R rechts AC',/ASCII/],[6,'L links AC',/Schubpfeil/],[6,'L rechts CA',/Viererblock/],[6,'L rechts B4',/Bojenkennung/]]){
    assert.match(check(id,value).reason,pattern)
  }
})
test('Je sechs von 128 Entwürfen für beide Bildreihenfolgen',()=>{
  for(const flipped of [false,true]){
    const card=structuredClone(cards[4])
    if(flipped)card.names.reverse()
    let count=0,total=0
    const visit=parts=>{
      if(parts.length<6)return options[parts.length].forEach(x=>visit([...parts,x]))
      const [a,b,c,d,selector,prop]=parts
      const expected=(flipped?a==='h1'&&c==='p':a==='p'&&c==='h1')&&prop==='color'&&
        (selector==='h1'||(b!==d&&selector==='.'+(flipped?b:d)))
      assert.equal(correct(4,parts.join(' '),context,card),expected)
      if(expected){
        count++
        assert(parts.filter((v,i)=>v!==card.initial.split(' ')[i]).length>=3)
      }
      total++
    }
    visit([])
    assert.equal(total,128);assert.equal(count,6)
  }
})
test('Beide Spiegelzeilen, Summen, alle 65 536 Kombinationen',()=>{
  const card=cards[5]
  const bits=card.sums.map((sum,c)=>{
    assert.equal(card.grid.filter(row=>row[c]==='?').length,1)
    const v=sum-card.grid.filter(row=>row[c]==='1').length
    assert.equal(v,Number(card.grid[1][c]==='?'?card.grid[3][c]:card.grid[1][c]))
    return v
  }).join('')
  assert.equal(bits,'00101101')
  const broken=structuredClone(card)
  broken.sums[1]++
  assert(!correct(5,bits+' 2D',context,broken))
  for(let b=0;b<256;b++)for(let n=0;n<256;n++)
    assert.equal(correct(5,b.toString(2).padStart(8,'0')+' '+hex(n)),b===45&&n===45)
})
test('Vier Empfänger, zwei Blickrichtungen und je 1024 vollständige Funksprüche',()=>{
  const card=structuredClone(cards[6])
  const rows=cards[6].tables[0].rows
  card.tables[0].rows.reverse()
  assert(!correct(6,'L rechts AC',{...context,address:''}))
  for(const [i,row] of rows.entries()){
    const expected=['C5','B2','AC','C6'][i]
    assert.equal(course(row,true).hex,expected)
    for(const stern of [true,false]){
      const ctx={stern,depth:row[1],buoy:row[0],address:address(row)}
      const sign=row[3]===76?'L':'R'
      const lever=stern===(sign==='L')?'rechts':'links'
      for(let b=0;b<256;b++)for(const side of ['links','rechts'])for(const ch of 'LR')
        assert.equal(correct(6,ch+' '+side+' '+hex(b),ctx,card),ch===sign&&side===lever&&hex(b).toUpperCase()===expected)
      for(const other of rows)assert.equal(correct(6,[sign,lever,expected].join(' '),{...ctx,address:address(other)},card),other===row)
    }
  }
  card.tables[0].rows.find(r=>address(r)===context.address)[2]='1000 0010'
  assert(correct(6,'L rechts 41',context,card))
  assert(!correct(6,'L rechts AC',context,card))
})
test('Startdaten und getrennte Freigaben',()=>{
  assert.deepEqual(readdirSync('dist/daten').sort(),Object.values(Bord.files).flat().map(x=>x+'.js').sort())
  for(const file of ['app.js','instruments.js','bord.js','game.js','index.html','style.css']){
    assert.doesNotMatch(readFileSync('dist/'+file,'utf8'),/LUMA|HECK SW|00101101|L rechts AC|C 76\b|Ida möchte|Kreis größer/)
  }
  assert.doesNotMatch(JSON.stringify(cards[3]),/HECK|Gitter offen/)
  assert.doesNotMatch(JSON.stringify(cards[2]),/Film C|40 MB/)
  assert.doesNotMatch(JSON.stringify(cards[6]),/Ida möchte|Kreis größer/)
})

test('Die zweite Beobachtung und die Auflösung erscheinen erst in ihrer Szene',()=>{
  const success=i=>Bord.content[Bord.files[i][1]]
  const {comparison,again,realization,filmCaption}=cards[4]
  assert.match(comparison,/Rechts zwischen/)
  assert.doesNotMatch(comparison+filmCaption,/dieselbe helle Spitze|Schleife|wieder|live/i)
  assert.match(again,/dieselbe helle Spitze/)
  assert.match(realization,/letzten Sommer/)
  assert.doesNotMatch(JSON.stringify([Bord.intro,Bord.short,...[1,2,3,4,5].map(success)]),/Felsblock|Kreis größer/)
  assert.match(success(6).rescue,/Felsblock/)
  assert(success(6).frames.at(-1).endsWith('„Ich muss den Kreis größer machen.“'))
  for(const [i,n] of [1,2,14].entries()){
    const svg=readFileSync('dist/riff'+(i+1)+'.svg','utf8')
    assert.equal((svg.match(/<circle cx=/g)||[]).length,n)
    assert.match(svg,/cx="154" cy="77"/)
  }
  assert.doesNotMatch(readFileSync('dist/film.svg','utf8'),/animation|keyframes/)
})
test('Relative Verweise der Dokumentation und Spielressourcen',async()=>{
  const {existsSync}=await import('node:fs')
  const {dirname,resolve}=await import('node:path')
  for(const file of ['README.md','KONZEPT.md','lehrkraft/README.md','lehrkraft/Karten.md','design/README.md','dist/index.html','dist/style.css']){
    const source=readFileSync(file,'utf8')
    for(const [,link] of source.matchAll(/(?:\]\(|(?:src|href)="|url\()([^"\s)]+)/g)){
      if(/^(?:https?:|data:)/.test(link))continue
      assert(existsSync(resolve(dirname(file),link.split('#')[0])),file+' · '+link)
    }
  }
})
