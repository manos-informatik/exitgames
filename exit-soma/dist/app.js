;(function(){
'use strict'
const {ids,available,fresh,valid,judge,options,preview,clean} = Soma
const {intro,exercise,glossary,report,files} = Bord
const utility=/^(?:help|hilfe|hint|open|status|daten|tools|log|bericht|export|reset|clear|get|weiter|start|settings|tutorial|prolog|bilanz|home|ascii)$/i
const $ = id=>document.getElementById(id)
const el = (tag,text,cls)=>{
  const e=document.createElement(tag)
  if(text!==undefined)e.textContent=text
  if(cls)e.className=cls
  return e
}
function button(label,command,cls) {
  const b=el('button',label,cls)
  b.type='button'
  if(typeof command==='function')b.onclick=command
  else b.dataset.cmd=command
  return b
}
const main=$('main'), modal=$('modal'), body=$('body')
const key='soma:'+location.pathname.replace(/index\.html$/,'')
const cards={0:exercise}, replies={0:exercise.success}
let s=fresh(), blocked=false, protectedSave=false, busy=false, previousFocus
let historyList=[],historyPos=0, entries={},mode='',trial='',practice=''
const active=()=>s.view==='tutorial'?0:s.active
const openIds=()=>available(s.done)
const solved=i=>s.done.includes(i)
const number=i=>String(i).padStart(2,'0')
const status=i=>(solved(i)?'✓ ':'')+number(i)+' · '+cards[i].title
function warn() {
  $('warning').textContent=protectedSave?'Unbekannter Spielstand bleibt geschützt. Exportiert vor dem Neuladen. Erst reset erlaubt neues Speichern.':
    blocked?'Lokaler Speicher gesperrt. Ihr könnt im Tab spielen. Vor dem Neuladen exportieren.':''
}
function save() {
  if(!protectedSave)try{localStorage.setItem(key,JSON.stringify(s));blocked=false}catch{blocked=true}
  warn()
}
function restore() {
  let raw
  try {raw=localStorage.getItem(key)}catch{blocked=true}
  if(raw!==null && raw!==undefined){
    try{const state=JSON.parse(raw);if(!valid(state))throw Error();s=state}
    catch{protectedSave=true}
  }
  warn()
}
function load(id,reply=false) {
  if((reply?replies:cards)[id])return Promise.resolve()
  return new Promise((resolve,reject)=>{
    const script=el('script')
    script.src='daten/'+files[id][Number(reply)]+'.js'
    script.onload=()=>{
      script.remove()
      const record=Bord.content[script.dataset.key]
      if(!record || record.id!==id || (reply?!record.text:!record.data))return reject(Error('Daten'))
      if(reply)replies[id]=record.text
      else cards[id]=record
      resolve()
    }
    script.dataset.key=files[id][Number(reply)]
    script.onerror=()=>{script.remove();reject(Error('Laden'))}
    document.head.append(script)
  })
}
async function prepare(done) {
  await Promise.all([...available(done).map(i=>load(i)),...done.map(i=>load(i,true))])
}
function dialog(title,content,kind='info') {
  if(!modal.open)previousFocus=document.activeElement
  mode=kind
  $('heading').textContent=title
  body.replaceChildren(content)
  modal.showModal()
  modal.scrollTop=0
  $('close').focus()
}
function close() {
  if(mode==='prolog')s.scene=null
  if(['log','bericht'].includes(mode))s.view='play'
  mode=''
  modal.close()
  save()
  if(previousFocus?.isConnected)previousFocus.focus()
  else $('cmd')?.focus()
}
$('close').onclick=close
modal.oncancel=e=>{e.preventDefault();close()}
function actions(...buttons) {
  const wrap=el('div','','actions')
  wrap.append(...buttons)
  return wrap
}
function prolog(n=0) {
  s.scene=n
  save()
  dialog('Bordfunk · '+(n+1)+' / '+intro.length,el('p',intro[n],'sceneText'),'prolog')
  body.append(actions(...(n?[button('← Zurück',()=>prolog(n-1))]:[]),
    n===intro.length-1?button('Zur Mission','start','primary'):button('Weiter →',()=>prolog(n+1),'primary')))
}
function menu() {
  const playing=s.view==='play',home=s.view==='home'
  $('menu').replaceChildren(...[
    ...(home?[button('Prolog','prolog')]:[]),
    ...(playing?[button('Logbuch','log'),button('Übersicht','status')]:[]),
    ...(!home?[button('Hilfe','help')]:[]),button('Einstellungen','settings')
  ])
}
function home(ending=false) {
  document.body.className=ending?'end':'home'
  const section=el('section','','hero')
  section.append(el('div',ending?'Mission erfüllt · 06 / 06':'Informatik · Exitgame','label'))
  if(!ending){
    const logo=el('img',undefined,'wordmark')
    logo.src='soma.svg';logo.alt='SOMA'
    section.append(logo)
  }
  section.append(el('h1',ending?'SOMA ist frei!':'Das Signal aus der Tiefe'),
    el('p',ending?replies[6]:'SOMA steckt in einer Höhle fest. Aus der Tiefe kommt immer wieder die Zahl 76. Findet heraus, was sie bedeutet, und lotst das Tauchboot hinaus.'))
  section.append(ending?actions(button('Bilanz ansehen','bilanz','primary'),button('Bericht','bericht'),button('Zur Konsole','open 6')):
    actions(button(s.started?'Weiterspielen →':'Mission starten →','start','primary'),button('Funkprobe','tutorial')))
  const footer=el('footer','','status')
  footer.append(el('b',ending?'Verbindung stabil':s.started?'Spielstand · '+s.done.length+' / 6':'System bereit'),
    el('span','Klasse 7　 /　 2–3 Personen　 /　 90 Min.'))
  main.replaceChildren(section,footer)
  if(ending){section.querySelector('h1').tabIndex=-1;section.querySelector('h1').focus({preventScroll:true})}
  window.scrollTo(0,0)
}
function render() {
  document.documentElement.className=(s.large?'big ':'')+(s.contrast?'high':'')
  menu()
  if(s.view==='home')home()
  else if(s.view==='play'&&s.active===6&&solved(6)&&!trial)home(true)
  else workspace()
  save()
}
function workspace() {
  document.body.className='play'
  const id=active(),card=cards[id]
  const wrap=el('div','','workspace'),track=el('nav','','track')
  track.setAttribute('aria-label','Stationen')
  if(id){
    track.append(el('span','Station','label'))
    for(const i of ids) {
      if(!openIds().includes(i)){
        const lock=el('span',number(i),'lock')
        lock.title='Gesperrt'
        track.append(lock)
        continue
      }
      const b=button((solved(i)?'✓ ':'')+number(i),'open '+i,solved(i)?'done':'')
      b.title=status(i)
      b.setAttribute('aria-label',status(i))
      if(i===id)b.setAttribute('aria-current','true')
      track.append(b)
    }
    track.append(el('small',s.done.length+' / 6 gelöst'))
    if(solved(6))track.append(button('Abschluss','bilanz'))
  }else track.append(el('b','Übungsmodus'),button('Zur Mission','start'))
  const left=el('section','','pane'),right=el('section','','pane data')
  const cover=el('div','','sonar')
  cover.append(el('b',id?(solved(6)?'AUFGETAUCHT':solved(1)?'TIEFE · 76 m':'TIEFE · –– m'):'TEST · DECK'))
  if(id&&solved(2))cover.append(el('b','KAMERA · '+s.answers[2].replaceAll(' ','').toUpperCase()))
  if(id&&solved(3))cover.append(el('b','KARTE ✓'))
  if(id&&solved(5))cover.append(el('b','BOJE ✓'))
  const info=el('div','','inner stack')
  info.append(el('h1',card.title),el('p',card.scene,'scene'),el('p',card.goal))
  if([4,5].includes(id)) info.append(builder(id))
  const format=el('div')
  format.id='format'
  format.append(el('p',card.format),el('code','Beispiel · solve '+card.example))
  info.append(format)
  const hints=actions(el('span','Hinweise'),...[1,2,3,'alternativ'].map(x=>button(x==='alternativ'?'Anderer Weg':x,'hint '+x)))
  hints.classList.add('hints')
  info.append(hints)
  if(solved(id))info.append(el('p',replies[id],'success'),nextButtons())
  left.append(cover,info)
  const top=el('div','','row paneltop')
  top.append(button('Daten · '+(id?number(id):'Test'),'daten','label plain'),actions(button('Hinweise','hint'),button('Glossar','tools'),button('Kopie ↓','get')))
  const table=el('pre',card.data,'inner')
  table.tabIndex=0
  right.append(top,table)
  if(id===6)right.append(actions(button('Bisherige Funde','status'),button('ASCII-Tafel','ascii')))
  if(id===4||id===5)left.classList.add('construction')
  for(const [p,label] of [[left,'Auftrag'],[right,'Daten']]){
    p.tabIndex=0;p.setAttribute('aria-label',label)
  }
  const split=el('div','','split')
  split.append(left,right)
  const consoleBox=el('div','','console'),stream=el('div'),form=el('form','','prompt')
  stream.id='stream';stream.setAttribute('role','log');stream.tabIndex=0
  const label=el('label','soma ›')
  label.htmlFor='cmd'
  const cmd=el('input')
  cmd.id='cmd';cmd.autocomplete='off';cmd.spellcheck=false;cmd.maxLength=220
  cmd.setAttribute('aria-label','Antwort oder Befehl')
  cmd.placeholder='Antwort oder Befehl'
  cmd.value=id?s.drafts[id]||'':practice
  const send=button('Senden ↵',null,'primary')
  delete send.dataset.cmd
  send.type='submit'
  form.append(label,cmd,send)
  form.onsubmit=e=>{e.preventDefault();run(cmd.value,true)}
  cmd.oninput=()=>{if(!id)practice=cmd.value
    else if(!utility.test(clean(cmd.value).split(' ')[0]))s.drafts[id]=cmd.value
    save()}
  cmd.onkeydown=historyKey
  consoleBox.append(stream,form)
  wrap.append(track,split,consoleBox)
  main.replaceChildren(wrap)
  if(solved(id))message('Station gelöst. Mit Übersicht seht ihr alle Funde.','success')
  else if(!entries[id]?.length)message(
    id?'Lest Auftrag und Daten. Sendet eure Antwort direkt oder mit solve. Hilfe öffnet alle Befehle.':'Probiert daten, dann solve AUS und solve AN.')
  else print()
  cmd.focus({preventScroll:true})
  window.scrollTo(0,0)
}
function builder(id) {
  const box=el('div','','stack')
  box.id='builder'
  const fields=[]
  const update=(initial=false)=>{
    const raw=fields.map(f=>f.value).join(id===4?' ':'')
    const value=id===4?raw:raw+' '+$('hex').value
    if(initial!==true){
      s.work[id]=s.drafts[id]=value
      if($('cmd'))$('cmd').value=value
      save()
    }
    if(id===4) {
      sample.replaceChildren(...preview(raw).map(({tag,cls,ink,bg},i)=>{
        const line=el('div')
        const text=el(tag==='h1'?'strong':'span',cards[4].names[i])
        text.style.color=ink?'#ffb347':'white'
        if(bg)text.style.background='#ffb347'
        line.append(text,el('span','  <'+tag+' class="'+cls+'"> · '+(ink?'Text orange':bg?'Fläche orange':'weiß'),'markup'))
        return line
      }))
      sample.append(el('code',fields[4].value+' { '+fields[5].value+': #ffb347; }'))
    }
  }
  const sample=el('div','','sample')
  sample.setAttribute('aria-live','polite')
  const title=el('div','','row')
  title.append(el('b',id===4?'Webvorschau':'Pixelwerkstatt'),button('Versuch löschen',()=>{
    delete s.drafts[id];delete s.work[id];render()
  }))
  box.append(title)
  const saved=clean(s.work[id]||s.drafts[id]||'').replace(/^solve /i,'')
  if(id===4){
    const vals=saved.toLowerCase().split(' ')
    const controls=el('div','','actions')
    options.forEach((list,i)=>{
      const label=el('label',[cards[4].names[0],'Klasse',cards[4].names[1],'Klasse','Selektor','Eigenschaft'][i])
      const f=el('select')
      f.setAttribute('aria-label',i<4?cards[4].names[Math.floor(i/2)]+(i%2?' Klasse':' Element'):label.textContent)
      list.forEach(v=>f.append(new Option(v,v)))
      if(list.includes(vals[i]))f.value=vals[i]
      f.onchange=update
      fields.push(f)
      label.append(el('br'),f)
      controls.append(label)
    })
    box.append(controls,sample)
    update(true)
  } else {
    const grid=el('div','','raster')
    const bits=saved.match(/^([01]{8})/)?.[1]||'00000000'
    const rows=cards[5].data.split('\n').slice(1,6)
    rows.forEach((row,r)=>row.trim().split(/\s+/).slice(1).forEach((v,c)=>{
      if(r!==3)grid.append(el('span',v,v==='1'?'on':''))
      else{
        const b=button('',()=>{set(b.value==='1'?'0':'1');update()})
        function set(bit){
          b.value=bit;b.textContent=bit;b.setAttribute('aria-pressed',String(bit==='1'))
          b.setAttribute('aria-label','Zeile 4, Spalte '+(c+1)+', Wert '+bit)
        }
        set(bits[c]);fields.push(b);grid.append(b)
      }
    }))
    const hex=el('input')
    hex.maxLength=2;hex.id='hex';hex.placeholder='Hex'
    hex.value=saved.match(/^[01]{8} (\w{1,2})$/)?.[1]||''
    hex.oninput=update
    const l=el('label','Zeile 4 anklicken · Hexwert')
    l.htmlFor='hex'
    box.append(grid,actions(l,hex))
  }
  box.append(button('Vorschau senden',()=>{update();run($('cmd').value,true)}))
  return box
}
function print(){
  const stream=$('stream')
  if(!stream)return
  stream.replaceChildren(...entries[active()].map(([t,c])=>el('div',t,'response '+c)))
  stream.scrollTop=stream.scrollHeight
}
function message(text,cls='') {
  const list=entries[active()]??=[]
  list.push([text,cls])
  if(list.length>40)list.shift()
  print()
}
function historyKey(e){
  if(e.ctrlKey||e.altKey||e.metaKey||!['ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault()
  historyPos=Math.max(0,Math.min(historyList.length,historyPos+(e.key==='ArrowUp'?-1:1)))
  e.target.value=historyList[historyPos]||''
  e.target.oninput()
}
function nextButtons(){
  if(solved(6))return actions(button('Zur Bilanz','bilanz','primary'))
  return actions(...openIds().filter(i=>!solved(i)).map(i=>button(status(i)+' →','open '+i,'primary')))
}
function dossier(ending=false) {
  dialog(ending?'Tauchbericht · Mission erfüllt':'Stationsübersicht','')
  for(const i of openIds()){
    body.append(button(status(i),'open '+i))
    body.append(el('p',solved(i)?s.answers[i]+'\n'+replies[i]:'Noch offen','muted'))
    if(s.notes[i])body.append(el('p',s.notes[i]))
    body.append(el('br'))
  }
  if(ending)body.append(el('p',report),actions(button('Bericht','bericht'),button('Export','export')))
}
function edit(kind) {
  s.view=kind
  save()
  const isLog=kind==='log',id=s.active
  dialog(isLog?'Logbuch · '+number(id):'Euer Bericht',el('p',isLog?'Was habt ihr ausprobiert, beobachtet und daraus geschlossen?':report),kind)
  function field(name,value,commit,small=false){
    const label=el('label',name)
    const input=el(small?'input':'textarea')
    input.value=value
    input.maxLength=small?40:5000
    input.oninput=()=>{commit(input.value);save()}
    label.append(input);body.append(label)
    return input
  }
  field('Teamkürzel · freiwillig, keine Namen',s.team,v=>s.team=v,true)
  field('Freiwilliger Eintrag',isLog?s.notes[id]||'':s.report,v=>{if(isLog)s.notes[id]=v;else s.report=v}).focus()
  body.append(actions(button('Fertig',close,'primary'),button('Export','export')))
}
function download(name,text) {
  const a=el('a')
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
function exportText(){
  return ['SOMA · '+s.team,...openIds().map(i=>[
    status(i),solved(i)?s.answers[i]+'\n'+replies[i]:'offen',s.notes[i]||''].join('\n')),
    'Bericht',s.report].join('\n\n')+'\n'
}
function help(arg) {
  const commands={
    daten:'Zeigt die Daten der Station noch einmal.',get:'Speichert die Daten als Textdatei.',tools:'Öffnet das Glossar.',
    hint:'1, 2, 3 oder alternativ · öffnet eine Hilfe. Auch mit hilfe.',
    solve:'ANTWORT · prüft den Versuch. Beispiel für die Funkprobe · solve AN',
    start:'Öffnet die Mission oder setzt sie fort. Auch mit weiter.',
    prolog:'Liest den Einstieg in drei Teilen.',tutorial:'Öffnet die getrennte Funkprobe.',
    clear:'Leert die Ausgabe dieser Station.',help:'BEFEHL · zeigt die passende Erklärung.',
    settings:'Schriftgröße, Kontrast und Neustart.',home:'Zurück zum Startbildschirm.'
  }
  if(active())Object.assign(commands,{
    status:'Zeigt offene Stationen und Funde.',open:'NUMMER · öffnet eine verfügbare Station, etwa open 1.',
    log:'Notizen zur Station.',bericht:'Schreibt einen freiwilligen Bericht.',export:'Speichert Logbuch und Bericht als Text.',
    reset:'Löscht erst nach Bestätigung mit RESET JA den Spielstand.',
    ...(solved(6)?{bilanz:'Zeigt das Ergebnis der Mission.'}:{})
  })
  const what=arg==='hilfe'?'hint':arg==='weiter'?'start':arg
  dialog('Befehle',arg?(Object.hasOwn(commands,what)?commands[what]:'Unbekannter Befehl. Mit help seht ihr alle Befehle.'):
    'Enter sendet. ↑ und ↓ blättern in alten Eingaben. Esc schließt Fenster. F2 springt zur Eingabe. Über die Stationen könnt ihr frühere Daten nachlesen.\n\n'+
    Object.entries(commands).map(([k,v])=>k+'   '+v).join('\n\n'))
}
function resetDialog(){
  dialog('Spielstand löschen?',el('p','Exportiert zuerst eure Notizen. Gebt exakt RESET JA ein, um den Spielstand an diesem Ort zu löschen. Jede andere Eingabe bricht ab.'),'reset')
  const form=el('form','','stack'),input=el('input')
  input.setAttribute('aria-label','Bestätigung')
  input.autocomplete='off'
  const confirm=el('button','Bestätigen')
  form.append(input,actions(confirm,button('Abbrechen',close)))
  form.onsubmit=e=>{
    e.preventDefault()
    if(input.value!=='RESET JA')return close()
    try{localStorage.removeItem(key)}catch{blocked=true}
    s=fresh();entries={};historyList=[];historyPos=0;trial='';practice='';protectedSave=false
    mode='';modal.close();render()
  }
  body.append(form)
  input.focus()
}
function settings() {
  dialog('Einstellungen','')
  for(const [prop,label] of [['large','Große Schrift'],['contrast','Hoher Kontrast']]){
    const b=button(label,()=>{
      s[prop]=!s[prop];render();settings()
    })
    b.setAttribute('aria-pressed',String(s[prop]))
    body.append(b,' ')
  }
  body.append(actions(button('Prolog','prolog'),button('Funkprobe','tutorial'),button('Spiel zurücksetzen','reset')))
}
async function solve(raw) {
  const id=active(),card=cards[id]
  const result=judge(id,raw,card.target)
  if(!result.ok) {
    if(result.format && !/^solve\b/i.test($('cmd').value) && /^[a-zäöü]+$/i.test(raw) && id!==2 && id!==0)
      message('Unbekannter Befehl. Gebt help ein oder sendet eure Antwort mit solve.','error')
    else message(result.format?'Format · '+(result.reason||card.format)+' · Beispiel: solve '+card.example:result.reason,'error')
    $('cmd').select()
    return
  }
  if(!id){message(card.success,'success');return}
  if(solved(id)){
    message('Gültige Lösung. Der erste Befund bleibt im Logbuch.','success')
    return
  }
  const done=[...s.done,id]
  await prepare(done)
  s.done=done
  s.answers[id]=clean(raw)
  s.drafts[id]=result.value||clean(raw)
  if(result.value)s.work[id]=result.value
  trial=''
  render()
  if(id!==6){
    dialog('✓ Station '+number(id)+' gelöst',el('p',replies[id]),'success')
    body.append(nextButtons())
    body.querySelector('button').focus()
  }
}
function go(view,id=s.active) {
  if(view==='play')s.started=true
  s.active=id;s.view=view
  render()
}
async function run(input,typed=false){
  if(busy)return
  const raw=clean(input)
  if(!raw){message('Gebt eine Antwort oder einen Befehl ein. Mit help seht ihr die Möglichkeiten.','error');return}
  const [cmd,...args]=raw.toLowerCase().split(' '),arg=args.join(' ')
  if(modal.open)close()
  const id=active(),card=cards[id]
  if(typed){
    historyList.push(input)
    if(historyList.length>80)historyList.shift()
    historyPos=historyList.length
  }
  const field=$('cmd')
  if(typed && utility.test(cmd)){
    if(id)s.drafts[id]=s.work[id]||''
    else practice=''
  }
  busy=true
  if(field)field.readOnly=true
  try{
    if(!id && ['status','log','bericht','export','bilanz','open'].includes(cmd))return message('Erst mit start zur Mission wechseln.')
    if(!['solve','hint','hilfe','help','open'].includes(cmd) && arg && /^[a-z]+$/.test(cmd) &&
       !['c','a','b','d','p','h','l','r'].includes(cmd) && id!==2)
      return message('Unbekannter Befehl oder zusätzliche Argumente. Hilfe zeigt die Syntax.','error')
    switch(cmd){
      case 'start': case 'weiter': trial='';go('play');break
      case 'tutorial':practice='';entries[0]=[];go('tutorial');break
      case 'home':go('home');break
      case 'prolog':prolog();break
      case 'settings':settings();break
      case 'help':help(arg);break
      case 'tools':dialog('Bordglossar',glossary.replaceAll('\n','\n\n'));break
      case 'reset':resetDialog();break
      case 'status':dossier();break
      case 'bilanz':if(solved(6))dossier(true);else message('Die Mission läuft noch.');break
      case 'open':{
        const dest=Number(arg)
        if(!/^\d+$/.test(arg)||!openIds().includes(dest))message('Station nicht verfügbar. status zeigt offene Stationen.','error')
        else{trial='review';go('play',dest)}
        break
      }
      case 'ascii':if(id===6)dialog('ASCII-Tafel',el('pre',cards[2].data));else message('Unbekannter Befehl. Nutzt help.');break
      case 'daten':dialog('Daten',el('pre',card.data));body.firstChild.tabIndex=0;break
      case 'get':download('SOMA-'+number(id)+'.txt',card.data+'\n');break
      case 'log':case 'bericht':edit(cmd);break
      case 'export':download('SOMA-Logbuch.txt',exportText());break
      case 'clear':entries[id]=[];print();break
      case 'hint':case 'hilfe':{
        const idx=['1','2','3','alternativ'].indexOf(arg)
        if(idx<0)dialog('Hilfe wählen',actions(...['1','2','3','alternativ'].map(x=>button(x,'hint '+x))))
        else dialog(idx===3?'Anderer Weg':'Hinweis '+arg,card.hints[idx])
        break
      }
      default:await solve(cmd==='solve'?raw.slice(5).trim():raw);return
    }
    if(typed && field=== $('cmd')){
      field.value=s.work[id]||''
      field.oninput()
    }
  }catch{
    if(field)message('Die nächste Datei fehlt. Eingabe und Fortschritt bleiben erhalten. Prüft den Ordner daten und sendet erneut.','error')
    else loadError()
  }finally{
    busy=false
    if(field)field.readOnly=false
    save()
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-cmd]')
  if(b)run(b.dataset.cmd)
})
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return
  if(mode==='prolog'&&(['ArrowLeft','ArrowRight'].includes(e.key)||(e.key==='Enter'&&document.activeElement===$('close')))){
    e.preventDefault()
    if(e.key==='ArrowLeft')prolog(Math.max(0,s.scene-1))
    else if(s.scene<intro.length-1)prolog(s.scene+1)
    else run('start')
  }
  if(modal.open)return
  if(e.key==='Escape'&&s.view==='tutorial')run(s.started?'start':'home')
  if(e.key==='F2'){$('cmd')?.focus();e.preventDefault()}
})
function loadError(){
  main.replaceChildren(el('p','Borddaten fehlen. Prüft, ob der vollständige Spielordner verfügbar ist.','inner'),button('Erneut laden',()=>location.reload()))
}
async function boot(){
  restore()
  try{
    await prepare(s.done)
    if(!s.done.every(i=>judge(i,s.answers[i],cards[i].target).ok)){
      protectedSave=true;s=fresh()
    }
    const view=s.view
    if(['log','bericht'].includes(view))s.view='play'
    render()
    if(s.scene!==null)prolog(s.scene)
    else if(view==='log'||view==='bericht')edit(view)
  }catch(err){console.error(err);loadError()}
}
boot()
})()
