import {exercise,sheets} from '../lehrkraft/inhalt.js'
import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {readFile,mkdtemp,mkdir,writeFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join,extname} from 'node:path'
import assert from 'node:assert/strict'
import '../dist/bord.js'

const base=new URL('../dist/',import.meta.url)
const shots=await mkdtemp(join(tmpdir(),'soma-'))
console.log('Kontrollbilder',shots)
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
  p.on('popup',()=>errors.push('Neues Fenster'))
  p.on('dialog',d=>{errors.push(d.message());d.dismiss()})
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
  await p.screenshot({path:join(shots,n+'.png'),fullPage:false})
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
  const card=i?sheets[i-1]:exercise
  assert.equal((await download('get')).toString('utf8'),card.data+'\n')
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
    if(!bounds)console.log(await p.evaluate(()=>[innerWidth,innerHeight,scrollY,...['body','header','#main','#terminal','#scroll','#rail','#quick','#commandLine'].map(id=>{
      const r=document.querySelector(id).getBoundingClientRect()
      return [id,r.left,r.top,r.right,r.bottom]
    })]))
    assert(bounds,selector+' vollständig im Blick')
  }
}
const transcript=()=>text('#history')
const count=async re=>(await transcript()).match(re)?.length||0
const settled=()=>p.waitForFunction(()=>!document.querySelector('#cmd')?.readOnly)
const action=async command=>{await click(command);await settled()}
async function resume(){
  await p.reload()
  await wait('.hero')
  assert.doesNotMatch(await text('body'),/Geheim|HECK|Kreis größer|CA\b/)
  await action('resume')
  await wait('#cmd')
}
async function check(){
  await checkWidth()
  await visible('#commandLine','#cmd','#scroll')
  assert.equal(await sel('dialog,[role=dialog],[aria-modal],.overlay').count(),0)
  assert.deepEqual(await p.evaluate(()=>Array.from(document.querySelectorAll('body *')).filter(n=>getComputedStyle(n).position==='fixed').map(n=>n.id)),[])
}
async function exportFile(call=''){
  await action('export')
  const field=sel('#editor input')
  if(call)await field.fill(call)
  const [file]=await Promise.all([p.waitForEvent('download'),role('Als Text herunterladen').click()])
  return readFile(await file.path(),'utf8')
}
async function assertPair(){
  await check()
  assert.equal(await count(/Rechts zwischen/g),1)
  assert.doesNotMatch(await transcript(),/dieselbe helle Spitze|wär da jetzt|Felsblock/)
  assert.equal(await sel('.cameras .signal').count(),2)
  if(await p.evaluate(()=>innerWidth>=1200)){
    await visible('.cameras')
    assert(await sel('#history').getByText(/Rechts zwischen/).evaluate(n=>{
      const r=n.getBoundingClientRect(),scroll=document.querySelector('#scroll').getBoundingClientRect()
      return r.top>=scroll.top&&r.bottom<=scroll.bottom
    }))
  }
  await shot(await p.evaluate(()=>devicePixelRatio)===2?'paarzoom':'paar')
}
async function hints(){
  for(const name of ['1','2','3','alternativ']){
    await type('hint '+name)
    assert((await text('#panel')).length>30)
    await esc()
  }
}
try{
  await start()
  await shot('start')
  await action('tutorial')
  await sel('#work .deck-images button').first().click()
  assert.equal(await input().inputValue(),'solve AN')
  await role('Enter').click()
  for(const name of ['status','open 2','daten','quelle 1'])await sel('#instruction [data-cmd="'+name+'"]').click()
  await sel('#work figure').first().getByRole('button',{name:'Bild 1 · AN'}).click()
  await sel('#work figure').last().getByRole('button',{name:'Bild 2 · AUS'}).click()
  assert.equal(await input().inputValue(),'solve AN AUS')
  await role('Enter').click()
  await action('senden')
  await action('weiter')
  assert.match(await transcript(),/Wachwechsel/)
  assert.deepEqual((await stored()).done,[])
  await press('ArrowRight')
  await shot('prolog')
  await resume()
  assert.equal(await count(/EMPFANG/g),3)
  await press('ArrowRight')
  await action('weiter')
  await check()
  assert.match(await transcript(),/Messstation/)
  const beforeTraining=await stored()
  await type('tutorial')
  await check()
  await shot('funkprobe')
  await visible('#work img','#instruction')
  assert.match(await text('#instruction'),/solve AN.*solve AUS.*Enter/)
  assert.equal(await sel('#work img').getAttribute('src'),'decklicht.svg')
  assert.doesNotMatch(await text('body'),/Motor|Prüflampe/)
  const firstDownload=(await download('get')).toString('utf8')
  assert.match(firstDownload,/Bild 1/)
  assert.doesNotMatch(firstDownload,/Bild 2|Das Glas ist dunkel/)
  await type('open 2')
  assert.equal(await sel('#work img').getAttribute('src'),'decklicht.svg')
  await type('solve')
  assert.match(await transcript(),/Leerzeichen/)
  await type('solve AUS')
  assert.match(await transcript(),/Bild 1 · Die Lampe strahlt/)
  await press('ArrowUp')
  assert.equal(await input().inputValue(),'solve AUS')
  await input().fill('solve A')
  await press('/');await p.keyboard.type('hint 1');await press('Enter')
  assert.match(await text('#panel'),/Glas/)
  assert.equal(await input().inputValue(),'solve A')
  await esc()
  await type('solve AN')
  assert.equal(await input().inputValue(),'')
  await type('status')
  await type('open 2')
  assert.equal(await sel('#work img').count(),0)
  await type('daten')
  assert.equal(await sel('#work img').getAttribute('src'),'deckdunkel.svg')
  await type('quelle 1')
  assert.match((await download('get')).toString('utf8'),/Das Glas ist dunkel/)
  await shot('zwei-bilder')
  assert.deepEqual(await sel('#work img').evaluateAll(list=>list.map(i=>i.getAttribute('src'))),['decklicht.svg','deckdunkel.svg'])
  await type('solve AUS AN')
  await type('senden')
  assert.match(await transcript(),/Bild 1 · Die Lampe strahlt/)
  await type('solve AN AUS')
  await type('ändern')
  assert.equal(await input().inputValue(),'solve AN AUS')
  await press('Enter');await settled()
  assert.equal(await input().inputValue(),'')
  await type('senden')
  assert.match(await transcript(),/gibt dem Kranführer ein Zeichen/)
  await type('weiter')
  assert.deepEqual(await stored(),beforeTraining)
  assert.match(await transcript(),/solve B 35 m/)

  await type('reset');await type('RESET JA')
  await action('start')
  await check()
  await shot('auftakt')
  assert.match(await transcript(),/Ida/)
  assert.equal(await count(/EMPFANG/g),3)
  const {width,height}=await sel('#scroll').boundingBox()
  console.log('Verlauf',width,height)
  assert(width>=800&&height>=500)
  await type('C')
  assert.match(await transcript(),/Welche Tiefe zeigt/)
  await input().fill('C 7')
  await press('/');await p.keyboard.type('hint 1');await press('Enter')
  assert.equal(await input().inputValue(),'C 7')
  assert.equal(await input().evaluate(n=>n.selectionStart),3)
  await press('6');await press('Backspace')
  await press('ArrowLeft');await press('/');await esc()
  assert.equal(await input().evaluate(n=>n.selectionStart),2)
  await type('tutorial');await esc()
  assert.equal(await input().inputValue(),'C 7')
  await action('log')
  assert.equal(await sel('#editor input').count(),0)
  const note='Geheim\nNur für uns'
  await sel('textarea').fill(note)
  await resume()
  assert.doesNotMatch(await transcript(),/Geheim/)
  assert.equal(await input().inputValue(),'C 7')
  await type('log')
  assert.equal(await sel('textarea').inputValue(),note)
  await esc()
  assert.doesNotMatch(await exportFile(),/HECK|Boje 2D|Gitter/)
  await input().fill('C 7')
  await press('ArrowUp');await press('ArrowDown')
  assert.equal(await input().inputValue(),'C 7')
  await sel('#scroll').evaluate(n=>n.scrollTop=0)
  await p.waitForTimeout(70)
  await type('daten')
  await wait('#more')
  assert.equal(await sel('#scroll').evaluate(n=>n.scrollTop),0)
  await sel('#more').click()
  for(let i=1;i<=6;i++){
    if(i>1)await action('open '+i)
    await check()
    assert.equal(await sel('#history .objective').last().textContent(),sheets[i-1].goal)
    await shot('station'+i)
    await copy(i)
    await hints()
    if(i===1){
      await type('D 76')
      await type(answers[i])
      await action('anzeigen aus')
      assert.equal(await count(/EMPFANG/g),4)
      await type('anzeigen an')
      assert.equal(await count(/Wer schickt/g),1)
      await visible('[data-cmd="open 2"]','[data-cmd="open 3"]')
    }else if(i===2){
      await action('ascii')
      await type('HECK FB')
      assert.match(await transcript(),/Bild 17/)
      await type(answers[i])
      await resume()
      assert.doesNotMatch(await transcript(),/HECK FB|Gitter offen|Film C/)
      assert.doesNotMatch(await exportFile(),/Film C|40 MB/)
      assert.equal(await sel('[data-cmd="open 4"]').count(),0)
    }else if(i===3){
      await type('vorschau D')
      assert.match(await text('#work'),/Kapazität überschritten/)
      assert.equal(await input().inputValue(),'D')
      await type('D 40 MB')
      await type(answers[i])
      await assertPair()
      await resume()
      await assertPair()
      await action('weiter')
      await resume()
      assert.equal(await count(/dieselbe helle Spitze/g),1)
      await action('quelle 2');await action('quelle 3')
      assert.match(await transcript(),/quelle 3[\s\S]*14. August, Vorjahr · Film C · 40 MB frei · HECK FB/)
      assert.doesNotMatch(await transcript(),/wär da jetzt/)
    }else if(i===4){
      const picks=sel('#work select')
      assert.equal(await picks.count(),6)
      await input().fill('p still p licht .licht color')
      assert.equal(await picks.nth(1).inputValue(),'still')
      await picks.nth(2).selectOption('h1')
      assert.match(await transcript(),/wär da jetzt/)
      assert.equal(await input().inputValue(),answers[4])
      await shot('web')
      await type('p licht h1 licht .still color')
      assert.match(await text('#work .code'),/trifft 0 von 2/)
      await type('p licht h1 licht .licht color')
      assert.match(await text('#work .code'),/trifft 2 von 2/)
      await resume()
      assert.equal(await count(/wär da jetzt/g),1)
      await type(answers[i])
      assert.equal(await count(/wär da jetzt/g),1)
      assert.equal(await text('.applied .screen:first-child .headline.ink'),'HECK SW')
      await type('open 4')
      await type('p still h1 still h1 color')
      assert.match(await transcript(),/Probelauf beendet/)
      assert.equal((await stored()).answers[4],answers[i])
    }else if(i===5){
      const pixels=sel('.raster button')
      assert.equal(await pixels.count(),8)
      await type('0?101101 2D')
      assert.match(await transcript(),/Zeile 2, Spalte 2/)
      await pixels.first().focus();await press('0')
      assert.equal(await input().inputValue(),'0010 1101 2D')
      await type('neu');await type('undo')
      assert.equal(await sel('#hex').inputValue(),'2D')
      await shot('pixel')
      await type(answers[i])
    }else{
      await action('ascii')
      assert.match(await text('#panel'),/L 76/)
      await type(answers[6])
      assert.match(await transcript(),/Wählt zuerst eine Meldung/)
      assert.equal(await sel('.signals :checked').count(),0)
      await press('Control+a');await p.keyboard.type('boje 2D 72');await press('Enter')
      assert.equal(await input().inputValue(),answers[6])
      assert.equal(await text('td.sample'),'82')
      assert.match(await text('.near.sample'),/EMPFANG.*76/)
      await type(answers[6])
      await type('senden')
      assert.match(await transcript(),/SOMA hält/)
      await sel('.signals input').nth(2).check()
      assert.equal(await text('td.sample'),'76')
      await type('L rechts CA')
      await action('senden')
      assert.match(await transcript(),/Viererblock/)
      await type(answers[6])
      assert.equal(await input().inputValue(),'')
      await resume()
      await shot('kurs')
      assert.match(await transcript(),/Hebel am Pult rechts\s+Bewegung im Heckbild nach links/)
      assert.match(await transcript(),/Aufnahme vollständig/)
      assert.doesNotMatch(await transcript(),/Echo empfangen/)
      await visible('#history .tablewrap:has-text("Ausgewählte Meldung")')
      assert(await sel('#history').getByText(/Ich hab die Hand/).evaluate(n=>{
        const rect=n.getBoundingClientRect(),scroll=document.querySelector('#scroll').getBoundingClientRect()
        return rect.top>scroll.top && rect.bottom<scroll.bottom
      }))
      assert.equal((await stored()).scene,'course')
      await input().fill('senden')
      await input().dispatchEvent('keydown',{key:'Enter',repeat:true})
      await input().fill('');await press('Enter')
      assert.equal((await stored()).scene,'course')
      await action('ändern')
      assert.equal(await input().inputValue(),answers[6])
      await type(answers[6]);await action('senden')
    }
    assert.equal((await stored()).done.length,i)
  }
  assert.match(await transcript(),/Felsblock/)
  assert.doesNotMatch(await transcript(),/Riffaufnahme verfügbar/)
  await type('weiter')
  await shot('auftauchen')
  await type('film')
  await type('weiter')
  await resume()
  assert.doesNotMatch(await transcript(),/Kreis größer/)
  await type('weiter')
  assert((await transcript()).endsWith('„Ich muss den Kreis größer machen.“'))
  await shot('ende')
  await type('bilanz');await shot('bilanz')
  await type('bericht')
  await sel('textarea').fill('Spalte bestimmt')
  await esc()
  const exported=await exportFile('Ö7')
  for(const word of ['Ö7',note,'Spalte bestimmt','Echo AC'])assert(exported.includes(word))
  assert.doesNotMatch(exported,/rechts CA/)
  await type('clear')
  assert.equal(await transcript(),'')
  await type('quelle 2')
  assert.match(await transcript(),/HECK SW/)
  await type('reset');await type('reset ja');await esc()
  assert.equal((await stored()).done.length,6)
  await p.goto(host+'/zweiter/')
  await wait('.hero')
  assert.match(await text('.hero'),/Tauchgang beginnen/)
  await p.goto(url+'index.html');await action('resume')
  await type('reset');await type('RESET JA')
  await wait('.hero')
  assert.equal(await stored(),null)
  await start(host+'/')
  await p.route('**/daten/'+Bord.files[2][0]+'.js',r=>r.abort(),{times:1})
  await action('start')
  await type('solve C 76')
  assert.match(await transcript(),/nicht geladen/)
  assert.equal(await input().inputValue(),'solve C 76')
  await role('Erneut laden').click();await settled()
  await action('open 3')
  assert.equal(await count(/Wer schickt/g),1)
  await start(url,()=>Object.defineProperty(window,'localStorage',{get(){throw Error()}}))
  assert.match(await text('#warning'),/Dieser Tab/)
  await p.setViewportSize({width:390,height:844})
  await action('tutorial')
  await check()
  await shot('funk-mobil')
  await type('help')
  assert.match(await text('#panel'),/solve/)
  await esc()
  for(const name of ['solve AN','status','open 2','daten','quelle 1'])await type(name)
  await check()
  await shot('funk-vergleich-mobil')
  await type('settings');await action('ansicht quiet');await esc()
  assert.equal(await sel('#work img:visible').count(),0)
  assert.match(await text('#work'),/Das Glas ist dunkel/)
  await type('solve AN AUS');await type('senden')
  await type('settings');await action('ansicht quiet');await esc()
  await type('home')
  await action('start')
  await input().fill('C 7')
  await action('tools')
  await check()
  await shot('mobil')
  await action('settings')
  for(const name of ['large','quiet','contrast'])await action('ansicht '+name)
  assert.equal(await input().inputValue(),'C 7')
  await check()
  await esc()
  await shot('gross')
  for(const i of [1,3,2,4,5,6]){
    if(i>1)await type('open '+i)
    await check()
    assert.equal(await sel('#history .objective').last().textContent(),sheets[i-1].goal)
    if(i===6)await type('boje 2D 76')
    await type(answers[i])
    if(i===3)assert.doesNotMatch(await transcript(),/Gitter offen|HECK FB|HECK SW/)
    if(i===2)await type('weiter')
    if(i===4)assert.doesNotMatch(await transcript(),/Schreibt mir die laufende/)
  }
  await type('senden');await type('weiter')
  assert.match(await transcript(),/SOMA an der Oberfläche/)
  assert.doesNotMatch(await transcript(),/Riffaufnahme verfügbar/)
  await type('film')
  assert.match(await transcript(),/Riffaufnahme verfügbar/)
  await start(url,()=>localStorage.setItem('soma:/schule/soma/',JSON.stringify({version:55})))
  assert.match(await text('#warning'),/geschützt/)
  await action('reset');await esc()
  assert.equal((await stored()).version,55)
  await start(url,()=>localStorage.setItem('soma:/schule/soma/',JSON.stringify({version:1,notes:{1:'Alte Prüfung'}})))
  assert.match(await text('#warning'),/Erstausgabe/)
  assert.match(await exportFile(),/Alte Prüfung/)
  assert.equal((await stored()).version,1)
  // Alle Einstiege mit beiden Reihenfolgen, ohne Spielstände zwischen den Durchläufen.
  for(const practice of [false,true])for(const full of [false,true])for(const first of [2,3]){
    await start()
    if(!full)await p.setViewportSize({width:390,height:844})
    if(practice){
      await action('tutorial')
      for(const command of ['AN','status','open 2','daten','quelle 1','AN AUS','senden'])await type(command)
      await type(full?'weiter':'start')
    }else await action(full?'prolog':'start')
    if(full){
      await type('weiter');await type('zurück');await type('weiter');await type('weiter')
      await type(first===2?'start':'weiter')
    }
    assert.equal(await count(/EMPFANG/g),3)
    assert.equal(await count(/Zweiter Halt auf|Zweiter Halt\. Die Tiefe/g),1)
    assert.equal(await sel('.voyage tbody tr').count(),5)
    assert(await sel('.voyage').evaluate(t=>t.scrollWidth<=t.clientWidth))
    if(practice){
      await type(full?'ansicht quiet':'ansicht contrast')
      await esc()
    }
    if(full&&first===3){
      await type('clear')
      assert.equal(await text('#rail .goal'),sheets[0].goal)
      await type('daten')
      assert.match(await transcript(),/Kanalbuchstabe und Tiefe/)
      assert.equal(await sel('.voyage tbody tr').count(),5)
    }
    if(!practice&&first===2){
      await sel('.voyage').scrollIntoViewIfNeeded()
      await shot(full?'fahrtenbuch':'fahrtenbuch-mobil')
      await type('funk')
      assert(await sel('.objective').isVisible())
      await type('open 4')
      assert.match(await transcript(),/Empfänger und Kartenarchiv/)
      await type('log 2')
      assert.match(await transcript(),/kein Befund/)
      await type('help unbekannt')
      assert.match(await text('#panel'),/undo/)
      await esc()
    }
    await type(answers[1])
    if(full)await resume()
    await type('anzeigen aus')
    if(!full)await resume()
    assert.equal(await count(/Wer schickt/g),1)
    const second=5-first
    await type('open '+second)
    const draft=second===2?'HECK':'C 4'
    await input().fill(draft)
    await type('open '+first)
    await type(answers[first])
    await resume()
    assert.doesNotMatch(await transcript(),/Gitter offen|HECK FB/)
    await type('open '+second)
    assert.equal(await input().inputValue(),draft)
    await type(answers[second])
    assert.equal(await count(/halbe Stunde an dem Pfosten/g),1)
    assert.match(await transcript(),/Aufnahme vollständig/)
    assert.equal(await count(/Rechts zwischen/g),1)
    assert.doesNotMatch(await transcript(),/dieselbe helle Spitze/)
    for(const i of [4,5,6]){
      await type('open '+i)
      assert.equal(await sel('.objective').last().textContent(),sheets[i-1].goal)
      if(i===6)await type('boje 2D 76')
      await type(answers[i])
    }
    await type('senden');await type('weiter');await type('film')
    if(practice)await resume()
    await type('weiter')
    if(!practice)await resume()
    if(practice&&first===3){await type('zurück');await type('weiter')}
    assert.equal(await count(/Der erste Punkt ist ja noch da/g),1)
    await type('weiter')
    assert.equal(await count(/Kreis größer/g),1)
    assert.deepEqual((await stored()).done,[1,first,second,4,5,6])
  }
  await start(new URL('index.html',base).href,undefined,true)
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
  await tabTo('[data-cmd=tutorial]');await press('Enter')
  for(const command of ['solve AN','status','open 2','daten','quelle 1','solve AN AUS','senden','weiter']){
    await check()
    await keys(command)
  }
  assert.match(await transcript(),/Wachwechsel/)
  await press('ArrowRight');await press('ArrowRight')
  await keys('weiter')
  await shot('zoom200')
  for(const i of [1,3,2,4,5,6]){
    if(i>1)await keys('open '+i)
    await check()
    if(i===6){
      await tabTo('.signals input')
      await press('ArrowDown');await press('ArrowDown')
    }
    await keys('hint 1');await esc()
    await keys(i===3?'C 0,04 GB':i===6?'l steuerbord 0xac':answers[i])
    if(i===3){
      await p.reload();await wait('.hero')
      await tabTo('[data-cmd=resume]');await press('Enter')
      await wait('#cmd')
      assert.doesNotMatch(await transcript(),/HECK SW|Gitter offen/)
    }
    if(i===2){await assertPair();await keys('weiter')}
    if(i===6){
      await keys('senden');await keys('weiter');await keys('film');await keys('weiter');await keys('weiter')
      assert.match(await transcript(),/Kreis größer/)
    }
  }
  await shot('dateiende')
  await checkWidth()
  assert.deepEqual(errors,[])
  console.log('Chrome',browser.version(),'· Acht Kombinationen aus Einstieg, Funkprobe und Route, lokaler Start, Downloads, Sitzung, Speicherfehler und Nachladen geprüft.')
}catch(error){
  if(p){await shot('fehler');console.log((await text('body')).slice(-1100))}
  console.log(errors)
  throw error
}finally{
  await zoomContext?.close()
  await browser.close()
  server.close()
}
