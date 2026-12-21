import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {mkdtempSync,mkdirSync,writeFileSync,copyFileSync,rmSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {intro,glossary,exercise,sheets,briefing,short,received,captions} from './lehrkraft/inhalt.js'
import {sea,surface,illustrations} from './design/meer.js'
import './src/game.js'
execFileSync('python3',['lehrkraft/spielzip.py','--before'],{stdio:'inherit'})
const {available}=Soma
const stages=[]
let done=[]
while(done.length<sheets.length){
  const next=available(done).filter(id=>!done.includes(id))
  if(!next.length)throw Error('Kein Anschluss')
  done.push(...next)
  stages.push(next)
}
const images={...illustrations(),sonne:surface()}
const temp=mkdtempSync(join(tmpdir(),'soma-'))
try{
  const path=join(temp,'karten.json')
  writeFileSync(path,JSON.stringify({intro,glossary,exercise,sheets,briefing,received,captions,stages,images}))
  execFileSync('python3',['lehrkraft/pakete.py',path],{stdio:'inherit'})
}finally{rmSync(temp,{recursive:true})}
rmSync('dist',{recursive:true,force:true})
mkdirSync('dist/daten',{recursive:true})
const files={}
const pack=(name,data)=>{
  const key=createHash('sha256').update(name).digest('hex').slice(0,14)
  writeFileSync('dist/daten/'+key+'.js','Bord.content["'+key+'"]='+JSON.stringify(data)+'\n')
  return key
}
const scenes=[['riff1','fels','plan'],['blick','sand'],['archiv','karte'],['tafel'],['bojen','tor'],['tang','sonne','riff2','riff3']]
for(const [n,{success,...rest}] of sheets.entries()){
  const id=n+1
  const labels=Object.fromEntries(scenes[n].map(k=>[k,captions[k]]))
  files[id]=[pack('daten'+id,{id,...rest}),pack('antwort'+id,{id,...success,labels})]
}
const initial={intro,short,received,exercise,glossary,files,content:{},labels:{riff1:captions.riff1,fels:captions.fels,plan:captions.plan}}
writeFileSync('dist/bord.js','globalThis.Bord='+JSON.stringify(initial)+'\n')
for(const [key,image] of Object.entries(images))writeFileSync('dist/'+key+'.svg',image)
writeFileSync('dist/meer.svg',sea())
writeFileSync('dist/soma.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 49 9" fill="#edfff8" shape-rendering="crispEdges">
<path d="M1 0h9v2H3v1h6v1h1v4H9v1H0V7h7V6H1V5H0V1h1Z"/>
<path fill-rule="evenodd" d="M13 0h8v1h1v7h-1v1h-8V8h-1V1h1Zm2 2v5h4V2Z"/>
<path d="M24 9V0h4v1h1v2h2V1h1V0h4v9h-3V4h-1v2h-1v1h-2V6h-1V4h-1v5Z"/>
<path fill-rule="evenodd" d="M38 9V2h1V1h1V0h7v1h1v1h1v7h-3V6h-5v3Zm3-7v2h5V2Z"/></svg>`)
for(const f of ['index.html','instruments.js','app.js','game.js','style.css','favicon.svg'])copyFileSync('src/'+f,'dist/'+f)
console.log('SOMA · '+sheets.length+' Stationen, '+stages.length+' Pakete und dist/ erzeugt')
execFileSync('python3',['lehrkraft/spielzip.py'],{stdio:'inherit'})
