import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import '../dist/game.js'
import '../dist/bord.js'
const {available,judge,fresh,valid,options}=Soma
for(const key of Object.values(Bord.files).flat())await import('../dist/daten/'+key+'.js')
const card=i=>Bord.content[Bord.files[i][0]]
const correct=(i,v)=>judge(i,v,card(i).target).ok
const hex=n=>n.toString(16).padStart(2,'0')
test('Zwei Reihenfolgen, alle Zustände einschließlich Rückkehr',()=>{
  let routes=[]
  function visit(done) {
    const open=available(done)
    assert.deepEqual(open,done.length===0?[1]:done.length<3?[1,2,3]:
      done.length===3?[1,2,3,4]:done.length===4?[1,2,3,4,5]:[1,2,3,4,5,6])
    const state={...fresh(),started:true,done,answers:Object.fromEntries(done.map(i=>[i,'x']))}
    for(const i of [1,2,3,4,5,6,7])assert.equal(valid({...state,active:i}),open.includes(i))
    if(done.length===6)routes.push(done.join(''))
    for(const i of open.filter(i=>!done.includes(i)))visit([...done,i])
  }
  visit([])
  assert.deepEqual(routes,['123456','132456'])
  for(const partial of [{version:2},{scene:3},{notes:{2:'Text'}},{done:[1,1]},{view:'xxx'},{done:[4]},{team:1},{report:[]},{work:{1:9}}])
    assert(!valid({...fresh(),...partial}))
})
test('Eingaben, Einheiten, Formfehler und Kontrollfälle',()=>{
  const answers=[
    ['C 76','c76m',' C   076,0 Meter '],
    ['HECK','h e C k','heck'],
    ['1 GB C','0,001 TB c','1000 MB C','1 000 000 kB C','1 000 000 000 B C','976562.5 KiB C','953,67431640625 MiB c'],
    ['p licht h1 licht h1 color','p still h1 licht .licht color'],
    ['0010 1101 0x2d','00101101 2D'],
    ['l rechts b4',' L   R   0xB4','L Steuerbord B4']
  ]
  const bad=[['76 C','A 76','C 72','C 76 cm'],['HOCH','HECK!','HEK','KCEH'],
    ['1 Gb C','1 GiB C','1000 MB A','1000 MB D','1000 MB B','1 GB','C 1 GB','1.000000000001 GB C','1 GB  C D'],
    ['p still h1 licht .licht','script licht h1 still .still color'],
    ['00101101 2','0010110 2D','00101101 D2','01001101 2D'],['L rechts 2D','R links B4','L links 4B','L rechts B','L RECHTS B4!']]
  for(let i=1;i<=6;i++){
    for(const v of answers[i-1])assert(correct(i,v),v)
    for(const v of ['',card(i).example,...bad[i-1]])assert(!correct(i,v),v)
    assert.equal(card(i).hints.length,4)
  }
  for(const letter of 'ABCD')for(let n=0;n<100;n++)assert.equal(correct(1,letter+n),letter==='C'&&n===76)
})
test('Alle 128 Webentwürfe, erfolgreicher Typ und beide Klassen',()=>{
 let count=0,total=0
 const visit=parts=>{
   if(parts.length<6)return options[parts.length].forEach(x=>visit([...parts,x]))
   const [a,b,c,d,selector,prop]=parts
   const expected=a==='p'&&c==='h1'&&prop==='color'&&(selector==='h1'||(b!==d&&selector==='.'+d))
   assert.equal(correct(4,parts.join(' ')),expected)
   if(expected)count++
   total++
 }
 visit([])
 assert.equal(total,128);assert.equal(count,6)
})
test('Pixel aus Spiegelbild und Spaltensummen, alle 65536 Paare und 1024 Funksprüche',()=>{
  const rows=card(5).data.split('\n').slice(1,7).map(l=>l.trim().split(/\s+/).slice(1).map(Number))
  const bits=rows[5].map((n,c)=>n-rows[0][c]-rows[1][c]-rows[2][c]-rows[4][c]).join('')
  assert.equal(bits,rows[1].join(''))
  assert.equal(bits,'00101101')
  for(let b=0;b<256;b++){
    for(let n=0;n<256;n++)assert.equal(correct(5,b.toString(2).padStart(8,'0')+' '+hex(n)),b===45&&n===45)
    for(const side of ['links','rechts'])for(const ch of 'LR')
      assert.equal(correct(6,ch+' '+side+' '+hex(b)),ch==='L'&&side==='rechts'&&b===180)
  }
  assert.equal(parseInt([...bits].reverse().join(''),2),180)
})
test('Startdaten und Auslieferung',()=>{
  assert.deepEqual(readdirSync('dist').sort(),['app.js','bord.js','daten','game.js','index.html','meer.svg','soma.svg','sonne.svg','style.css'])
  assert.deepEqual(readdirSync('dist/daten').sort(),Object.values(Bord.files).flat().map(x=>x+'.js').sort())
  for(const file of ['app.js','bord.js','game.js','index.html','style.css']){
    assert.doesNotMatch(readFileSync('dist/'+file,'utf8'),/LUMA|HECK|00101101|L RECHTS B4|1000000000 C|C 76\b/)
  }
})
test('Relative Verweise der Unterlagen und Spielressourcen',async()=>{
  const {existsSync}=await import('node:fs')
  const {dirname,resolve}=await import('node:path')
  for(const file of ['README.md','KONZEPT.md','ToDo.md','lehrkraft/README.md','design/README.md','dist/index.html','dist/style.css']){
    const source=readFileSync(file,'utf8')
    for(const [,link] of source.matchAll(/(?:\]\(|(?:src|href)="|url\()([^"\s)]+)/g)){
      if(/^(?:https?:|data:)/.test(link))continue
      assert(existsSync(resolve(dirname(file),link.split('#')[0])),file+' · '+link)
    }
  }
})
