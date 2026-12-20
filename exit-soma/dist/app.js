;(()=>{
'use strict'
const {ids,available,fresh,valid,judge,clean,facts,courseFields,address}=Soma
const {$,el,button,actions,figure,label,input,table,lookup,cameras,web,raster,drive,courseForm,plan}=Pult
const {intro,exercise,glossary,files,received}=Bord
const main=$('main'),modal=$('modal'),body=$('body')
const key='soma:'+location.pathname.replace(/index\.html$/,'')
const cards={0:exercise},replies={},labels={...Bord.labels}
const commands=/^(help|hilfe|hint|open|status|daten|tools|log|bericht|export|reset|clear|get|weiter|start|settings|tutorial|prolog|bilanz|home|ascii|hex|plan|quelle|befehl|film|resume)$/i
let s=fresh(),blocked=false,legacy=null,busy=true,previousFocus,mode='',screen='home'
let entries={},histories={},draw=()=>{},practice='',lamp=false,hidden=false
const active=()=>screen==='tutorial'?0:s.active
const solved=i=>s.done.includes(i)
const openIds=()=>available(s.done)
const num=i=>String(i).padStart(2,'0')
const state=()=>s.panes[s.active]??={}
const ctx=()=>({...facts(cards,s.answers),address:s.address})
const draft=()=>active()?(s.drafts[s.active]??cards[s.active].initial??''):practice
const title=i=>(solved(i)?'✓ ':'')+num(i)+' · '+cards[i].name
const history=()=>histories[active()]??={values:[],pos:0,back:''}

function warning(){
  $('warning').textContent=legacy?
    (legacy.version===1?'Spielstand der SOMA-Erstausgabe (Version 1). Die Aufgaben haben sich geändert.':'Unbekannter oder beschädigter Spielstand.')+' Die bisherigen Daten bleiben bis zur Bestätigung geschützt.':
    blocked?'Euer Stand bleibt nur in diesem Tab. Speichert das Logbuch, bevor ihr ihn schließt.':''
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
    }))s=saved
    else legacy=saved
  }
  busy=false
  render()
  if(!s.started && s.prolog!==null)prolog(s.prolog)
}

function dialog(title,content,kind='info'){
  if(!modal.open)previousFocus=document.activeElement
  mode=kind
  $('heading').textContent=title
  body.replaceChildren(content)
  modal.showModal()
  modal.scrollTop=0
  $('close').focus()
}
function close(){
  if(!modal.open)return
  if(mode==='prolog')s.prolog=null
  if(['pair','course','compare'].includes(mode))s.scene=null
  mode=''
  modal.close()
  body.replaceChildren()
  save()
  if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true})
  else $('cmd')?.focus({preventScroll:true})
}
$('close').onclick=close
modal.oncancel=e=>{e.preventDefault();close()}
function heading(text){
  const h=el('h1',text)
  h.tabIndex=-1
  return h
}
function reception(n=3){
  const out=el('div','','reception')
  for(let i=0;i<Math.min(n,4);i++)out.append(el('div',received))
  if(n>3)out.lastChild.append(' · neu '+(n-3))
  return out
}
function prolog(n=0){
  s.prolog=n
  const scene=intro[n]
  dialog(scene.title+' · '+(n+1)+' / '+intro.length,figure(scene.pic,labels[scene.pic]),'prolog')
  body.append(el('p',scene.text,'narrative'))
  if(n===1)body.append(reception())
  body.append(actions(...(n?[button('← Zurück',()=>prolog(n-1))]:[]),
    n<intro.length-1?button('Weiter →',()=>prolog(n+1),'primary'):
      button(s.started?'Zurück':'Ans Pult',()=>{close();if(!s.started)start(false)},'primary')))
  save()
}
function start(direct=true){
  if(legacy)return resetDialog()
  if(!s.started){
    s.started=true
    if(direct)s.scene='short'
  }
  screen=s.view
  render()
  save()
  if(s.prolog!==null)prolog(s.prolog)
  else if(s.scene==='compare')compare()
  else if(s.scene==='pair')pair()
  else if(s.scene==='course')reviewCourse()
}
function render(){
  observer?.disconnect()
  window.onresize=null
  document.documentElement.className=[s.large?'big':'',s.contrast?'high':'',s.quiet?'quiet':''].join(' ')
  const playing=screen==='play',home=screen==='home',test=screen==='tutorial'
  document.body.className=home?'home':playing||test?'play':'end'
  $('menu').replaceChildren()
  if(!home&&!test){
    $('menu').append(el('span',(solved(6)?'An Deck':s.active===6?'Messstation':'Ersatzpult')+' · '+s.done.length+' von 6 gelöst','location'),
      button('Funde','status'),button('Logbuch','log'))
    if(solved(6))$('menu').append(button('Bilanz','bilanz'))
  }
  $('menu').append(button('Ansicht','settings'))
  if(home||screen==='end')hero(home)
  else if(screen==='film')film()
  else if(screen==='balance')balance()
  else workspace()
  window.scrollTo(0,0)
  warning()
}
function hero(home){
  const section=el('section','','hero')
  section.append(el('div',home?'Informatik · Exitgame':'Mission erfüllt · An Deck','label'))
  if(home){
    const logo=el('img',undefined,'wordmark')
    logo.src='soma.svg';logo.alt='SOMA'
    section.append(logo,heading('Das Signal aus der Tiefe'),
      el('p','Der Rückweg ist verschüttet. Auf dem Schiff kommt von SOMA immer wieder dieselbe Zahl an. 76. Jona braucht euch am zweiten Pult.'))
    if(legacy)section.append(actions(button('Alte Notizen speichern','export'),button('Neues Team','reset')))
    else if(s.started)section.append(actions(button('Weiterspielen · Station '+num(s.active),'resume','primary'),button('Neues Team','reset')))
    else section.append(actions(button('Tauchgang beginnen','prolog','primary'),button('Direkt ans Pult','start')))
    if(!legacy)section.append(actions(button('Funkprobe','tutorial'),el('span','Eingabe ausprobieren','muted')))
  }else{
    section.append(heading('SOMA ist frei!'),figure('tang',labels.tang),el('p',replies[6].text,'narrative'),
      actions(button('Riffaufnahme öffnen','film','primary'),button('Bilanz ansehen','bilanz'),button('Zur Konsole','open 6')))
  }
  const footer=el('footer','','status')
  footer.append(el('b',home?'Forschungsschiff':'SOMA · geborgen'),el('span','Klasse 7　 /　 2–3 Personen　 /　 90 Min.'))
  main.replaceChildren(section,footer)
  if(!home)section.querySelector('h1').focus({preventScroll:true})
}
function film(){
  const section=el('section','','ending'),n=s.frame,pic='riff'+(n+1)
  const story=replies[6].frames[n]
  section.append(heading('Riffaufnahme · '+(n+1)+' / 3'),figure(pic,labels[pic]),el('p',story,'narrative'),
    actions(...(n?[button('← Zurück',()=>{s.frame--;render();save()})]:[]),
      n<2?button('Nächstes Bild →',()=>{s.frame++;render();save()},'primary'):button('Zur Bilanz','bilanz','primary')))
  main.replaceChildren(section)
  section.querySelector('h1').focus({preventScroll:true})
}
function fact(i){
  const [source,observation,effect]=replies[i].fact
  return actions(button(source+' ↗','quelle '+i),el('b',observation),el('span',effect))
}
function balance(){
  const section=el('section','','ending')
  section.append(heading('Bilanz · Zurück an Deck'),el('p','Woher kamen die beiden Anzeigen mit der 76? Erklärt es einander.'))
  const details=el('details')
  details.append(el('summary','Beide Anzeigen vergleichen'),table({title:'Am Ersatzpult',heads:['Quelle','Feld','Wert','Bedeutung'],rows:replies[6].balance}))
  section.append(details,...ids.map(fact),el('p',replies[6].report),
    actions(button('Bericht','bericht'),button('Logbuch speichern','export'),button('Riffaufnahme öffnen','film'),button('Zur Konsole','open 6')))
  main.replaceChildren(section)
}
function navigation(id){
  const track=el('nav','','track')
  track.setAttribute('aria-label','Stationen')
  if(!id){track.append(el('b','Funkprobe · Übungsgerät'),button(s.started?'Zur Mission':'Zum Start',s.started?'resume':'home'));return track}
  for(const i of ids){
    if(openIds().includes(i)){
      const b=button(title(i),'open '+i,solved(i)?'done':'')
      if(i===id)b.setAttribute('aria-current','true')
      track.append(b)
    }else{
      const lock=el('span',num(i),'lock')
      lock.setAttribute('aria-label','Station '+i+' gesperrt')
      track.append(lock)
    }
  }
  return track
}
function tools(id){
  const bar=actions(button('Hinweise','hint'),button('Begriffe','tools'),button('Bedienung','help'),button('Befehl','befehl'))
  if(id===2||id===6)bar.prepend(button('ASCII-Tafel','ascii'))
  if(id===5||id===6)bar.prepend(button('Hex-Tafel','hex'))
  if(id>=2)bar.prepend(button('Bauplan','plan'))
  bar.append(button('Daten als Text speichern','get'))
  bar.classList.add('tools')
  return bar
}
function found(){
  const bar=actions(),f=ctx()
  bar.classList.add('found')
  for(const [i,text] of [[1,'Tiefe '+f.depth+' · Bild '+f.frame],[2,'Kamera '+f.live],[3,solved(3)?replies[3].fact[1]:''],[5,'Boje '+f.buoy]])
    if(solved(i))bar.append(button(text+' ↗','quelle '+i))
  return bar
}
function data(box,c,id,full=false){
  if(!id){box.append(el('h2','Testkarte'),el('b',c.data));return}
  if(full)for(const t of c.tables||[])box.append(table(t))
  if(c.probe)box.append(el('b','Werftprobe · '+c.probe,'mono'))
  for(const note of c.notes){
    if(id===6&&!full)break
    box.append(el('p',note))
  }
  if(c.ascii&&(full||id===2))box.append(lookup(c,'ascii'))
  if(c.hex&&(full||id===5))box.append(lookup(c,'hex'))
}
function fold(box,key,title,make){
  const d=el('details')
  d.append(el('summary',title))
  make(d)
  const p=state()
  d.open=!!p[key]
  d.ontoggle=()=>{p[key]=d.open;save()}
  box.append(d)
}
function source(i){
  if(!openIds().includes(i))return
  const c=cards[i]
  dialog(c.title,el('p',solved(i)?replies[i].fact.join(' · '):c.goal))
  if(i===4)web(body,c,labels,()=>{},true,solved(4))(s.answers[4]||c.initial)
  data(body,c,i,true)
  if(i===3&&solved(3))body.append(figure('archiv',labels.archiv))
  body.append(actions(button('Station öffnen','open '+i)))
}
function chart(box){
  const key=solved(2)?'blick':'plan'
  box.append(figure(key,labels[key]))
  if(solved(3))box.append(figure('karte',labels.karte))
  if(solved(5))box.append(figure('bojen',labels.bojen))
}
function nextButtons(){
  if(solved(6))return actions(button('Riffaufnahme öffnen','film'),button('Zur Bilanz','bilanz'))
  return actions(...openIds().filter(i=>!solved(i)).map(i=>button(({2:'Kamera prüfen',3:'Kartenarchiv öffnen'})[i]||cards[i].name+' →','open '+i)))
}
function depth(box){
  const line=el('div','','depth'),output=el('div')
  const toggle=button('',()=>{
    hidden=!hidden
    if(hidden){
      s.received=Math.min(999999,s.received+1)
      s.compared=true
      main.querySelector('.confirmed p').textContent=replies[1].text
      message(replies[1].text,'success')
    }
    refresh()
    save()
  })
  function refresh(){
    toggle.textContent=hidden?'Tiefenanzeige einblenden':'Tiefenanzeige ausblenden'
    toggle.setAttribute('aria-pressed',String(hidden))
    line.textContent=hidden?'Anzeige aus · Tiefenhaltung an':'Tiefenmesser '+s.answers[1].replace(' ',' · ')+' m'
    output.replaceChildren(reception(s.received))
  }
  refresh()
  box.append(line,actions(toggle),output)
}
function compare(){
  if(!s.compared)s.received++
  s.compared=true
  s.scene='compare'
  render()
  dialog('Zwei Anzeigen',el('p','Tiefenmesser '+s.answers[1]+' m','mono'),'compare')
  body.append(reception(),el('p','Tiefenanzeige aus · Tiefenhaltung an','mono'),reception(s.received),el('p',replies[1].text,'narrative'),nextButtons())
  save()
}
function pair(){
  const c=cards[4]
  dialog('Die Hand am Hebel',el('p',replies[s.done.at(-1)].text,'narrative'),'pair')
  body.append(cameras(c,labels),el('p',c.comparison,'narrative'),actions(button('Zur Webwerkstatt','open 4','primary')))
  save()
}
function training(box){
  const b=button(lamp?'1':'0',()=>set(!lamp),'lamp')
  function set(v){
    lamp=v
    b.textContent=v?'1':'0'
    b.setAttribute('aria-pressed',String(v))
    b.setAttribute('aria-label','Testlampe · Wert '+b.textContent)
    if(!lamp)message('Die Testlampe ist zurückgesetzt.')
  }
  b.onkeydown=e=>{if(['0','1'].includes(e.key))set(e.key==='1')}
  b.setAttribute('aria-label','Testlampe · Wert '+b.textContent)
  b.setAttribute('aria-pressed',String(lamp))
  box.append(el('h2','Lampe im Raster'),el('p','Schaltet die Mitte mit der Leertaste um. Setzt die Lampe mit der Taste 0 zurück.'))
  const row=el('div','','testgrid')
  row.append('0',b,'0')
  box.append(row,el('p','Mit ↑ holt ihr den letzten Versuch zurück. Ändert ihn und sendet noch einmal.'))
}

function workspace(){
  const id=active(),c=cards[id],p=id?state():{}
  const wrap=el('div','','workspace'),task=el('section','','task'),split=el('div','','split')
  const left=el('section','','pane instrument'),right=el('section','','pane evidence')
  const tabs=actions(),scene=el('p','Jona · '+c.scene,'scene'),goal=heading(c.goal)
  tabs.classList.add('tabs')
  task.append(scene,goal)
  if([4,5].includes(id)){
    const toggle=button('',()=>{p.collapsed=!p.collapsed;show();save()})
    function show(){
      scene.hidden=!!p.collapsed
      toggle.textContent=scene.hidden?'Jona anzeigen':'Jona ausblenden'
    }
    show();task.prepend(toggle)
  }
  let summary
  if(id&&s.scene==='short'&&id===1){
    summary=el('div','','summary')
    summary.append(figure('riff1',labels.riff1),el('p',Bord.short),button('Verstanden',()=>{s.scene=null;summary.remove();summary=null;save();$('cmd').focus()}))
    right.append(summary)
  }
  const station=el('div','','row')
  station.append(el('h2',c.title))
  if(id>=3){
    function selectAddress(value){
      s.address=value
      for(const field of left.querySelectorAll('input[name=address]'))field.checked=field.value===value
    }
    const reset=button('Entwurf zurücksetzen',()=>{
      if(id===6){s.undoAddress=s.address;selectAddress('')}
      s.undo[id]=draft()
      setDraft(c.initial||'')
      undo.hidden=false
    })
    const undo=button('Rückgängig',()=>{
      if(id===6)selectAddress(s.undoAddress)
      setDraft(s.undo[id]);delete s.undo[id];undo.hidden=true;save()
    })
    undo.hidden=!Object.hasOwn(s.undo,id)
    station.append(actions(reset,undo))
  }
  left.append(station)
  draw=()=>{}
  if(!id){training(left);task.append(el('b',c.data,'mobileRecap'))}
  if(id>=1&&id<=3){
    for(const t of c.tables)left.append(table(t))
    if(id===1){
      if(solved(1))depth(left)
      else left.append(reception())
      fold(left,'map','Lage der Höhle',chart)
    }
    if(id===2)left.append(figure(solved(2)?'blick':'plan',labels[solved(2)?'blick':'plan']))
    if(id===3)draw=drive(right,c,setDraft)
  }
  if(id===4)draw=web(left,c,labels,setDraft,false,solved(4))
  if(id===5){
    draw=raster(left,c,setDraft)
    fold(right,'monitor','Repariertes Pult',box=>web(box,cards[4],labels,()=>{},true)(s.answers[4]))
  }
  if(id===6){
    draw=courseForm(left,c,s,setDraft,save)
    left.append(el('p',c.notes[0]),el('p',c.notes[1]))
    const toggle=button('',()=>{p.cone=!p.cone;show();save()})
    const map=el('div')
    function show(){
      toggle.textContent='Blick der Kamera '+(p.cone?'ausblenden':'einblenden')
      map.replaceChildren()
      plan(map,labels,courseFields(draft()).lever,p.cone)
    }
    show()
    right.append(actions(el('h2','Lageplan'),toggle),map)
    fold(right,'gate','Tor und Rückkanal',box=>box.append(...c.notes.slice(2,4).map(n=>el('p',n))))
  }
  data(right,c,id)
  if(id===2&&solved(2))right.prepend(figure('sand',labels.sand))
  if(id===3&&solved(3))right.prepend(figure('archiv',labels.archiv))
  if(id===5&&solved(5))right.prepend(figure('bojen',labels.bojen))
  if(id>=2&&id<=5)fold(right,'map','Lageplan und Belege',chart)
  if(solved(id)){
    const ok=el('div','','confirmed')
    ok.append(el('p',id===1&&!s.compared?'Tiefenhaltung an. Blendet zum Vergleich die Tiefenanzeige aus.':replies[id].text,'narrative'),
      nextButtons(),button('Gelösten Stand anzeigen',()=>solvedView(id)))
    right.prepend(ok)
  }
  const panes=[task,right,left]
  for(const [index,name] of ['Auftrag','Daten','Werkstatt'].entries()){
    const b=button(name,()=>{p.tab=index;switchTab();save()})
    tabs.append(b)
    panes[index].setAttribute('aria-label',name)
  }
  const small=matchMedia('(max-width:1050px),(max-height:689px)')
  const signals=left.querySelector('.reception')
  const tables=[...left.querySelectorAll(':scope > .tablewrap')]
  function placeContent(){
    if(tables.length && id!==5){
      if(small.matches && p.tab===1)right.prepend(...tables)
      else station.after(...tables)
    }
    if(!summary)return
    if(small.matches){
      task.append(summary)
      if(!p.tab)task.insertBefore(signals,summary)
      else if(p.tab===1)right.append(signals)
      else left.append(signals)
    }else{
      right.prepend(summary)
      left.insertBefore(signals,left.querySelector('details'))
    }
  }
  function switchTab(){
    placeContent()
    panes.forEach((pane,i)=>{
      const current=i===(p.tab||0)
      pane.classList.toggle('chosen',current)
      tabs.children[i].setAttribute('aria-pressed',String(current))
    })
  }
  switchTab()
  for(const [i,pane] of [left,right].entries()){
    pane.tabIndex=0
    pane.onscroll=()=>{p['top'+i]=pane.scrollTop;overflow();if(id)save()}
    split.append(pane)
  }
  const more=el('span','','more')
  function overflow(){
    const names=[left,right].filter(node=>node.clientHeight&&node.scrollTop+node.clientHeight+3<node.scrollHeight).map(node=>node.getAttribute('aria-label'))
    more.textContent=names.length?'Weitere Zeilen unten · '+names.join(' / '):''
  }
  const bar=tools(id)
  bar.append(more)
  wrap.append(navigation(id))
  if(id&&s.done.length&&id!==1)wrap.append(found())
  wrap.append(tabs,task,bar,split,consoleBox(c,id))
  main.replaceChildren(wrap)
  draw(draft())
  for(const [i,node] of [left,right].entries())node.scrollTop=p['top'+i]||0
  window.onresize=()=>{placeContent();overflow()}
  observePanes(split,overflow)
  print()
  $('cmd').focus({preventScroll:true})
}
let observer
function observePanes(split,refresh){
  observer=new ResizeObserver(refresh)
  observer.observe(split)
  for(const child of split.querySelectorAll('details,figure,img'))observer.observe(child)
}
function solvedView(id){
  const box=el('div','','stack')
  box.append(fact(id),el('p','Erster gültiger Entwurf · '+s.answers[id],'mono'))
  if(id===4)web(box,cards[id],labels,()=>{},true)(s.answers[id])
  if(id===5)box.append(figure('bojen',labels.bojen))
  if(id===6)box.append(el('p',ctx().buoy+' · '+ctx().depth))
  dialog('Gelöster Stand',box)
}
function consoleBox(c,id){
  const box=el('div','','console'),form=el('form','','prompt')
  const cmd=input('Antwort')
  cmd.id='cmd'
  cmd.value=draft()
  cmd.placeholder=c.example?'z. B. '+c.example:c.format
  cmd.onbeforeinput=()=>{
    if(cmd.selectionStart===0 && cmd.selectionEnd===cmd.value.length)history().before=draft()
  }
  cmd.oninput=()=>setDraft(cmd.value)
  cmd.onkeydown=historyKey
  const send=button(({4:'Entwurf anwenden',5:'Bild übertragen',6:'Kurs ansehen'})[id]||'Senden ↵',null,'primary')
  send.type='submit'
  form.append(cmd,send)
  form.onsubmit=e=>{e.preventDefault();run(cmd.value,true)}
  const stream=el('div')
  stream.id='stream'
  stream.setAttribute('role','status')
  const format=el('label',c.format+(c.example?' · z. B. '+c.example:''),'format')
  format.htmlFor='cmd'
  const log=button('Verlauf',()=>{
    dialog('Meldungen',el('p','Letzte Meldung zuerst'))
    for(const [text] of [...(entries[id]||[])].reverse())body.append(el('p',text))
  })
  const info=actions(format,stream,log)
  info.classList.add('feedback')
  const retry=button('Erneut laden',()=>run(cmd.value,true))
  retry.id='retry';retry.hidden=true
  info.append(retry)
  box.append(info,form)
  return box
}
function setDraft(value){
  const field=$('cmd')
  field.value=value
  if(active())s.drafts[s.active]=value
  else practice=value
  draw(value)
  $('retry').hidden=true
  save()
}
function print(){
  const last=entries[active()]?.at(-1)
  if(!$('stream'))return
  $('stream').textContent=last?.[0]||'Enter sendet · ↑ letzter Versuch · F2 Eingabe'
  $('stream').className=last?.[1]||'muted'
}
function message(text,cls=''){
  const list=entries[active()]??=[]
  list.push([text,cls])
  if(list.length>40)list.shift()
  print()
}
function historyKey(e){
  if(e.ctrlKey||e.altKey||e.metaKey||!['ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault()
  const h=history()
  if(h.pos===h.values.length)h.back=draft()
  h.pos=Math.max(0,Math.min(h.values.length,h.pos+(e.key==='ArrowUp'?-1:1)))
  setDraft(h.values[h.pos]??h.back)
}
function reviewCourse(){
  const c=cards[6],v=courseFields(draft())
  const row=c.tables[0].rows.find(r=>address(r)===s.address)
  if(!row||!v.complete){
    s.scene=null
    message(judge(6,draft(),c,ctx()).reason,'error')
    return
  }
  s.scene='course'
  dialog('Euer Kurs',table({title:'Ausgewählte Meldung',heads:c.tables[0].heads,rows:[row]}),'course')
  body.append(actions(el('b','Bildzeichen '+v.sign),el('b','Hebel '+v.lever),el('b','Echo '+v.hex)))
  plan(body,labels,v.lever,true)
  body.append(actions(button('Kurs ändern',close),button('An Jona senden',()=>run(draft(),false,true),'primary')))
  save()
}
async function solve(raw,confirmed){
  const id=active(),c=cards[id]
  if(id===6&&!confirmed)return reviewCourse()
  const result=judge(id,raw,c,ctx())
  if(!result.ok){
    message(result.reason,'error')
    $('cmd').select()
    return
  }
  if(!id){message(c.success,'success');return}
  if(solved(id)){message('Gültige Lösung. Der erste Befund bleibt im Logbuch.','success');return}
  const done=[...s.done,id]
  try{await prepare(done)}catch{
    message('Die nächste Karte konnte nicht geladen werden. Euer Versuch steht noch im Feld.','error')
    $('retry').hidden=false
    return
  }
  s.done=done
  s.answers[id]=result.value
  s.scene=null
  state().top1=0
  state().tab=1
  if(id===6){
    s.view=screen='end'
  }else{
    if(id===1)state().tab=2
    if(done.length===3)s.scene='pair'
    message(id===1?'Tiefenhaltung an · Vergleicht beide Anzeigen.':replies[id].text,'success')
  }
  render()
  main.querySelector('h1').focus({preventScroll:true})
  if(s.scene==='pair')pair()
}
function edit(kind){
  const log=kind==='log',id=s.active
  dialog(log?'Logbuch · '+num(id):'Euer Bericht',el('p',log?'Was habt ihr gesehen? Wo findet ihr die Stelle wieder?':replies[6].report))
  const team=input('Teamkürzel',40),area=el('textarea')
  team.value=s.team
  team.oninput=()=>{s.team=team.value;save()}
  area.value=log?s.notes[id]||'':s.report
  area.maxLength=5000
  area.oninput=()=>{if(log)s.notes[id]=area.value;else s.report=area.value;save()}
  body.append(label('Teamkürzel · freiwillig, keine Namen',team),label('Freiwilliger Eintrag',area),
    actions(button('Fertig',close,'primary'),button('Logbuch speichern','export')))
  area.focus()
}
function download(name,text){
  const a=el('a')
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
function exportText(){
  const data=legacy||s
  const lines=['SOMA · '+(data.team||'')]
  for(const i of ids){
    if(!legacy&&solved(i))lines.push(replies[i].fact.join(' · '))
    if(typeof data.notes?.[i]==='string')lines.push('Notiz '+num(i)+'\n'+data.notes[i])
  }
  if(data.report)lines.push('Bericht\n'+data.report)
  return lines.join('\n\n')+'\n'
}
function resetDialog(){
  dialog('Neues Team',el('p','Beim Löschen gehen die Notizen und der Spielstand auf diesem Gerät verloren. Ihr könnt das Logbuch vorher speichern.'),'reset')
  const form=el('form','','stack'),field=input('Bestätigung')
  const confirm=el('button','Bestätigen')
  form.append(label('Zum Löschen genau RESET JA eingeben',field),actions(confirm,button('Abbrechen',close)))
  form.onsubmit=e=>{
    e.preventDefault()
    if(field.value!=='RESET JA')return close()
    close()
    try{localStorage.removeItem(key)}catch{blocked=true}
    s=fresh();legacy=null;entries={};histories={};hidden=false;practice=''
    screen='home'
    render()
  }
  body.append(actions(button('Logbuch speichern','export')),form)
  field.focus()
}
function settings(){
  dialog('Ansicht und Einstellungen','')
  for(const [prop,name] of [['large','Große Schrift'],['contrast','Hoher Kontrast'],['quiet','Nur Instrumente']]){
    const b=button(name+' · '+(s[prop]?'an':'aus'),()=>{
      s[prop]=!s[prop]
      render();save();settings()
      $(prop).focus()
    })
    b.id=prop
    b.setAttribute('aria-pressed',String(s[prop]))
    body.append(b,' ')
  }
  if(!legacy)body.append(actions(button('Prolog','prolog'),button('Funkprobe','tutorial')))
  if(s.started||legacy)body.append(actions(button('Logbuch speichern','export'),button('Neues Team','reset')))
}
function commandLine(){
  const form=el('form','','prompt'),field=input('Befehl')
  field.placeholder='z. B. hint 1'
  form.append(field,el('button','Ausführen'))
  form.onsubmit=e=>{e.preventDefault();run(field.value)}
  dialog('Befehl',form)
  previousFocus=$('cmd')
  field.focus()
}
function help(arg){
  const tips={
    solve:'Antwort mit oder ohne solve eingeben. Enter sendet sie. Mit ↑ holt ihr den letzten Versuch zurück. ↓ führt zum eigenen Entwurf.',
    hint:'1, 2, 3 oder alternativ öffnet eine Hilfe. Auch mit hilfe.',
    tools:'Begriffe und Glossar',daten:'Daten zur Aufgabe',get:'Daten als Text speichern',
    help:'Mit help und einem Befehl eine Erklärung lesen.',settings:'Ansicht und Teamwechsel',
    tutorial:'Funkprobe',prolog:'Einstieg lesen',home:'Startbild',start:'Tauchgang fortsetzen, auch mit weiter',clear:'Meldungen leeren'
  }
  if(active())Object.assign(tips,{status:'Freigegebene Stationen und Funde',open:'Mit open und einer Nummer die Station öffnen.',
    log:'Notiz schreiben',export:'Logbuch speichern',reset:'Neues Team · Löschen erst nach RESET JA'})
  if(active()===4)tips.solve+=' Sechs Wörter in Bildreihenfolge · Element Klasse Element Klasse Selektor Eigenschaft.'
  if(active()===5)tips.solve+=' Lücken mit 0, 1 oder Leertaste füllen. Löschen mit Entf. Die acht Bits können in zwei Vierergruppen stehen. 0x vor dem Hexwert ist erlaubt.'
  if(active()===6)tips.solve+=' Markiert die Adresse mit Tab und Pfeiltasten. Gebt die drei Werte ein und prüft den Kurs vor dem Senden.'
  if(solved(6))Object.assign(tips,{bericht:'Bericht schreiben',bilanz:'Bilanz ansehen',film:'Riffaufnahme öffnen'})
  dialog('Bedienung',el('p','F2 zur Antwort · Esc zurück · Über „Befehl“ bleibt euer Versuch stehen. Im Prolog mit ← und → blättern.'))
  for(const [name,text] of Object.entries(tips))if(!arg||arg===name)body.append(el('p',name+' · '+text))
}
function hint(arg){
  const c=cards[active()],index=['1','2','3','alternativ'].indexOf(arg)
  dialog(index<0?'Hinweise':index===3?'Anderer Weg':'Hinweis '+arg,el('p',c.goal,'question'))
  body.append(actions(...['1','2','3','alternativ'].map((a,i)=>button(i===3?'Anderer Weg':'Hinweis '+a,()=>hint(a)))))
  if(index>=0)body.append(el('p',c.hints[index]))
}
function terms(all=false){
  dialog(all?'Glossar':'Begriffe',el('p',cards[active()].goal))
  for(const k of all?Object.keys(glossary):cards[active()].terms)body.append(el('p',k+' · '+glossary[k]))
  if(!all)body.append(button('Ganzes Glossar',()=>terms(true)))
}

function openStation(i){
  if(!openIds().includes(i)){
    const missing=[2,3].filter(id=>!solved(id))
    message(i===4?(missing.length===2?'Für den Vergleich fehlen noch beide Bilder.':
      'Für den Vergleich fehlt noch '+(missing[0]===2?'das Kamerabild.':'der Archivfilm.')):'Diese Station ist noch gesperrt.','error')
    return
  }
  if(i!==1 && !s.compared)return compare()
  hidden=false
  s.active=i
  s.view=screen='play'
  render()
}
async function run(inputText,typed=false,confirmed=false){
  if(busy)return
  const raw=clean(inputText),id=active(),card=cards[id]
  const [cmd,...args]=raw.toLowerCase().split(' '),arg=args.join(' ')
  if(typed&&commands.test(cmd))setDraft(history().before??'')
  if(cmd==='export')return download('SOMA-Logbuch.txt',exportText())
  if(modal.open)close()
  if(!id&&['open','status','log','bericht','bilanz','film','quelle','plan'].includes(cmd))return message('Erst zur Mission wechseln.')
  busy=true
  try{
    switch(cmd){
      case 'start':case 'weiter':case 'resume':start();break
      case 'home':screen='home';render();break
      case 'tutorial':practice='';lamp=false;entries[0]=[];delete histories[0];screen='tutorial';render();break
      case 'prolog':prolog();break
      case 'settings':settings();break
      case 'help':help(arg);break
      case 'tools':terms();break
      case 'befehl':commandLine();break
      case 'reset':resetDialog();break
      case 'clear':entries[id]=[];print();break
      case 'open':openStation(Number(arg));break
      case 'quelle':source(Number(arg));break
      case 'hint':case 'hilfe':hint(arg);break
      case 'daten':if(id)source(id);else dialog('Testkarte',el('p',card.data));break
      case 'get':download('SOMA-'+num(id)+'.txt',card.data+'\n');break
      case 'log':edit(cmd);break
      case 'bericht':case 'bilanz':case 'film':
        if(!solved(6)){message('Die Fahrt läuft noch.');break}
        if(cmd==='bericht')edit(cmd)
        else{
          s.view=screen=cmd==='bilanz'?'balance':'film'
          if(cmd==='film')s.frame=0
          render()
        }
        break
      case 'status':
        dialog('Stationen und Funde',el('p',s.done.length+' von 6 gelöst'))
        for(const i of openIds())body.append(solved(i)?fact(i):button(title(i)+' · offen','open '+i))
        break
      case 'ascii':case 'hex':
        if(card[cmd])dialog(cmd==='ascii'?'ASCII-Tafel':'Hex-Tafel',lookup(card,cmd))
        else message('Diese Tafel gehört zu einer anderen Aufgabe.')
        break
      case 'plan':
        dialog('Bauplan',found())
        if(id===6){
          plan(body,labels,courseFields(draft()).lever,true)
          body.append(...card.notes.slice(0,4).map(n=>el('p',n)),el('p','Werftprobe · '+card.probe))
        }
        chart(body)
        break
      default:{
        if(!typed&&!confirmed&&cmd!=='solve'){message('Unbekannter Befehl. Öffnet die Bedienung.','error');break}
        if(!typed&&!confirmed)setDraft(inputText)
        const h=history()
        if(!confirmed&&raw){
          h.values.push(inputText)
          if(h.values.length>80)h.values.shift()
          h.pos=h.values.length
        }
        const field=$('cmd')
        field.readOnly=true
        try{await solve(inputText,confirmed)}finally{field.readOnly=false}
        break
      }
    }
  }finally{busy=false;save()}
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-cmd]')
  if(b)run(b.dataset.cmd)
})
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return
  if(mode==='prolog'&&['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault()
    prolog(Math.max(0,Math.min(intro.length-1,s.prolog+(e.key==='ArrowLeft'?-1:1))))
  }
  if(modal.open){
    if(['pair','course','compare'].includes(mode)&&e.key==='Enter'&&document.activeElement===$('close'))e.preventDefault()
    return
  }
  if(e.key==='Escape'&&screen==='tutorial')run(s.started?'resume':'home')
  if(e.key==='F2'){$('cmd')?.focus();e.preventDefault()}
})
boot()
})()
