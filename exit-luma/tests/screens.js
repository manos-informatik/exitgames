import { localTest } from './server.js'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { mkdtemp } from 'node:fs/promises'
import assert from 'node:assert/strict'

const dir = await mkdtemp(join(tmpdir(),'luma-bildschirm-'))
console.log('Kontrollbilder in',dir)
await localTest(async(browser, url)=>{
  const page = await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce'})
  const errors = []
  page.on('pageerror',err=>errors.push(err))
  await page.goto(process.argv[2] || url)
  const shot = name=>page.screenshot({path:join(dir,name+'.png')})
  const command = async cmd=>{
    await page.keyboard.insertText(cmd)
    await page.keyboard.press('Enter')
  }
  await shot('home')
  await page.setViewportSize({width:910,height:512})
  await shot('zoom')
  await page.setViewportSize({width:683,height:384})
  await shot('zoom2')
  await page.setViewportSize({width:390,height:844})
  await shot('mobhome')
  await page.setViewportSize({width:1920,height:1080})
  await shot('large')
  await page.setViewportSize({width:1366,height:768})
  await command('prolog')
  await shot('read')
  for (let i=1;i<10;i++) await page.keyboard.press('Enter')
  await shot('mail')
  await page.keyboard.press('Escape')
  await command('start')
  await shot('first')
  await command('ls')
  await command('cat auftrag.txt')
  await shot('one')
  await command('solve 08:16:54 9')
  await shot('two')
  await command('cd funk')
  await command('cat auftrag.txt')
  await shot('funk')
  await page.setViewportSize({width:910,height:512})
  await shot('small')
  await page.setViewportSize({width:390,height:844})
  await shot('mobile')
  assert.equal(await page.locator('#position').textContent(),'~/funk')
  assert.deepEqual(errors,[])
})
