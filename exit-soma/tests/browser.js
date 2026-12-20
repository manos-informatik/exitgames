import {execFileSync} from "node:child_process"
import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {readFile,mkdtemp,mkdir,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,extname} from 'node:path'
import assert from 'node:assert/strict'
import '../dist/bord.js'

const base=new URL('../dist/',import.meta.url)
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
let p,zoomContext
async function start(location=url,init,zoom=false){
  await p?.close()
  if(zoom){
    const profile=await mkdtemp(join(tmpdir(),'soma-zoom-'))
    await mkdir(join(profile,'Default'))
    const level=Math.log(2)/Math.log(1.2)
    await writeFile(join(profile,'Default','Preferences'),JSON.stringify({
      partition:{default_zoom_level:{x:level}},default_zoom_level:level
    }))
    zoomContext=await chromium.launchPersistentContext(profile,{
      channel:process.env.BROWSER||'chrome',viewport:null,args:['--window-size=1366,768'],reducedMotion:'reduce'
    })
    p=zoomContext.pages()[0]
  }else p=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce',acceptDownloads:true})
  p.setDefaultTimeout(4000)
  p.on('pageerror',err=>errors.push(err))
  p.on('request',req=>{
    if(!['blob:',host+'/', 'file:'].some(prefix=>req.url().startsWith(prefix)))errors.push(req.url())
  })
  if(init)await p.addInitScript(init)
  if(zoom)await p.context().setOffline(true)
  await p.goto(location)
  await p.waitForSelector('.hero')
}
const sel=x=>p.locator(x)
const press=k=>p.keyboard.press(k)
const shot=async n=>{
  await p.evaluate(()=>Promise.all(Array.from(document.images,im=>im.decode())))
  await p.screenshot({path:join(shots,n+'.png'),fullPage:true})
  assert.deepEqual(await p.evaluate(()=>Array.from(document.images).filter(im=>im.complete&&!im.naturalWidth).map(im=>im.src)),[])
}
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
const answers=['','C 76 m','heck sw','40 MB C','p still h1 licht .licht color','0010 1101 0x2d','L rechts AC']
const esc=()=>press('Escape')
const role=name=>p.getByRole('button',{name,exact:true}).last()
const stored=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
const checkWidth=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
async function visible(...selectors){
  for(const selector of selectors){
    const bounds=await sel(selector).first().evaluate(node=>{
      const r=node.getBoundingClientRect()
      const pane=node.closest('.pane')?.getBoundingClientRect()
      return r.width>0 && r.height>0 && r.left>=0 && r.right<=innerWidth+1 &&
        r.top>=0 && r.bottom<=innerHeight+1 && (!pane||r.top>=pane.top&&r.bottom<=pane.bottom&&r.right<=pane.right)
    })
    assert(bounds,selector+' vollständig im Blick')
  }
}
async function resume(){
  await p.reload()
  await wait('.hero')
  assert.equal(await sel('textarea').count(),0)
  await click('resume')
}
async function send(i,value=answers[i]){
  await type(value)
  await wait(i===6?'dialog[open]':'.track .done[aria-current]')
}
async function go(i){
  await sel('.track [data-cmd="open '+i+'"]').click()
  await wait('.track [aria-current][data-cmd="open '+i+'"]')
}
async function finish(){
  await role('An Jona senden').click()
  await wait('.end')
  await shot('ende')
  await click('film')
  for(let n=1;n<=3;n++){
    await wait('img[src="riff'+n+'.svg"]')
    await shot('riff'+n)
    if(n<3)await role('Nächstes Bild →').click()
  }
  await click('bilanz')
  await sel('.ending summary').click()
  await shot('bilanz')
}
try{
  await start()
  await p.goto(new URL('../lehrkraft/Reserve.html',import.meta.url).href)
  await p.pdf({path:join(shots,'reserve.pdf'),preferCSSPageSize:true,printBackground:true})
  await p.addStyleTag({content:'body{filter:grayscale(1)}'})
  await p.pdf({path:join(shots,'grau.pdf'),preferCSSPageSize:true,printBackground:true})
  for(const name of ['reserve','grau']){
    const pdf=await readFile(join(shots,name+'.pdf'),'latin1')
    assert.equal((pdf.match(/\/Type\s*\/Page\b/g)||[]).length,21,name+' · Druckseiten')
  }
  await p.goto(url)
  await shot('start')
  await click('prolog')
  await press('ArrowRight')
  await shot('prolog')
  await p.reload()
  await wait('dialog[open]')
  assert.match(await text('#heading'),/2 \/ 3/)
  await press('ArrowLeft');await esc()
  await click('tutorial')
  await copy(0)
  await type('solve AUS')
  assert.match(await text('#stream'),/Motor steht/)
  await input().fill('')
  await press('ArrowUp')
  assert.equal(await input().inputValue(),'solve AUS')
  await type('AN')
  assert.match(await text('#stream'),/Verbindung steht/)
  await sel('.lamp').focus();await press('Space');await press('0')
  assert.equal(await text('.lamp'),'0')
  await esc()
  await click('start')
  assert.match(await text('.summary'),/Ida/)
  assert.equal(await sel('.reception div').count(),3)
  await shot('auftakt')
  await type('C')
  assert.match(await text('#stream'),/Tiefe fehlt/)
  await input().fill('C 7')
  await click('befehl')
  await sel('dialog input').fill('hint 1')
  await press('Enter')
  await esc()
  assert.equal(await input().inputValue(),'C 7')
  await press('F2');await press('ArrowUp');await press('ArrowDown')
  assert.equal(await input().inputValue(),'C 7')
  await click('log')
  const note='Füchse & Bojen\n<em>Text</em>'
  await sel('dialog input').fill('Ö7')
  await sel('textarea').fill(note)
  await resume()
  await click('log')
  assert.equal(await sel('textarea').inputValue(),note)
  await esc()
  assert.doesNotMatch((await download('export')).toString(),/HECK|Boje 2D|Gitter/)
  await click('settings');await click('prolog');await esc()
  assert.equal(await input().inputValue(),'C 7')
  await role('Verstanden').click()
  for(let i=1;i<=6;i++){
    console.log('Station',i)
    if(i>1)await go(i)
    await shot('station'+i)
    await checkWidth()
    await visible('.task h1','#cmd','.prompt .primary','.tools [data-cmd=hint]','.tools [data-cmd=get]')
    if(i===4)await visible('.fields select:last-child','.code','.screen .signal')
    if(i===5)await visible('.raster button','#hex','[data-cmd=hex]')
    if(i===6)await visible('.signals input','.signals+.actions input','[data-cmd=ascii]','[data-cmd=plan]','.plan .art')
    await copy(i)
    for(const n of ['1','2','3','alternativ']){
      await type('hilfe '+n)
      assert.match(await text('#heading'),/Hinweis|Anderer Weg/)
      await esc()
    }
    if(i===1){
      await send(i)
      await role('Tiefenanzeige ausblenden').click()
      assert.equal(await sel('.reception div').count(),4)
      await role('Tiefenanzeige einblenden').click()
    }else if(i===2){
      await send(i)
      await resume()
      await wait('.confirmed')
      assert.doesNotMatch((await download('export')).toString(),/Film C|40 MB/)
      assert.equal(await sel('.track [data-cmd="open 4"]').count(),0)
    }else if(i===3){
      await send(i)
      await wait('dialog[open]')
      await shot('paar')
      await resume()
      assert.match(await text('#heading'),/Hand am Hebel/)
      await esc()
      await go(2);await go(3)
      assert.equal(await sel('dialog[open]').count(),0)
    }else if(i===4){
      const picks=sel('.fields select')
      assert.equal(await input().inputValue(),'p licht p licht .licht background-color')
      await input().fill(answers[i])
      assert.equal(await picks.nth(1).inputValue(),'still')
      await picks.nth(2).selectOption('p')
      assert.match(await input().inputValue(),/p still p/)
      await picks.nth(2).selectOption('h1')
      await go(3);await go(4)
      await resume()
      assert.equal(await picks.nth(2).inputValue(),'h1')
      await role('Entwurf zurücksetzen').click()
      await role('Rückgängig').click()
      await shot('web')
      await sel('.prompt .primary').click()
      await wait('.confirmed')
      await type('p licht h1 licht h1 color')
      assert.match(await text('#stream'),/Gültige/)
      assert.equal((await stored()).answers[4],answers[i])
    }else if(i===5){
      await input().fill(answers[i])
      await click('hint');await esc()
      await go(4);await go(5)
      await resume()
      assert.equal(await sel('#hex').inputValue(),'2D')
      const pixels=sel('.raster button')
      assert.equal(await pixels.count(),8)
      await pixels.first().focus()
      await press('Delete')
      await sel('.prompt .primary').click()
      assert.match(await text('#stream'),/Zeile 2, Spalte 2/)
      for(let j=0;j<8;j++){
        const b=pixels.nth(j)
        await b.focus()
        const col=Number((await b.getAttribute('aria-label')).match(/Spalte (\d)/)[1])
        await press('00101101'[col-1])
      }
      await sel('#hex').fill('2D')
      assert.equal(await input().inputValue(),'0010 1101 2D')
      await shot('pixel')
      await sel('.prompt .primary').click()
      await wait('.confirmed')
    }else{
      await click('ascii')
      assert.match(await text('#body'),/L 76/)
      await esc()
      await type(answers[6])
      assert.match(await text('#stream'),/Markiert/)
      await sel('.signals tr').nth(3).click()
      await role('Entwurf zurücksetzen').click()
      assert.equal(await sel('.signals :checked').count(),0)
      await role('Rückgängig').click()
      assert.equal(await sel('.signals :checked').count(),1)
      await send(i,'L rechts CA')
      await role('An Jona senden').click()
      assert.match(await text('#stream'),/Vierergruppen/)
      await send(i)
      await role('Kurs ändern').click()
      assert.equal(await input().inputValue(),answers[6])
      await sel('.prompt .primary').click()
      await resume()
      await wait('dialog[open]')
      await visible('dialog .plan img','dialog .primary')
      await shot('kurs')
      await finish()
    }
  }
  await click('bericht')
  await sel('textarea').fill('Die Spalte bestimmt die Bedeutung.')
  await esc()
  await click('open 6')
  await resume()
  await wait('.signals')
  const exported=(await download('export')).toString()
  for(const word of ['Ö7',note,'Spalte bestimmt','Echo AC'])assert(exported.includes(word))
  assert.doesNotMatch(exported,/rechts CA/)
  await p.goto(host+'/zweiter/')
  await wait('.hero')
  assert.match(await text('.hero'),/Tauchgang beginnen/)
  await p.goto(url);await wait('.hero')
  for(const value of [null,'Reset ja','RESET JA']){
    await click('reset')
    if(!value)await esc()
    else{await sel('dialog input').fill(value);await press('Enter')}
    await wait(value==='RESET JA'?'[data-cmd=start]':'[data-cmd=resume]')
  }
  await click('start')
  assert(!await sel('[data-cmd="open 2"]').count())
  await start(host+'/')
  await click('start')
  await p.route('**/daten/'+Bord.files[2][0]+'.js',r=>r.abort(),{times:1})
  await type('solve C 76')
  assert.match(await text('#stream'),/nicht geladen/)
  assert.equal(await input().inputValue(),'solve C 76')
  await sel('#retry').click()
  await wait('.confirmed')
  await start(url,()=>Object.defineProperty(window,'localStorage',{get(){throw Error()}}))
  assert.match(await text('#warning'),/diesem Tab/)
  await p.setViewportSize({width:390,height:844})
  await shot('mobil')
  await checkWidth()
  await click('start')
  await click('settings')
  for(const prop of ['large','quiet','contrast'])await sel('#'+prop).click()
  await esc()
  await checkWidth()
  await shot('gross')
  for(let i=1;i<=6;i++){
    if(i>1)await go(i)
    for(const name of ['Auftrag','Daten','Werkstatt']){
      await role(name).click()
      await checkWidth()
    }
    if(i===6)await sel('.signals input').nth(2).check()
    await send(i)
    if(i===1)await role('Tiefenanzeige ausblenden').click()
    if(i===3)await esc()
    if(i===6)await role('An Jona senden').click()
  }
  await checkWidth()
  await start(url,()=>localStorage.setItem('soma:/schule/soma/',JSON.stringify({version:55})))
  assert.match(await text('#warning'),/geschützt/)
  assert.equal((await stored()).version,55)
  await start(url,()=>localStorage.setItem('soma:/schule/soma/',JSON.stringify({version:1,notes:{1:'Alte Prüfung'}})))
  assert.match(await text('#warning'),/Erstausgabe/)
  const [old]=await Promise.all([p.waitForEvent('download'),click('export')])
  assert.match(await readFile(await old.path(),'utf8'),/Alte Prüfung/)
  await click('reset');await esc()
  assert.equal((await stored()).version,1)
  const folder=join(shots,'offline')
  execFileSync('python3',['-m','zipfile','-e','SOMA-Spiel.zip',folder])
  await start('file://'+folder+'/index.html',undefined,true)
  assert.equal(await p.evaluate(()=>devicePixelRatio),2)
  assert.equal(await p.evaluate(()=>innerWidth),683)
  async function tabTo(selector){
    for(let i=0;i<100;i++){
      if(await sel(selector+':focus').count())return
      await press('Tab')
    }
    assert.fail('Fokus fehlt · '+selector)
  }
  const keys=async str=>{
    await press('F2');await press('Control+a');await p.keyboard.type(str);await press('Enter')
    await p.waitForFunction(()=>!document.querySelector('#cmd')?.readOnly)
  }
  await tabTo('[data-cmd=prolog]');await press('Enter')
  await press('ArrowRight');await press('ArrowRight')
  await tabTo('dialog .primary');await press('Enter')
  await wait('#cmd')
  await shot('zoom200')
  for(const i of [1,3,2,4,5,6]){
    if(i>1)await keys('open '+i)
    await checkWidth()
    if(i===6){
      await tabTo('.tabs button:last-child');await press('Enter')
      await tabTo('.signals input')
      await press('ArrowDown');await press('ArrowDown')
    }
    await keys('hint 1');await esc()
    await keys(i===3?'C 0,04 GB':i===6?'l steuerbord 0xac':answers[i])
    await wait(i===6?'dialog[open]':'.track .done[aria-current]')
    if(i===1){await keys('open 3');await wait('dialog[open]');await esc()}
    if(i===2)await esc()
    if(i===3){
      await p.reload();await wait('.hero')
      await tabTo('[data-cmd=resume]');await press('Enter')
      await wait('#cmd')
      assert.doesNotMatch(await text('body'),/HECK SW|Gitter offen/)
    }
    if(i===6){
      await tabTo('dialog .primary');await press('Enter')
      await wait('.end');await tabTo('[data-cmd=film]');await press('Enter')
      await wait('.ending')
    }
  }
  await shot('dateiende')
  await checkWidth()
  assert.deepEqual(errors,[])
  console.log('Chrome',browser.version(),'· Beide Wege, Offlinekopie, Downloads, Sitzung, Speicherfehler, Nachladen und Druck geprüft.')
}catch(error){
  if(p){await shot('fehler');console.log((await text('body')).slice(-1100))}
  console.log(errors)
  throw error
}finally{
  await zoomContext?.close()
  await browser.close()
  server.close()
}
