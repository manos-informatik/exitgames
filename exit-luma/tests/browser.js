import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { localTest } from './server.js'
import { routes, solutions } from './cases.js'
import { archive, prologue } from '../dist/archiv.js'

const viewport = {width:1366,height:768}
const folders = (await readdir('fall')).filter(f=>/^\d\d_/.test(f)).sort()
const errors = []
const downloads = new Set()
const team = 'Füchse & <Käuze>'
const note = 'Prüfung mit Umlauten\nGrüße aus dem Archiv <script>alert(1)</script>'
const report = 'Die Brücke ist dunkel.\nWelche Erklärung haben wir dafür?'

await localTest(async(browser,url)=>{
  const key = 'luma:' + new URL(url).pathname
  console.log('Chrome',browser.version(),url)
  let page
  async function fresh(reducedMotion = 'reduce', setup) {
    await page?.close()
    page = await browser.newPage({viewport,reducedMotion,acceptDownloads:true})
    page.setDefaultTimeout(5000)
    page.on('pageerror',err=>errors.push(err))
    page.on('request',req=>{
      if (!req.url().startsWith(url) && !req.url().includes('/informatik/zweiter/') && !req.url().startsWith('blob:')) errors.push(req.url())
    })
    if (setup) await page.addInitScript(setup)
    await page.goto(url)
    assert.equal(await focus(),'command')
  }
  const $ = sel=>page.locator(sel)
  const focus = ()=>page.evaluate(()=>document.activeElement.id)
  const press = k=>page.keyboard.press(k)
  const insert = value=>page.keyboard.insertText(value)
  const command = async cmd=>{
    assert.equal(await focus(),'command','Fokus vor '+cmd)
    await insert(cmd)
    await press('Enter')
  }
  const text = sel=>$(sel).innerText()
  const output = ()=>text('.message:last-child')
  const stored = ()=>page.evaluate(k=>localStorage.getItem(k),key)
  const game = async()=>JSON.parse(await stored()).game
  const shot = async name=>{
    if (process.env.LUMA_SHOTS) await page.screenshot({path:process.env.LUMA_SHOTS+'/luma-'+name+'.png'})
  }
  const screenshotLater = async name=>{
    await page.waitForFunction(()=>document.getAnimations().length===0)
    await shot(name)
  }
  const copy = async (cmd, trigger = ()=>command(cmd))=>{
    // Automatisierte Serien unterhalb des Chrome-Limits von 10 Downloads pro Sekunde halten.
    await new Promise(resolve=>setTimeout(resolve,160))
    const ready = page.waitForEvent('download')
    await trigger()
    const download = await ready.catch(async err=>{console.error(cmd, downloads.size, await output(),errors); throw err})
    const name = cmd==='export' ? 'LUMA-Logbuch.txt' : cmd.slice(4)
    assert.equal(download.suggestedFilename(),name)
    return readFile(await download.path())
  }
  const getAll = async id=>{
    for (const {name} of archive[id].files) {
      const file = id ? folders[id-1]+'/'+name : 'probe.txt'
      const bytes = await copy('get '+name)
      const original = await readFile('fall/'+file)
      if (name==='auftrag.txt') {
        const cleaned = original.toString().replaceAll('\r\n','\n').split('\nAntwortformat')[0]
        assert.equal(bytes.toString(),cleaned,file)
      } else assert.deepEqual(bytes,original,file)
      downloads.add(file)
    }
  }
  const resume = async cmd=>{
    const old = await stored()
    await page.reload()
    assert.equal(await focus(),'command')
    assert.match(await text('#side'),/weiter[\s\S]*reset/)
    assert(!(await text('body')).includes(team))
    assert(!(await text('body')).includes('Prüfung mit Umlauten'))
    assert(!(await text('body')).includes('Welche Erklärung haben'))
    await command(cmd)
    assert.equal(await stored(),old)
  }

  await fresh()
  assert(!/weiter|reset/.test(await text('#side')))
  assert.match(await text('#side'),/tutorial/)
  await insert('tu')
  await press('Tab')
  assert.equal(await $('#command').inputValue(),'tutorial')
  await press('Escape')
  await command('prolog')
  for (const [i,p] of prologue.entries()) {
    assert((await $('#page').textContent()).includes(p.text))
    if (i===2) assert.equal(await $('.bus').evaluate(x=>getComputedStyle(x).animationName),'none')
    if (i===4) {
      assert(!/GETRENNT/.test(await text('body')))
      await press('ArrowLeft')
      await press('Enter')
    }
    await press('Enter')
  }
  await command('tutorial')
  await command('cat tutorial.txt')
  assert.equal((await output()).trim(),'Verbindung steht')
  await command('ls')
  await getAll(0)
  for (const cmd of ['help','tools','hint 1','hint 2','log']) await command(cmd)
  await insert('Team Test')
  const exportButton = ()=>page.getByRole('button',{name:'Logbuch exportieren'})
  const tutorialDump = await copy('export',()=>exportButton().click())
  assert.match(tutorialDump.toString(),/Team Test[\s\S]*Tutorial\ntutorial.txt/)
  assert(!tutorialDump.toString().includes('Spur 01'))
  await press('Escape')
  const expectHome = async ()=>{
    assert.equal(await focus(),'command')
    assert(await $('#welcome').isVisible())
    assert.equal(await text('#history'),'')
    assert.equal(await $('#editor').textContent(),'')
    assert.equal(await $('#command').inputValue(),'')
  }
  await expectHome()
  for (const target of ['side','scroll','command']) {
    await command('tutorial')
    await command('bild')
    if (target==='side') await press('Tab')
    else if (target==='scroll') await press('Shift+Tab')
    else await insert('angefangene Eingabe')
    assert.equal(await focus(),target)
    await press('Escape')
    await expectHome()
  }
  await command('tutorial')
  await command('log')
  await press('Tab')
  await press('Escape')
  await expectHome()
  assert.equal(await stored(),null)
  await command('start')
  assert((await output()).includes('cat auftrag.txt'))
  await command('cd kamera')
  const denied = (await output()).split('WARN').at(-1)
  await command('cat nichtda')
  assert.equal((await output()).split('WARN').at(-1),denied)
  await insert('cd k')
  await press('Tab')
  assert.equal(await focus(),'side')
  await press('Escape')
  assert.equal(await focus(),'command')
  await press('Escape')
  await insert('ca')
  await press('Tab')
  assert.equal(await $('#command').inputValue(),'cat ')
  await insert('ei')
  await press('Tab')
  assert.equal(await $('#command').inputValue(),'cat einsatz.log')
  await press('Enter')
  assert.match(await output(),/08:17:12 INFO/)
  const top = await $('#scroll').evaluate(e=>e.scrollTop)
  await press('PageDown')
  assert((await $('#scroll').evaluate(e=>e.scrollTop))>top)
  await insert('Versuch')
  await press('ArrowUp')
  assert.equal(await $('#command').inputValue(),'cat einsatz.log')
  await press('ArrowDown')
  assert.equal(await $('#command').inputValue(),'Versuch')
  await press('Escape')
  await command('solve 08:17:04')
  assert.deepEqual((await game()).solved,[])
  await command('clear')
  assert.equal(await text('#history'),'')
  await command('tools')
  // Prüft Tabwechsel und Zieladressen, ohne fremde Dienste im Test aufzurufen.
  for (const [commandName, target] of [
    ['hexedit','https://hexed.it/'], ['cyberchef','https://gchq.github.io/CyberChef/'], ['jimpl','https://jimpl.com/']
  ]) {
    const context = page.context()
    await context.route('https://**/*',route=>route.fulfill({contentType:'text/html',body:'Werkzeug'}))
    const popup = context.waitForEvent('page')
    await command('tools '+commandName)
    const tab = await popup
    await tab.waitForURL(target,{timeout:5000})
    assert.equal(await tab.evaluate(()=>window.opener),null)
    await tab.close()
    await context.unroute('https://**/*')
  }
  await page.evaluate(()=>window.open=()=>null)
  await command('tools jimpl')
  assert.match(await output(),/https:\/\/jimpl.com/)
  await page.route('**/daten/*.bin',route=>route.abort())
  await command('get einsatz.log')
  await page.getByText('Download fehlgeschlagen.',{exact:false}).waitFor()
  await page.unroute('**/daten/*.bin')
  await command('bild')
  await command('effekte')
  await resume('start')
  assert.equal(await $('#panorama').evaluate(e=>e.offsetHeight),0)
  assert.equal(JSON.parse(await stored()).effects,false)
  await command('prolog')
  await press('Escape')
  await command('hint 1')
  await page.evaluate(()=>document.documentElement.style.fontSize='27px')
  for (const size of [viewport,{width:910,height:512},{width:683,height:384}]) {
    await page.setViewportSize(size)
    const box = await $('#command').boundingBox()
    assert(box.y>=0 && box.y+box.height<=size.height && box.width>10)
    await press('Tab')
    assert.equal(await focus(),'side')
    await press('End')
    assert(await $('#side').evaluate(e=>e.scrollHeight>=e.clientHeight))
    await press('Escape')
    await command('hint 2')
    assert.match(await output(),/Vergleicht beide Uhrzeiten/)
  }
  console.log('Prolog, Tutorial, Tastatur, vergrößerte Schrift, Werkzeugaufrufe, blockierter Tab und Downloadfehler OK')

  for (const [i,route] of routes.entries()) {
    const notes = i===1
    await fresh(i===0 ? 'no-preference' : 'reduce')
    await command('start')
    for (const [step,id] of route.entries()) {
      if (id!==1) await command('cd '+archive[id].folder)
      assert.equal((await game()).dir,id)
      await command('ls')
      await command('cat auftrag.txt')
      assert.equal((await $('.auftrag').last().textContent()),archive[id].files.at(-1).text)
      assert.doesNotMatch(await text('body'),/\u00b7|Antwortformat|freiwillige Notizen|Uhrzeit mit Sekunden/)
      if (!i) await getAll(id)
      if (notes && id===1) {
        await command('log')
        await insert(team)
        await press('Tab')
        await insert(note.split('\n')[0])
        await press('Enter')
        await insert(note.split('\n')[1])
        await press('Tab')
        await insert('Fünf Äpfel')
        await press('Shift+Tab')
        assert.equal(await page.evaluate(()=>document.activeElement.value),note)
        await shot('log')
        await resume('weiter')
        assert.equal(await $('textarea').first().inputValue(),note)
        await press('Shift+Tab')
        assert(await exportButton().evaluate(btn=>btn===document.activeElement))
        const direct = await copy('export',()=>press('Enter'))
        assert(direct.toString().includes(note))
        assert(direct.toString().includes('Fünf Äpfel'))
        assert(await $('#editor').isVisible())
        await press('Escape')
        assert((await text('#side')).includes(note))
        assert.equal(await $('#side script').count(),0)
        const bytes = await copy('export')
        assert.deepEqual(direct,bytes)
        assert(!bytes.toString().includes('Spur 02'))
      }
      await command('solve '+solutions[id][i%solutions[id].length])
      assert.equal((await game()).solved.at(-1),id)
      if (notes && step===1) await resume('weiter')
      let pages = 0
      while (await $('#readMore').isVisible()) {
        if (notes && step===6 && pages===1) await resume('start')
        if (id===7) assert.equal(await $('body.revealed').count(),0)
        if (!i && id===10 && pages===1) await screenshotLater('tape')
        await press('Enter')
        assert(++pages<9)
      }
      assert.equal((await game()).dir,id)
      assert.equal(pages,[0,0,1,0,2,2,5,0,1,5][step])
      if (id===7) {
        assert.equal(await $('body.revealed').count(),1)
        if (!i) await screenshotLater('main')
        assert.equal(await $('#history .radio').count(),1)
        assert(!(await text('#history')).includes('M7, Band 17'))
        assert(!(await game()).extra)
        await command('solve sued.cfg 08:17:06')
        assert.match(await output(),/Bereits gelöst/)
        assert.equal(await $('#history .radio').count(),1)
        if (notes) {
          await resume('weiter')
          await command('bericht')
          await insert(report)
          await resume('weiter')
          assert.equal(await $('textarea').inputValue(),report)
          const draft = await copy('export',()=>exportButton().click())
          assert(draft.toString().includes(report))
          assert(!draft.toString().includes('Spur 08'))
          await press('Escape')
        }
        await command('nachtrag')
        await command('nachtrag')
        assert.equal((await game()).seen.filter(k=>k==='extra').length,1)
      }
    }
    assert.equal(await $('body.tilted').count(),1)
    if (!i) await screenshotLater('end')
    assert.match(await text('#history'),/Du hast noch ein Paar Socken/)
    assert.match(await text('#history'),/RH \/ Ruth Hansen/)
    assert.match(await output(),/log +export/)
    assert.equal((await game()).seen.filter(k=>k==='ben').length,1)
    assert.equal((await game()).seen.filter(k=>k==='tilt').length,1)
    const dump = (await copy('export')).toString('utf8')
    assert.equal(dump.match(/Spur \d\d/g).length,10)
    assert(!/auftrag.txt|Ruth Hansen|sued.cfg 08:17:06|solve /.test(dump))
    for (const value of [note,team,report]) assert.equal(dump.includes(value),notes)
    assert.deepEqual((await game()).solved,route)
    if (notes) {
      await command('cd ~')
      await command('log')
      assert.equal(await $('textarea').first().inputValue(),note)
      await press('Escape')
      await command('status')
      assert.match(await text('#history'),/Die Nachricht erschien drei Sekunden danach/)
    }
    console.log('Abspann',route.join(' → '),notes ? 'mit Notizen und Bericht' : 'ohne Notizen')
  }
  assert.equal(downloads.size,32)
  console.log(downloads.size,'Downloads geprüft - 22 unveränderte Inhalte und 10 gekürzte Aufträge')

  const full = await stored()
  await page.reload()
  await command('tutorial')
  await command('log')
  await insert('Eigene Tutorialnotiz')
  await press('Escape')
  await expectHome()
  assert.equal(await stored(),full)
  await page.goto(url.replace('luma','zweiter'))
  assert(!/weiter|reset/.test(await text('#side')))
  await command('start')
  await page.goto(url)
  assert.equal(await stored(),full)
  await command('reset')
  await press('Escape')
  assert.equal(await stored(),full)
  for (const answer of ['reset ja','RESET JA ','RESET  JA','start','']) {
    await command('reset')
    await command(answer)
    assert.equal(await stored(),full)
  }
  await command('reset')
  await command('RESET JA')
  assert.equal(await stored(),null)
  assert.equal(await page.evaluate(()=>localStorage.length),1)
  assert.equal(await text('#history'),'')
  await press('ArrowUp')
  assert.equal(await $('#command').inputValue(),'')
  await page.evaluate(k=>localStorage.setItem(k,'{"version":123}'),key)
  await page.reload()
  assert.match(await text('#notice'),/Unbekanntes Speicherformat/)
  await command('start')
  await command('reset')
  await press('Escape')
  assert.equal(await stored(),'{"version":123}')
  await command('reset')
  await command('RESET JA')
  assert.equal(await stored(),null)
  await fresh('reduce',()=>Object.defineProperty(window,'localStorage',{get:()=>{throw new Error('Zugriff blockiert')}}))
  assert.match(await text('#notice'),/Neuladen[\s\S]*export/)
  await command('start')
  await command('solve 8:16:54')
  await command('cd funk')
  await command('solve png 3')
  assert.match(await output(),/cd kamera/)
  assert.match((await copy('export')).toString(),/Spur 03 .*gelöst/)
  await page.reload()
  assert(!/weiter|reset/.test(await text('#side')))
  assert.deepEqual(errors,[])
  console.log('Pfadtrennung, Reset mit Abbruch/Bestätigung, unbekannter und blockierter Speicher OK')
})
