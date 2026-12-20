;(()=>{
'use strict'
const {ids,available,fresh,valid,judge,clean,facts,courseFields,address}=Soma
const {$,el,button,actions,figure,label,input,table,lookup,cameras,web,raster,drive,courseForm,plan}=Pult
const {intro,exercise,glossary,files,received}=Bord
const main=$('main')
const key='soma:'+location.pathname.replace(/index\.html$/,'')
const cards={0:exercise},replies={},labels={...Bord.labels}
const active=()=>screen==='tutorial'?0:s.active
const solved=i=>s.done.includes(i)
const openIds=()=>available(s.done)
const ctx=()=>({...facts(cards,s.answers),address:s.address})
const draft=()=>active()?(s.drafts[s.active]??cards[s.active].initial??''):practice
const history=()=>histories[active()]??={values:[],pos:0,back:''}

function warning(){
  $('warning').textContent=legacy?
    (legacy.version===1?'Spielstand der SOMA-Erstausgabe (Version 1). Die Aufgaben haben sich geändert.':'Unbekannter oder beschädigter Spielstand.')+' Die bisherigen Daten bleiben bis zur Bestätigung geschützt.':
    blocked?'Euer Stand bleibt nur in diesem Tab. Ladet das Bordbuch herunter, bevor ihr ihn schließt.':''
}
function save(){
  if(!legacy)try{localStorage.setItem(key,JSON.stringify(s));blocked=false}catch{blocked=true}
  warning()
}
function load(id,reply=false){
  const pool=reply?replies:cards
  if(pool[id])return Promise.resolve()
  const file=files[id][Number(reply)]
  return new Promise((resolve,reject)=>{
    const script=el('script')
    script.src='daten/'+file+'.js'
    script.onload=()=>{
      script.remove()
      const record=Bord.content[file]
      if(record?.id!==id || !(reply?record.fact:record.data))return reject(Error('Karte'))
      pool[id]=record
      if(reply)Object.assign(labels,record.labels)
      resolve()
    }
    script.onerror=()=>{script.remove();reject(Error('Laden'))}
    document.head.append(script)
  })
}
async function prepare(done){
  await Promise.all([...available(done).map(i=>load(i)),...done.map(i=>load(i,true))])
}
async function boot(){
  let raw
  try{raw=localStorage.getItem(key)}catch{blocked=true}
  let saved
  if(raw!=null){
    try{saved=JSON.parse(raw)}catch{legacy={}}
    if(!valid(saved,intro.length)){legacy=saved||{};saved=null}
  }
  try{
    await prepare(saved?.done||[])
  }catch{
    main.replaceChildren(el('p','Die Borddaten fehlen. Prüft den Spielordner. Der Spielstand bleibt erhalten.'),button('Erneut laden',boot))
    return
  }
  if(saved){
    const context=facts(cards,saved.answers)
    const address=context.buoy+' · '+context.depth
    if(saved.done.every(id=>{
      const result=judge(id,saved.answers[id],cards[id],{...context,address})
      return result.ok && result.value===saved.answers[id]
    }))s={...fresh(),...saved}
    else legacy=saved
  }
  busy=false
  home()
}

let s=fresh(),blocked=false,legacy=null,busy=true,screen='home'
let histories={},practice='',lamp=false,draw=()=>{},resetting=false,interruption=null
let scroll,out,work,cmd,rail,editor,reading=false,anchor,tool='',toolArg=''
let radio,provisional=null
const small=matchMedia('(max-width: 990px), (max-height: 540px)')
const playing=()=>screen==='play'
const workshop=()=>screen==='tutorial'||playing()&&s.view==='play'&&!s.scene&&(!solved(s.active)||s.replay)
const both=()=>solved(2)&&solved(3)
const names=['funk','tiefe','kamera','archiv','pult','tafel','lotse']
const prefix=()=> 'soma:/'+(playing()&&['pair','second'].includes(s.scene)?'pult':playing()&&s.view!=='play'?'deck':names[active()])+'>'
const controls='Enter sendet · ↑ ↓ Versuche · F2 Eingabe · / Befehl · Esc zurück'
const commands='help hilfe hint open status daten tools log bericht export reset clear get weiter start settings tutorial prolog bilanz home ascii hex plan quelle befehl film resume anzeigen vorschau boje ändern senden zurück neu undo begriffe glossar ansicht funk'.split(' ')
const focus=()=>cmd?.focus({preventScroll:true})
const add=(...nodes)=>out.append(...nodes)
const signal=t=>add(el('p',t,'reception'))
const story=t=>add(el('p',t,'narrative'))
const error=t=>add(el('p',t,'error'))
function art(pic){
  const fig=figure(pic,labels[pic])
  if(['riff1','riff2','riff3','tang','sonne','fels'].includes(pic))fig.className='illustration'
  add(fig)
}
const reception=()=>signal(Array(3).fill(received).join('\n'))
const echo=t=>add(el('div',prefix()+' '+t,'echo'))
const node=(tag,id)=>Object.assign(el(tag),{id})
const pictureName=i=>['','plan','blick','archiv','tafel','bojen','tang'][i]
function look(){
  document.documentElement.className=[s.large?'big':'',s.contrast?'high':'',s.quiet?'quiet':''].join(' ')
}
function home(){
  screen='home'
  resetting=false
  interruption=null
  cmd=null
  look();warning()
  document.body.className='home'
  $('menu').replaceChildren(button('Ansicht','settings'))
  const hero=el('section','','hero')
  hero.append(el('div','Forschungsschiff / Ersatzpult','label'),Pult.picture('soma','SOMA','wordmark'),
    el('h1','Das Signal aus der Tiefe'),el('pre',Array(3).fill(received).join('\n'),'beacon'))
  const ongoing=s.started||s.prolog!==null
  if(legacy)hero.append(actions(button('Bordbuch retten','export'),button('Neues Team','reset')))
  else hero.append(ongoing?actions(button('Weiterspielen','resume','primary'),button('Neues Team','reset')):
      actions(button('Tauchgang beginnen','prolog','primary'),button('Direkt ans Pult','start')),
    actions(button('Funkprobe','tutorial','plain')))
  main.replaceChildren(hero)
}

function terminal(mode){
  screen=mode
  resetting=false
  interruption=null
  reading=false
  radio=null
  tool=''
  document.body.className='play'
  const toggle=button('Lesehilfe','tools')
  toggle.id='toggle'
  $('menu').replaceChildren(el('span','Forschungsschiff / Ersatzpult','location'),toggle,button('Ansicht','settings'))
  const left=node('section','terminal')
  scroll=node('div','scroll')
  scroll.tabIndex=0
  scroll.setAttribute('aria-label','Terminalverlauf')
  const more=button('Neue Meldung ↓',()=>{
    if(anchor)jump(anchor)
    else scroll.scrollTop+=scroll.clientHeight*.85
    focus()
  })
  more.id='more';more.hidden=true
  left.append(actions(el('h1','Bordterminal','label'),more),scroll)
  out=node('div','history');out.setAttribute('role','log')
  work=node('div','work')
  scroll.append(out,work)
  const form=node('form','commandLine')
  cmd=input('Eingabe');cmd.id='cmd'
  const submit=el('button','Enter','primary')
  form.append(node('b','prefix'),cmd,submit)
  form.onsubmit=e=>{e.preventDefault();run(cmd.value,true)}
  cmd.oninput=typing
  cmd.onkeydown=keys
  editor=node('div','editor');editor.hidden=true
  left.append(form,editor,node('div','quick'))
  rail=node('aside','rail')
  rail.setAttribute('aria-label','Lesehilfe')
  main.replaceChildren(left,rail)
  scroll.onscroll=e=>{
    if(!cmd||e.target!==scroll)return
    if(scroll.scrollHeight-scroll.clientHeight-scroll.scrollTop<4){
      reading=false;anchor=null
    }else if(scroll.scrollTop<lastPosition-2)reading=true
    lastPosition=scroll.scrollTop
    moreButton()
  }
  scroll.onwheel=e=>{if(e.deltaY<0)reading=true}
  rail.classList.toggle('expanded',!small.matches)
  window.scrollTo(0,0)
  lastPosition=0
  draw=()=>{}
}
let lastPosition=0
function moreButton(){
  const more=$('more')
  more.hidden=scroll.scrollHeight-scroll.clientHeight-scroll.scrollTop<4
  more.textContent=anchor?'Neue Meldung ↓':'Weiter unten ↓'
}
function jump(target){
  if(!target?.isConnected)return
  reading=false
  anchor=null
  scroll.scrollTop+=target.getBoundingClientRect().top-scroll.getBoundingClientRect().top-10
  lastPosition=scroll.scrollTop
  moreButton()
}
function reveal(target,hold){
  if(!target?.isConnected)return
  if(hold){
    if(!anchor?.isConnected)anchor=target
    moreButton()
  }else jump(target)
}
function introPage(i){
  const scene=intro[i]
  add(el('h2',scene.title))
  art(scene.pic)
  story(scene.text)
  if(i===1)reception()
}
function startText(){
  if(s.full)intro.forEach((_,i)=>introPage(i))
  else{art('riff1');story(Bord.short);reception()}
}
function begin(full){
  if(!full)startText()
  s.started=true;s.full=full;s.prolog=null;s.scene=null
  screen='play'
  add(el('p',controls,'muted'))
  task(1)
}
function task(i){
  const c=cards[i]
  add(el('h2',c.title))
  if(c.directory)signal(c.directory)
  story(c.scene)
  radio=out.lastChild
  if(i===0)signal(c.data)
  if(i>0&&i<4)for(const data of c.tables)add(table(data))
  if(c.probe)signal('Werftprobe   '+c.probe)
  for(const note of c.notes||[])add(el('p',note,'note'))
}
function comparison(){
  signal('TIEFENKOPIE   aus\n'+received)
  story(replies[1].signal)
  story(replies[1].choice)
}
function hideOnce(){
  if(s.compared)return false
  s.compared=true;s.hidden=true
  if(s.scene==='compare')s.scene=null
  comparison()
  return true
}
function pair(){
  const c=cards[4]
  add(cameras(c,labels))
  story(c.comparison)
}
function fold(){
  if(!radio?.isConnected)return
  radio.hidden=!radio.hidden
}
function realization(request){
  story(cards[4].realization)
  if(request)story(cards[4].request)
}
function applied(parent){
  const view=el('div','','applied')
  web(view,cards[4],labels,null,true,true)(s.answers[4])
  const cams=view.querySelector('.cameras')
  cams.prepend(cams.lastElementChild)
  parent.append(view)
}
function success(i,first){
  const r=replies[i]
  switch(i){
    case 1:
      signal('TIEFENHALTUNG   '+ctx().depth+' · Bild '+ctx().frame+'\nTIEFENKOPIE     an')
      story(r.text)
      break
    case 2:
      signal(r.text)
      if(first){art('blick');story(r.first)}
      break
    case 3:
      signal(r.text)
      if(first)art('archiv')
      story(r.memory)
      if(first)story(r.first)
      break
    case 4:applied(out);story(r.text);break
    case 5:signal('BOJE   '+ctx().buoy);story(r.text);art('bojen');story(r.levels);break
    case 6:story(r.rescue);art('tang');break
  }
}
function source(i){
  const c=cards[i]
  if(solved(i)){
    const [where,what,detail]=replies[i].fact
    signal(where+'   '+what+(i===3&&both()?' · 14. August, Vorjahr · '+cards[4].archive:''))
    add(el('p',detail))
    if(i===4)applied(out)
    else art(pictureName(i))
    add(button('Notiz zur Quelle','log '+i))
  }else add(el('pre',c.data,'mono'))
}
function surface(){
  art('sonne');story(replies[6].surface);signal('Riffaufnahme verfügbar')
}
function frame(n){
  art('riff'+(n+1));story(replies[6].frames[n])
}
function balance(){
  add(table({title:'Zweimal 76',heads:['Quelle','Stelle','Wert','Bedeutung'],rows:replies[6].balance}))
}
function selected(){
  return cards[6].tables[0].rows.find(r=>address(r)===s.address)
}
function review(){
  const c=cards[6],v=courseFields(draft())
  add(table({title:'Ausgewählte Meldung',heads:c.tables[0].heads,rows:[selected()]}))
  plan(out,labels,v.lever,true)
  signal('Bildzeichen '+v.sign+'   ·   Echo '+v.hex)
  story(c.ready)
}
// Beim Fortsetzen nur die bestätigte Geschichte aufbauen. Private und verworfene
// Eingaben gehören weder in den Startbildschirm noch in den rekonstruierten Verlauf.
function resume(){
  if(!s.started){
    terminal('intro')
    s.prolog??=0
    for(let i=0;i<=s.prolog;i++)introPage(i)
    return out.querySelector('h2:last-of-type')
  }
  terminal('play')
  startText()
  let target=out.firstChild
  const mark=()=>{target=out.lastChild}
  for(const [index,i] of s.done.entries()){
    mark()
    if(i===4)realization(false)
    success(i,index===1)
    if(i===1&&s.compared){
      comparison()
      if(!s.hidden)signal('TIEFENKOPIE   '+ctx().depth+'\n'+received)
    }
    if(index===2){
      mark();pair()
      if(s.scene!=='pair')story(cards[4].again)
    }
    if(i===6&&s.view!=='play'&&s.scene!=='passage'){
      mark();surface()
      if(s.view==='film')for(let n=0;n<=s.frame;n++){mark();frame(n)}
      if(s.view==='balance'){mark();balance()}
    }
  }
  if(s.scene==='short')s.scene=null
  if(s.scene==='course'){
    if(selected()){mark();review()}
    else s.scene=null
  }
  if(workshop()){
    mark();task(s.active)
    if(s.active===4&&s.marked)realization(true)
  }
  return target.nextSibling||target
}
function setDraft(value){
  if(active())s.drafts[s.active]=value
  else practice=value
  if(!interruption)cmd.value=value
  draw(value)
  save()
}
function update(value){
  interruption=null
  setDraft(value)
  if(active()===4){
    const previous=out.lastChild
    markLive(true)
    if(previous!==out.lastChild)reveal(previous?.nextSibling||out.firstChild,reading)
  }
  prompt()
}
function markLive(request){
  if(s.marked||solved(4))return
  const lines=Soma.preview(draft()),n=cards[4].names.indexOf(ctx().live)
  if(lines[n]?.tag==='h1'&&lines[1-n].tag==='p'){
    s.marked=true
    realization(request)
    save()
  }
}
function buildWork(){
  work.replaceChildren()
  draw=()=>{}
  if(!workshop())return
  const i=active(),c=cards[i]
  switch(i){
    case 0:{
      const test=button('',()=>{lamp=!lamp;paint()},'lamp')
      function paint(){
        test.textContent=lamp?'1 · an':'0 · aus'
        test.setAttribute('aria-pressed',String(lamp))
      }
      test.onkeydown=e=>{if(['0','1'].includes(e.key)){lamp=e.key==='1';paint()}}
      paint()
      work.append(actions(el('span','Prüflampe · 0, 1 oder Leertaste'),test))
      break
    }
    case 3:draw=drive(work,c);break
    case 4:draw=web(work,c,labels,update);break
    case 5:draw=raster(work,c,update);break
    case 6:
      draw=courseForm(work,c,s,update,row=>run('boje '+row[0]+' '+parseInt(row[1])))
      plan(work,labels,courseFields(draft()).lever,true)
      break
  }
  draw(draft())
}
const hints=['1','2','3','alternativ']
const help={
  solve:'Direkt antworten oder solve voranstellen. Mit / einen Versuch kurz unterbrechen.',
  open:'Mit open und der Nummer aus status eine Station öffnen.',
  quelle:'Mit quelle und einer Nummer den Beleg lesen.',status:'Erreichbare Stationen und Funde.',
  daten:'Aktuelle Daten als Text.',get:'Daten als Textdatei herunterladen.',clear:'Nur den sichtbaren Verlauf leeren.',
  hint:'Hinweis 1, 2, 3 oder alternativ.',begriffe:'Fachwörter zur Aufgabe.',plan:'Bauplan und Blickrichtung.',
  ascii:'Zeichentafel.',hex:'Hexziffern.',anzeigen:'Mit anzeigen aus oder anzeigen an die Tiefenkopie schalten.',
  vorschau:'Mit vorschau und Filmbuchstaben das Laufwerk testen.',boje:'Mit boje, Kennung und Tiefe eine Meldung wählen.',
  ändern:'Kurs wieder bearbeiten.',senden:'Geprüften Kurs an Jona übermitteln.',
  log:'Ins Bordbuch schreiben.',export:'Bordbuch herunterladen.',settings:'Ansicht und Teamwechsel.',
  reset:'Neues Team. Löschen nur mit RESET JA.',tutorial:'Funkprobe.',home:'Startbild.',prolog:'Wachwechsel lesen.',
  weiter:'Weiterlesen oder Fahrt fortsetzen.',start:'Direkt ans Pult.',film:'Riffaufnahme öffnen.',
  bilanz:'Die beiden Anzeigen vergleichen.',bericht:'Bericht schreiben.'
}
function navigation(){
  const nav=actions()
  const go=(name,action,main=true)=>nav.append(button(name,action,main?'primary':''))
  if(resetting){go('Abbrechen','zurück');go('Bordbuch herunterladen','export',false)}
  else if(screen==='intro'){
    go(s.prolog===intro.length-1?'Ans Pult':'Weiterlesen','weiter')
    if(s.prolog)go('Zurück','zurück',false)
    go('Direkt ans Pult','start',false)
  }else if(!playing()){
    if(!legacy)go(s.started?'Weiterspielen':'Tauchgang beginnen',s.started?'resume':'prolog')
    go('Startbild','home',false)
  }else if(s.scene==='course'){
    go('Kurs ändern','ändern',false);go('An Jona senden','senden')
  }else if(s.scene==='passage'||s.scene==='pair')go('Weiterlesen','weiter')
  else if(s.view!=='play'){
    if(s.view==='film'){
      if(s.frame>0)go('← Voriges Bild','zurück',false)
      if(s.frame<2)go('Nächstes Bild →','weiter')
    }else go('Riffaufnahme öffnen','film')
    if(s.view==='balance'||s.view==='film'&&s.frame===2){
      go('Bilanz','bilanz',false);go('Bericht','bericht',false)
    }
  }else{
    if(s.scene==='compare')go('Tiefenkopie ausblenden','anzeigen aus')
    if(!workshop()||s.active===2||s.active===3||s.replay){
      const next=['','','Letztes Bordbild lesen','Vergleichsfahrt suchen','Bilder beschriften','Tafel vergrößern','Lotsenfunk öffnen']
      for(const i of openIds())if(!solved(i)&&(!workshop()||s.active!==i))
        go(next[i]||cards[i].name,'open '+i,!s.scene||s.scene==='second')
      if(solved(6))go('Zurück an Deck','film')
    }
    if(s.active===1&&s.compared&&!s.scene)
      go(s.hidden?'Tiefenkopie einblenden':'Tiefenkopie ausblenden','anzeigen '+(s.hidden?'an':'aus'),false)
  }
  return nav
}
function railContent(){
  const i=active(),c=cards[i],taskOpen=workshop()&&!resetting
  const head=actions(el('h2','Lesehilfe','label'))
  if(playing()&&s.scene!=='passage')head.append(el('span',s.done.length+' / 6','muted'))
  rail.replaceChildren(head)
  if(taskOpen){
    rail.append(el('h3',c.title),el('p',c.goal,'goal'),el('p',c.format+(c.example?' · z. B. '+c.example:''),'format'))
  }else if(playing()&&!resetting){
    const status={course:'Kurs zur Freigabe',compare:'Tiefe gehalten',pair:'Am Hebel',second:'Am Umschalter',passage:'Durch das Gitter'}
    rail.append(el('h3',status[s.scene]||(s.view!=='play'?'An Deck':replies[i]?.fact[0])))
  }
  const nav=navigation(),quick=$('quick')
  quick.replaceChildren()
  if(nav.childElementCount){
    rail.append(nav)
    if(small.matches&&!taskOpen&&screen!=='options'){
      for(const b of nav.children)if(b.dataset.cmd!=='export')quick.append(b.cloneNode(true))
    }
  }
  if(playing()&&!resetting&&s.done.length){
    const found=actions(...s.done.map(n=>button(replies[n].fact[0]+(n===1?' · Bild '+ctx().frame:''),'quelle '+n)))
    rail.append(el('h3','Quellen','sub'),found)
  }
  if(!resetting){
    const tools=actions()
    if(taskOpen)tools.append(button('Hinweise','hint'),button('Begriffe','begriffe'))
    if(playing()){
      tools.append(button('Bauplan','plan'))
      if(c.ascii&&taskOpen)tools.append(button('ASCII','ascii'))
      if(c.hex&&taskOpen)tools.append(button('Hex','hex'))
    }
    tools.append(button('Bedienung','help'))
    rail.append(tools)
  }
  const panel=node('section','panel')
  if(tool&&!resetting){
    rail.append(panel)
    const close=button('Schließen',()=>{tool='';railContent();focus()},'plain')
    panel.append(actions(el('h3',({hint:'Hinweise',begriffe:'Begriffe',glossar:'Glossar',plan:'Bauplan',ascii:'ASCII',hex:'Hex',settings:'Ansicht',help:'Bedienung'})[tool]),close))
    switch(tool){
      case 'hint':
        panel.append(actions(...hints.map((h,n)=>button(n===3?'Anderer Weg':'Hinweis '+h,'hint '+h))))
        if(hints.includes(toolArg))panel.append(el('p',c.hints[hints.indexOf(toolArg)]))
        break
      case 'ascii':case 'hex':panel.append(lookup(c,tool));break
      case 'plan':
        if(i===6){
          plan(panel,labels,courseFields(draft()).lever,true)
          for(const note of c.notes.slice(0,4))panel.append(el('p',note))
          panel.append(el('p','Werftprobe · '+c.probe))
        }
        for(const pic of ['plan',...solved(2)?['blick']:[],...solved(3)?['karte']:[],...solved(5)?['bojen']:[]])
          panel.append(figure(pic,labels[pic]))
        break
      case 'begriffe':case 'glossar':
        for(const name of tool==='glossar'?Object.keys(glossary):c.terms)panel.append(el('p',name+' · '+glossary[name]))
        if(tool!=='glossar')panel.append(button('Alle Begriffe','glossar'))
        break
      case 'settings':
        for(const [prop,name] of [['large','Große Schrift'],['contrast','Hoher Kontrast'],['quiet','Nur Instrumente']]){
          const b=button(name,'ansicht '+prop)
          b.setAttribute('aria-pressed',String(s[prop]))
          panel.append(b)
        }
        panel.append(actions(button('Neues Team','reset'),button('Startbild','home')))
        if(!legacy)panel.append(actions(button('Prolog','prolog'),button('Funkprobe','tutorial')))
        break
      case 'help':
        panel.append(el('p',controls))
        for(const [key,text] of Object.entries(help))if((!toolArg||key===toolArg)&&
          (solved(6)||!['film','bilanz','bericht'].includes(key)))panel.append(el('p',key+' · '+text))
        break
    }
  }
  if(playing()&&!resetting){
    const extra=actions(button('Bordbuch','log'),button('Funde','status'),button('Export','export'))
    if(taskOpen&&radio?.isConnected)extra.append(button(radio.hidden?'Funk aufklappen':'Funk einklappen','funk'))
    if(taskOpen){
      extra.append(button('Daten','daten'),button('Textdatei','get'))
      if(i>=3)extra.append(button('Entwurf leeren','neu'))
      if(Object.hasOwn(s.undo,i))extra.append(button('Rückgängig','undo'))
    }
    if(solved(i)&&s.replay)extra.append(button('Erste Freigabe','quelle '+i))
    if(solved(i)&&!workshop()&&!s.scene&&s.view==='play')extra.append(button('Probelauf','open '+i))
    rail.append(extra)
  }
  $('toggle').setAttribute('aria-expanded',String(!small.matches||rail.classList.contains('expanded')))
}
function prompt(){
  $('prefix').textContent=resetting?'reset>':interruption?'soma:/>':prefix()
}
function restore(){
  const backup=interruption
  interruption=null
  provisional=null
  cmd.value=resetting||!workshop()?'':draft()
  prompt()
  if(backup&&backup.id===active()&&backup.text===cmd.value)cmd.setSelectionRange(backup.from,backup.to)
}
function interrupt(){
  if(!interruption)interruption={id:active(),text:cmd.value,from:cmd.selectionStart,to:cmd.selectionEnd}
  cmd.value=''
  prompt();focus()
}
function typing(){
  if(interruption||resetting||!workshop())return
  const value=cmd.value,word=value.trimStart().split(/\s/)[0].toLowerCase()
  if(word.length===1&&commands.some(c=>c.startsWith(word)))provisional??=draft()
  if(word.length>1&&commands.some(c=>c.startsWith(word))&&provisional!==null){
    const keep=value
    setDraft(provisional)
    cmd.value=keep
    provisional=null
  }
  if(word&&commands.some(c=>c===word||(!value.trim().includes(' ')&&c.startsWith(word)))&&
     !/^[a-d]$/i.test(word))return
  if(word.length>1)provisional=null
  setDraft(value)
}
function keys(e){
  if(e.isComposing)return
  if(e.key==='/'&&!resetting){e.preventDefault();interrupt();return}
  if(e.ctrlKey||e.altKey||e.metaKey||!['ArrowUp','ArrowDown'].includes(e.key)||resetting||interruption||!workshop())return
  e.preventDefault()
  const h=history()
  if(h.pos===h.values.length)h.back=cmd.value
  h.pos=Math.max(0,Math.min(h.values.length,h.pos+(e.key==='ArrowUp'?-1:1)))
  setDraft(h.values[h.pos]??h.back)
}
function closeEditor(){
  editor.hidden=true;editor.replaceChildren()
  scroll.hidden=$('commandLine').hidden=false
  restore();focus()
}
function download(name,text){
  const a=el('a')
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
function exportText(call){
  const data=legacy||s
  const lines=['Bordbuch der SOMA'+(call?' · '+call:'')]
  for(const i of ids){
    if(!legacy&&solved(i)){
      lines.push(replies[i].fact.join(' · ')+(i===3&&both()?' · 14. August, Vorjahr · '+cards[4].archive:''))
    }
    if(typeof data.notes?.[i]==='string'&&data.notes[i])lines.push((legacy?'Notiz '+i:cards[i].name)+'\n'+data.notes[i])
  }
  if(typeof data.report==='string'&&data.report)lines.push('Bericht\n'+data.report)
  return lines.join('\n\n')+'\n'
}
function edit(kind,id){
  scroll.hidden=$('commandLine').hidden=true
  editor.hidden=false
  const back=button('Zurück',closeEditor)
  let field
  if(kind==='export'){
    field=input('Funkrufzeichen',32)
    field.value=(legacy||s).team||''
    const saveFile=()=>{
      if(!legacy){s.team=field.value;save()}
      download('SOMA-Bordbuch.txt',exportText(field.value.trim()))
      closeEditor()
    }
    editor.replaceChildren(el('h2','Bordbuch der SOMA'),label('Funkrufzeichen',field),
      el('p','Leer lassen oder ein Kürzel erfinden. Keine echten Namen.','muted'),
      actions(back,button('Als Text herunterladen',saveFile,'primary')))
    field.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();saveFile()}}
  }else{
    const report=kind==='bericht',i=id||active()
    const title=report?'Bericht':id?replies[i].fact[0]+(i===2?' / Bild '+ctx().frame:''):'Bordbuch / '+cards[i].name
    field=el('textarea')
    field.maxLength=5000
    field.value=report?s.report:s.notes[i]||''
    field.oninput=()=>{
      if(report)s.report=field.value
      else s.notes[i]=field.value
      save()
    }
    editor.replaceChildren(el('h2',title),label('Notiz',field),
      actions(back,button('Als Text herunterladen',()=>edit('export'))))
  }
  field.focus()
}
function openStation(i){
  if(!openIds().includes(i)){error('Diese Station ist noch nicht erreichbar.');return}
  if(s.scene==='pair'||s.scene==='second'){
    if(i!==4){error('Am Umschalter warten beide Bilder.');return}
    if(s.scene==='pair')story(cards[4].again)
  }
  if(solved(1))hideOnce()
  s.scene=null;s.active=i;s.replay=solved(i);s.view='play'
  tool=''
  task(i)
}
function advance(){
  if(screen==='intro'){
    if(s.prolog<intro.length-1)introPage(++s.prolog)
    else begin(true)
  }else if(!playing())return resume()
  else if(s.scene==='pair'){s.scene='second';story(cards[4].again)}
  else if(s.scene==='passage'){s.scene=null;s.view='end';surface()}
  else if(s.view==='end'){s.view='film';s.frame=0;frame(0)}
  else if(s.view==='film'&&s.frame<2)frame(++s.frame)
  else if(s.scene==='compare')hideOnce()
  else if(s.scene==='second')openStation(4)
  else if(s.scene==='course')signal('Kurs liegt vor · ändern / senden')
  else if(s.view==='play'){
    const next=openIds().filter(i=>!solved(i))
    if(next.length===1)openStation(next[0])
    else if(next.length)signal('Kamera · open 2     Kartenarchiv · open 3')
  }
}
async function solve(raw,send=false){
  const i=active(),c=cards[i]
  if(!send){
    setDraft(raw)
    const h=history()
    if(raw&&raw!==h.values.at(-1))h.values.push(raw)
    h.pos=h.values.length
    if(i===4)markLive(false)
    if(i===6&&selected()&&courseFields(raw).complete){
      s.scene='course';tool='';review();return
    }
  }
  const result=judge(i,raw,c,ctx())
  if(!result.ok){
    if(send)s.scene=null
    error(result.reason)
    return 'select'
  }
  if(!i){story(c.success);return 'select'}
  if(solved(i)){
    s.scene=null
    signal('Probelauf beendet. Gespeicherte Einstellung unverändert.')
    return 'select'
  }
  const done=[...s.done,i]
  try{await prepare(done)}catch{
    error('Die nächste Datei konnte nicht geladen werden. Der Versuch bleibt erhalten. Prüft den Spielordner.')
    add(button('Erneut laden',send?'senden':raw))
    return
  }
  s.answers[i]=result.value
  s.done=done;s.scene=null;s.replay=false;tool=''
  success(i,done.length===2)
  if(i===1)s.scene='compare'
  if(done.length===3){s.scene='pair';pair()}
  if(i===6)s.scene='passage'
}
function changeSettings(prop){
  if(!['large','contrast','quiet'].includes(prop))return
  s[prop]=!s[prop]
  look()
}
function clearSave(){
  try{localStorage.removeItem(key);blocked=false}catch{
    if(legacy||!blocked){error('Der gespeicherte Stand konnte nicht gelöscht werden.');return}
  }
  s=fresh();legacy=null;histories={};practice=''
  home()
}
function display(on){
  if(!solved(1)||!['aus','an'].includes(on))return error('Tiefenkopie nicht schaltbar.')
  if(on==='aus'&&hideOnce())return
  s.hidden=on==='aus'
  signal('TIEFENKOPIE   '+(s.hidden?'aus':ctx().depth)+'\n'+received)
}
function buoy(arg){
  const row=cards[6].tables[0].rows.find(r=>(r[0]+' '+parseInt(r[1])).toLowerCase()===arg.replace(/\s*m$/,''))
  if(!row)return error('Keine Meldung für diese Adresse.')
  s.address=address(row)
  draw(draft())
}
function status(){
  for(const i of openIds()){
    add(actions(button(i+' · '+cards[i].name,'open '+i),solved(i)?button(replies[i].fact[1],'quelle '+i):el('span','offen')))
  }
}
async function dispatch(raw,typed){
  const cleanText=clean(raw),[word,...args]=cleanText.toLowerCase().split(' '),arg=args.join(' ')
  if(screen==='home'){
    if(['resume','weiter'].includes(word)&&!legacy)return resume()
    if(word==='prolog'&&!legacy){terminal('intro');s.prolog=0;introPage(0);return}
    if(word==='start'&&!legacy){terminal('play');begin(false);return}
    terminal('options')
    if(!legacy)reception()
  }
  if(word==='home'){home();return}
  if(resetting){
    if(typed&&raw==='RESET JA'){clearSave();return}
    if(word==='export'){edit('export');return}
    if(word==='zurück'){resetting=false;signal('Löschen abgebrochen.');return}
    error('Zum Löschen genau RESET JA eingeben. Esc bricht ab.')
    return
  }
  const i=active(),c=cards[i],n=Number(arg)
  if(word==='clear'){
    out.replaceChildren()
    reading=false;anchor=null
    if(playing()&&s.scene==='course')review()
    return
  }
  if(!cleanText)return
  if(word!=='reset'||!legacy)echo(cleanText)
  if(legacy&&!['settings','ansicht','reset','export','tools'].includes(word))return
  switch(word){
    case 'reset':
      resetting=true;tool=''
      error('Spielstand und Notizen auf diesem Gerät löschen? Ladet das Bordbuch vorher herunter.')
      signal('Zum Löschen genau RESET JA eingeben. Esc bricht ab.')
      return
    case 'export':edit('export');return
    case 'settings':case 'help':case 'glossar':case 'plan':case 'begriffe':
      tool=word;toolArg=arg;return 'panel'
    case 'ansicht':changeSettings(arg);return 'panel'
    case 'tools':rail.classList.toggle('expanded');return
    case 'hilfe':case 'hint':tool='hint';toolArg=arg;return 'panel'
    case 'ascii':case 'hex':
      if(!c[word])return error('Diese Tafel ist hier nicht verfügbar.')
      tool=word;return 'panel'
    case 'befehl':return 'interrupt'
    case 'tutorial':
      terminal('tutorial');practice='';lamp=false;delete histories[0]
      task(0);return
    case 'prolog':
      if(s.started){intro.forEach((_,n)=>introPage(n));return}
      terminal('intro');s.prolog=0;introPage(0);return
    case 'resume':return resume()
    case 'start':
      if(s.started)return resume()
      if(screen!=='intro')terminal('play')
      begin(false);return
    case 'weiter':return advance()
    case 'zurück':
      if(screen==='intro'&&s.prolog>0)introPage(--s.prolog)
      else if(playing()&&s.view==='film'&&s.frame>0)frame(--s.frame)
      return
    case 'daten':add(el('pre',c.data,'mono'));return
    case 'get':download('SOMA-'+String(i).padStart(2,'0')+'.txt',c.data+'\n');return
  }
  if(!playing()){
    if(screen==='tutorial')return solve(raw)
    return error('Mit „weiter“ fortsetzen.')
  }
  switch(word){
    case 'quelle':return openIds().includes(n)?source(n):error('Die Quelle ist noch nicht erreichbar.')
    case 'log':edit('log',solved(n)?n:0);return
    case 'status':status();return
    case 'funk':fold();return
    case 'anzeigen':display(arg);return
    case 'bilanz':case 'film':case 'bericht':
      if(!solved(6)||s.scene)return error('Die Fahrt läuft noch.')
      if(word==='bericht'){edit(word);return}
      s.replay=false;tool=''
      if(word==='bilanz'){s.view='balance';balance()}
      else{s.view='film';s.frame=0;frame(0)}
      return
  }
  if(s.scene==='course'){
    if(word==='ändern'&&!arg){s.scene=null;return}
    if(word==='senden'&&!arg)return solve(draft(),true)
    return error('Der Kurs wartet auf „ändern“ oder „senden“.')
  }
  if(s.scene==='passage')return error('Mit „weiter“ fortsetzen.')
  if(word==='open'){openStation(n);return}
  if(!workshop())return error('Wählt eine Aktion aus der Lesehilfe.')
  if(word==='boje'&&i===6){buoy(arg);return}
  if(word==='vorschau'&&i===3&&/^(aus|[a-d])$/.test(arg)){
    setDraft(arg==='aus'?'':(arg.toUpperCase()+' '+Soma.filmFields(draft()).size).trim())
    return
  }
  if(word==='neu'||word==='undo'){
    if(word==='neu'){
      s.undo[i]=draft();s.undoAddress=s.address
      if(i===6)s.address=''
      setDraft(c.initial||'')
    }else if(Object.hasOwn(s.undo,i)){
      if(i===6)s.address=s.undoAddress
      setDraft(s.undo[i]);delete s.undo[i]
    }
    return
  }
  return solve(raw)
}
async function run(raw,typed=false){
  if(busy)return
  busy=true
  if(cmd)cmd.readOnly=true
  try{
    if(editor&&!editor.hidden&&screen!=='home')closeEditor()
    const previous=out?.lastChild,hold=reading,field=document.activeElement
    const layout=()=>[screen,s.active,s.view,s.scene,workshop()].join()
    const before=layout()
    const result=await dispatch(raw,typed)
    if(screen==='home')return
    const changed=before!==layout()
    if(changed||!previous)buildWork()
    else if(workshop())draw(draft())
    if(changed&&small.matches)rail.classList.remove('expanded')
    if(!previous||!editor.hidden)anchor=null
    if(result==='panel')rail.classList.add('expanded')
    railContent()
    restore()
    save()
    if(!editor.hidden)return
    if(result==='interrupt'){interrupt();return}
    const target=result instanceof Node?result:previous?.isConnected?previous.nextSibling:out.firstChild
    if(target)reveal(target,hold&&previous?.isConnected&&!(result instanceof Node))
    else if(!out.childElementCount)jump(work)
    if(result==='panel'){
      rail.scrollTop=Math.max(0,($('panel')?.offsetTop||0)-rail.offsetTop-rail.clientHeight*.35)
    }else if(changed)rail.scrollTop=0
    if(field?.isConnected&&work.contains(field))field.focus({preventScroll:true})
    else focus()
    if(result==='select')cmd.select()
    moreButton()
  }finally{busy=false;if(cmd)cmd.readOnly=false}
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-cmd]')
  if(b)run(b.dataset.cmd)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&(e.repeat||busy)){e.preventDefault();return}
  if(!cmd||busy)return
  if(e.key==='F2'||e.key==='Escape'){
    e.preventDefault()
    if(!editor.hidden){closeEditor();return}
    if(e.key==='Escape'){
      if(resetting){run('zurück');return}
      if(interruption){restore();focus();return}
      if(tool||rail.contains(e.target)||small.matches&&rail.classList.contains('expanded')){
        tool='';rail.classList.remove('expanded');railContent()
      }else if(screen==='tutorial'){run(s.started?'resume':'home');return}
      else if(s.scene==='course'){run('ändern');return}
    }
    focus()
  }else if(screen==='intro'&&!cmd.value&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();run(e.key==='ArrowLeft'?'zurück':'weiter')
  }
})
small.addEventListener('change',()=>{
  if(cmd){rail.classList.toggle('expanded',!small.matches);railContent()}
})
boot()
})()
