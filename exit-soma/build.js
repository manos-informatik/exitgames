import {mkdirSync,writeFileSync,copyFileSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {intro,glossary,report,exercise,sheets} from './lehrkraft/inhalt.js'
import {sea,surface} from './design/meer.js'
import './src/game.js'
const {available,checksum}=Soma
const stages=[]
let done=[]
while(done.length<sheets.length){
  const next=available(done).filter(id=>!done.includes(id))
  if(!next.length)throw Error('Kein Anschluss')
  done.push(...next)
  stages.push(next)
}
execFileSync('python3',['lehrkraft/pakete.py'],{input:JSON.stringify({intro,glossary,report,exercise,sheets,stages})})
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/daten',{recursive:true})
const files={}
const pack=(name,data)=>{
  const key=createHash('sha256').update(name).digest('hex').slice(0,14)
  writeFileSync('dist/daten/'+key+'.js','Bord.content["'+key+'"]='+JSON.stringify(data)+'\n')
  return key
}
for(const [n,{answer,success,...rest}] of sheets.entries()){
  const id=n+1
  files[id]=[pack('daten'+id,{id,...rest,target:answer?checksum(answer):null}),pack('antwort'+id,{id,text:success})]
}
writeFileSync('dist/bord.js','globalThis.Bord='+JSON.stringify({intro,exercise,glossary,report,files,content:{}})+'\n')
writeFileSync('dist/meer.svg',sea())
writeFileSync('dist/sonne.svg',surface())
writeFileSync('dist/soma.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 9" fill="#edfff8" shape-rendering="crispEdges">
<path d="M1 0h9v2H3v1h6v1h1v4H9v1H0V7h7V6H1V5H0V1h1Z"/>
<path fill-rule="evenodd" d="M13 0h8v1h1v7h-1v1h-8V8h-1V1h1Zm2 2v5h4V2Z"/>
<path d="M24 9V0h4v1h1v2h2V1h1V0h4v9h-3V4h-1v2h-1v1h-2V6h-1V4h-1v5Z"/>
<path fill-rule="evenodd" d="M38 9V2h1V1h1V0h7v1h1v1h1v7h-3V6h-5v3Zm3-7v2h5V2Z"/></svg>`)
for(const f of ['index.html','app.js','game.js','style.css'])copyFileSync('src/'+f,'dist/'+f)
console.log('SOMA · '+sheets.length+' Stationen, '+stages.length+' Pakete und dist/ erzeugt')
execFileSync('python3',['lehrkraft/spielzip.py'])
