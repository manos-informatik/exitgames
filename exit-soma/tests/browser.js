import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {readFile,mkdtemp,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,extname} from 'node:path'
import assert from 'node:assert/strict'
import '../dist/bord.js'

const base=new URL('../dist/',import.meta.url),file=new URL('index.html',base).href
const shots=await mkdtemp(join(tmpdir(),'soma-'))
console.log('Kontrollbilder und Druckprobe',shots)
const server=createServer(async(req,res)=>{
  try{
    const path=req.url.match(/^\/(?:schule\/soma\/|zweiter\/)?((?:daten\/)?[a-z0-9.-]*)$/)?.[1]
    if(path===undefined)throw Error()
    const name=path||'index.html'
    const bytes=await readFile(new URL(name,base))
    res.writeHead(200,{'Content-Type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'}[extname(name)]})
    res.end(bytes)
  }catch{res.writeHead(404);res.end()}
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const host='http://127.0.0.1:'+server.address().port,url=host+'/schule/soma/'
const key='soma:/schule/soma/'
const browser=await chromium.launch({channel:process.env.BROWSER||'chrome'})
const errors=[]
let p
async function start(location=url,init){
  await p?.close()
  p=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce',acceptDownloads:true})
  p.setDefaultTimeout(4000)
  p.on('pageerror',err=>errors.push(err))
  p.on('request',req=>{
    if(!['blob:',host+'/', 'file:'].some(prefix=>req.url().startsWith(prefix)))errors.push(req.url())
  })
  if(init)await p.addInitScript(init)
  await p.goto(location)
  await p.waitForSelector('.hero')
}
const sel=x=>p.locator(x)
const press=k=>p.keyboard.press(k)
const shot=async n=>p.screenshot({path:join(shots,n+'.png'),fullPage:true})
const click=cmd=>sel('[data-cmd="'+cmd+'"]:visible').last().click()
const text=x=>sel(x).innerText()
const input=()=>sel('#cmd')
const wait=async q=>p.waitForSelector(q)
async function type(cmd){
  await input().fill(cmd)
  await press('Enter')
  await p.waitForFunction(()=>!document.querySelector('#cmd')?.readOnly)
}
async function download(cmd){
  const [d]=await Promise.all([p.waitForEvent('download'),type(cmd)])
  return readFile(await d.path())
}
async function copy(i){
  const name=String(i).padStart(2,'0')
  const buf=await download('get')
  assert.deepEqual(buf,await readFile(new URL('../material/'+(i?name+'/Daten':'Probe')+'.txt',import.meta.url)))
}
const answers=['','C 76 m','heck','1000 MB C','p still h1 licht .licht color','00101101 2D','L rechts B4']
async function solve(i,ans=answers[i]){
  await type('solve '+ans)
  await wait(i===6?'.end':'.play dialog[open]')
  if(i<6)assert.match(await text('#heading'),/gelöst/)
}
const checkWidth=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
try{
  await start()
  await shot('start')
  await click('prolog')
  await press('Enter')
  await shot('prolog')
  await p.reload()
  await wait('dialog[open]')
  assert.match(await text('#heading'),/2 \/ 3/)
  await press('ArrowLeft');await press('Escape')
  await click('tutorial')
  await copy(0)
  await type('solve AUS')
  assert.match(await text('#stream'),/noch nicht/)
  await type('solve AN')
  assert.match(await text('#stream'),/bestanden/)
  await press('Escape')
  await click('start')
  await shot('auftakt')
  await type('open 6')
  await type('solve C')
  await shot('fehler')
  assert.match(await text('#stream'),/Format/)
  await press('ArrowUp');assert.equal(await input().inputValue(),'solve C')
  await press('ArrowDown')
  await type('log')
  const note='Füchse & Bojen\n<em>Text</em>'
  await sel('dialog input').fill('Ö7')
  await sel('textarea').fill(note)
  await p.reload()
  assert.equal(await sel('textarea').inputValue(),note)
  await shot('log')
  await press('Escape')
  assert.doesNotMatch((await download('export')).toString(),/HECK|Boje mit Kennung|Gitter/)
  await type('help hint');await press('Escape')
  await type('tools');await press('Escape')
  const route=async dest=>{await click('open '+dest);await wait('#cmd')}
  for(let i=1;i<=6;i++){
    console.log('Station',i)
    if(i>1)await route(i)
    await copy(i)
    for(const n of ['1','2','3','alternativ']){
      await type('hilfe '+n)
      assert.match(await text('#heading'),/Hinweis|Anderer Weg/)
      await press('Escape')
    }
    if(i===2){
      await type('open 3')
      await type('open 2')
      await p.reload()
      await wait('#cmd')
      assert.match(await text('h1'),/Bild/)
    }
    if(i===4){
      const picks=sel('#builder select')
      await picks.nth(1).selectOption('still')
      await picks.nth(2).selectOption('h1')
      await picks.nth(4).selectOption('.licht')
      await p.reload()
      await wait('#builder')
      assert.equal(await picks.nth(2).inputValue(),'h1')
      await shot('web')
      await sel('#builder button').last().click()
      await wait('dialog[open]')
      await press('Escape')
      await type('solve p licht h1 licht h1 color')
      assert.match(await text('#stream'),/Gültige/)
      await type('status')
      assert((await text('#body')).includes(answers[4]))
      await press('Escape')
      continue
    }
    if(i===5){
      for(const j of [2,4,5,7]){
        await sel('.raster button').nth(j).focus()
        await press('Space')
      }
      await sel('#hex').fill('2D')
      assert.equal(await input().inputValue(),answers[5])
      await p.reload()
      await wait('#hex')
      assert.equal(await sel('#hex').inputValue(),'2D')
      await shot('pixel')
      await sel('#builder button').last().click()
      await wait('dialog[open]')
      continue
    }
    if(i===6){
      await shot('finale')
      await click('ascii')
      assert.match(await text('#body'),/L 76/)
      await press('Escape')
    }
    await solve(i)
  }
  await shot('ende')
  await p.reload()
  await wait('.end')
  await click('bericht')
  await sel('textarea').fill('Die Spalte bestimmt die Bedeutung.')
  await press('Escape')
  await click('open 6')
  const exported=(await download('export')).toString()
  for(const word of ['Ö7',note,'Spalte bestimmt','SOMA ist frei'])assert(exported.includes(word))
  await p.goto(host+'/zweiter/')
  await wait('.hero');assert.match(await text('.hero'),/Mission starten/)
  await p.goto(url);await wait('.end')
  await click('open 6')
  for(const value of [null,'Reset ja','RESET JA']){
    await type('reset')
    if(!value)await press('Escape')
    else{await sel('dialog input').fill(value);await press('Enter')}
    await wait(value==='RESET JA'?'.hero':'#cmd')
  }
  await click('start')
  assert(!await sel('[data-cmd="open 2"]').count())
  await start(file)
  await p.context().setOffline(true)
  await click('start')
  for(const i of [1,3,2,4,5,6]){
    if(i>1)await route(i)
    await solve(i,i===3?'0,001 TB C':i===4?'p licht h1 still .still color':answers[i])
  }
  await shot('dateiende')
  await start(host+'/')
  await click('start')
  await p.route('**/daten/'+Bord.files[2][0]+'.js',r=>r.abort(),{times:1})
  await type('solve C 76')
  assert.match(await text('#stream'),/Datei fehlt/)
  assert.equal(await input().inputValue(),'solve C 76')
  await solve(1)
  await start(url,()=>Object.defineProperty(window,'localStorage',{get(){throw Error()}}))
  assert.match(await text('#warning'),/gesperrt/)
  await p.setViewportSize({width:390,height:844})
  await shot('mobil')
  await checkWidth()
  await click('start')
  await type('settings')
  await sel('#body button').first().click()
  await press('Escape')
  await checkWidth()
  await shot('gross')
  for(const i of [1,2,3,4,5,6]){
    if(i>1){
      await press('Escape')
      await type('open '+i)
    }
    await checkWidth()
    await solve(i)
  }
  await checkWidth()
  await start(url,()=>localStorage.setItem('soma:/schule/soma/',JSON.stringify({version:55})))
  await click('start')
  assert.match(await text('#warning'),/geschützt/)
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),'{"version":55}')
  await start()
  await p.keyboard.press('Tab')
  for(let n=0;n<8;n++){
    if(await p.evaluate(()=>document.activeElement.dataset.cmd==='start'))break
    await press('Tab')
  }
  await press('Enter')
  await wait('#cmd')
  const keys=async str=>{
    await press('F2');await press('Control+a');await p.keyboard.type(str);await press('Enter')
    await p.waitForFunction(()=>!document.querySelector('#cmd')?.readOnly)
  }
  await keys('settings')
  await press('Tab');await press('Space');await press('Escape')
  await shot('tastatur')
  assert(await p.locator('html.big').count())
  await p.setViewportSize({width:430,height:800})
  for(const i of [1,3,2,4,5,6]){
    if(i>1){
      await press('Escape')
      await keys('open '+i)
    }
    assert.equal(await sel('.data pre').evaluate(e=>getComputedStyle(e).whiteSpace),'pre')
    await keys('hint 1')
    await press('Escape')
    await keys(answers[i])
    await wait(i<6?'dialog[open]':'.end')
  }
  await shot('mobilende')
  await p.goto(new URL('../lehrkraft/Reserve.html',import.meta.url).href)
  await p.pdf({path:join(shots,'reserve.pdf'),preferCSSPageSize:true})
  assert.deepEqual(errors,[])
  console.log('Chrome',browser.version(),'· Hauptwege, Downloads, Sitzung, Speicherfehler, Nachladen und Druck geprüft.')
}finally{
  await browser.close()
  server.close()
}
