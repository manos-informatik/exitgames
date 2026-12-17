import { chromium } from 'playwright-core'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'

const types = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml'}
export async function localTest(test) {
  const server = createServer(async (req,res)=>{
    const file = req.url.match(/^\/informatik\/(?:luma|zweiter)\/((?:daten\/)?[a-z0-9.-]*)$/)?.[1]
    try {
      if (file === undefined) throw Error()
      const name = file || 'index.html'
      const content = await readFile(new URL('../dist/'+name,import.meta.url))
      res.writeHead(200,{'Content-Type':types[extname(name)] || 'application/octet-stream'})
      res.end(content)
    } catch { res.writeHead(404); res.end() }
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  let browser
  try {
    browser = await chromium.launch({channel:process.env.BROWSER || 'chrome'})
    await test(browser, 'http://127.0.0.1:' + server.address().port + '/informatik/luma/')
  } finally { await browser?.close(); server.close() }
}
