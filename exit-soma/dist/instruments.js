// Instrumente zeichnen immer den aktuellen Textentwurf. Sie speichern keinen zweiten Versuch.
;(()=>{
const {webFields,options,preview,pixels,group,courseFields,address,filmFields,storage}=Soma
const $=id=>document.getElementById(id)
function el(tag,text,cls){
  const node=document.createElement(tag)
  if(text!==undefined)node.textContent=text
  if(cls)node.className=cls
  return node
}
function button(label,command,cls){
  const b=el('button',label,cls)
  b.type='button'
  if(typeof command==='function')b.onclick=command
  else if(command)b.dataset.cmd=command
  return b
}
function actions(...items){
  const row=el('div','','actions')
  row.append(...items)
  return row
}
function picture(name,alt,cls=''){
  const img=el('img',undefined,'art '+cls)
  img.src=name+'.svg'
  img.alt=alt
  return img
}
function figure(name,caption){
  const fig=el('figure')
  fig.append(picture(name,''),el('figcaption',caption))
  return fig
}
function select(label,values,change){
  const field=el('select')
  field.add(new Option('–',''))
  for(const v of values)field.add(new Option(v,v))
  field.setAttribute('aria-label',label)
  field.onchange=change
  return field
}
function label(title,input){
  const l=el('label',title)
  l.append(input)
  return l
}
function input(name,length=220){
  const field=el('input')
  field.setAttribute('aria-label',name)
  field.maxLength=length
  field.autocomplete='off'
  field.spellcheck=false
  return field
}
function table({title,heads,rows},cell){
  const scroll=el('div','','tablewrap'),t=el('table')
  scroll.tabIndex=0
  scroll.setAttribute('role','region')
  scroll.setAttribute('aria-label',title)
  t.createCaption().textContent=title
  const head=t.createTHead().insertRow()
  for(const name of heads){
    const th=el('th',String(name))
    th.scope='col'
    head.append(th)
  }
  const body=t.createTBody()
  rows.forEach((row,r)=>{
    const tr=body.insertRow()
    row.forEach((v,c)=>{
      const td=el(c?'td':'th',String(v))
      if(!c)td.scope='row'
      tr.append(td)
      if(cell)cell(td,v,r,c,tr)
    })
  })
  scroll.append(t)
  return scroll
}
function lookup(card,key){
  const data=card[key],title=key==='ascii'?'ASCII':'Hex'
  const columns=key==='ascii'?5:4
  const rows=[]
  for(let i=0;i<data.length;i+=columns)rows.push(data.slice(i,i+columns).map(pair=>pair.join(' ')))
  return table({title:title+' · Zeichen und Dezimalwert',heads:Array(columns).fill('Zeichen / Wert'),rows})
}
function cameras(c,labels,repaired=false){
  const wrap=el('div','','cameras')
  for(const name of c.names){
    const old=name===c.archive,pic=old?'film':repaired?'tafel':'sand'
    const panel=figure(pic,(old&&repaired?'14. August, Vorjahr · ':'')+(old?c.filmCaption:labels[pic]))
    panel.className='screen'
    panel.prepend(el('div',name,'signal'))
    if(old&&repaired)panel.querySelector('img').src='stand.svg'
    wrap.append(panel)
  }
  return wrap
}
function web(box,c,labels,update,repaired=false,applied=false){
  const cams=cameras(c,labels,applied||repaired&&!!labels.tafel),controls=el('div','','fields')
  const code=el('div','','code'),css=el('input')
  css.type='checkbox'
  code.setAttribute('aria-live','polite')
  const fields=options.map((list,i)=>{
    const name=i<4?(i%2?'Klasse':'Element für '+c.names[i/2]):i===4?'Selektor':'Eigenschaft'
    const f=select(i<4?c.names[Math.floor(i/2)]+(i%2?' Klasse':' Element'):name,list,()=>{
      update(fields.map(x=>x.value||'?').join(' '))
    })
    controls.append(label(name,f))
    return f
  })
  if(!repaired)box.append(controls)
  box.append(cams,code)
  if(!repaired)box.append(label('Farbregel ausblenden ',css))
  let value=''
  function draw(raw){
    value=raw
    const values=webFields(raw)
    fields.forEach((f,i)=>f.value=values[i])
    code.replaceChildren()
    const lines=preview(raw)
    lines.forEach(({tag,cls,ink,bg,hit},i)=>{
      const title=cams.children[i].firstChild
      title.className='signal'+(tag==='h1'?' headline':'')+(!css.checked&&ink?' ink':'')+(!css.checked&&bg?' orange':'')
      const html='<'+(tag||'?')+' class="'+(cls||'?')+'">'+c.names[i]+'</'+(tag||'?')+'>'
      const effect=css.checked?'Farbregel ausgeblendet':bg?'Hintergrund orange':ink?'Schrift orange':'Schrift weiß'
      code.append(el('div',html+' · '+(tag==='h1'?'Überschrift':tag==='p'?'Absatz':'?')+' · '+(hit?'ausgewählt':'nicht ausgewählt')+' · '+effect,hit?'hit':''))
    })
    code.append(el('div',(values[4]||'?')+' { '+(values[5]||'?')+': #ffb347; }   Selektor trifft '+lines.filter(l=>l.hit).length+' von 2 Zeilen'))
  }
  css.onchange=()=>draw(value)
  return draw
}
// Das Bild kommt von der Deckkamera. Nur die Meldung darunter ist bearbeitbar.
function deckImages(frames,indices,choose){
  const strip=el('div','','deck-images')
  const buttons=[]
  for(const index of indices){
    const frame=frames[index],name='Bild '+(index+1)
    const fig=figure(frame.pic,frame.description)
    const img=fig.querySelector('img')
    img.onerror=()=>fig.classList.add('missing')
    fig.prepend(el('b',name,'frame-name'))
    if(choose){
      const picks=actions()
      for(const value of ['AN','AUS']){
        const b=button(indices.length===1?'solve '+value:value,()=>choose(index,value))
        b.setAttribute('aria-label',name+' · '+b.textContent)
        picks.append(b)
        buttons.push({index,value,b})
      }
      fig.append(picks)
    }
    strip.append(fig)
  }
  return {strip,draw:raw=>{
    const values=Soma.answer(raw).toUpperCase().split(' ')
    for(const {index,value,b} of buttons)b.setAttribute('aria-pressed',String(values[index]===value))
  }}
}

function raster(box,c,update){
  const hex=input('Hexwert',4),buttons=[]
  hex.id='hex'
  function send(){
    update((group(buttons.map(b=>b.value).join(''))+' '+hex.value).trim())
  }
  const grid=table(c.tables[0],(td,v,r,col)=>{
    if(col && r<5)td.className=v==='1'?'on':''
    if(v!=='?')return
    const b=button('?',()=>{b.value=b.value==='1'?'0':'1';send()})
    b.onkeydown=e=>{
      if(['0','1','Delete','Backspace'].includes(e.key)){
        e.preventDefault()
        b.value=e.key.length===1?e.key:'?'
        send()
      }
    }
    b.dataset.row=r+1
    buttons[col-1]=b
    td.replaceChildren(b)
  })
  grid.classList.add('raster')
  hex.oninput=send
  box.append(grid,el('p',c.guide,'note'),actions(label('Hexwert ',hex),el('span','Nur ? ergänzen · 0, 1 oder Leertaste','muted')))
  return raw=>{
    const draft=pixels(raw)
    buttons.forEach((b,i)=>{
      const bit=draft.bits[i]
      b.value=b.textContent=bit
      b.setAttribute('aria-pressed',bit==='?'?'mixed':String(bit==='1'))
      b.setAttribute('aria-label','Zeile '+b.dataset.row+', Spalte '+(i+1)+', '+(bit==='?'?'offen':'Wert '+bit))
    })
    if(document.activeElement!==hex)hex.value=draft.hex
  }
}
function drive(box,c){
  const data=storage(c)
  const bar=el('div','','storage'),choices=actions(el('span','Vorschau A bis D'))
  const capacity=el('strong')
  capacity.setAttribute('role','status')
  const buttons=data.films.map(f=>button(f.name,'vorschau '+f.name))
  choices.append(...buttons,button('Ohne Film','vorschau aus'))
  box.append(choices,bar,capacity,el('small','Ausschnitt am Laufwerksende · der belegte Bereich ist verkürzt.'))
  return raw=>{
    const current=data.films.find(f=>f.name===filmFields(raw).name)
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===current?.name)))
    bar.replaceChildren()
    const free=current?current.free:data.room
    capacity.textContent=free<0n?'Kapazität überschritten':free===0n?'Laufwerk voll':'Platz übrig'
    capacity.className=free<0n?'error':'success'
    for(const [name,size] of [['belegt',data.used],['Karte',data.map],['Sonar',data.sonar],['Film',current?.size||0n],['frei',free]]){
      const segment=el('span',name)
      if(name==='frei'&&size<=0n)segment.hidden=true
      segment.style.flexGrow=String(Math.max(0,Number(name==='belegt'?300000000n:size)/1e8))
      if(size<=0n)segment.className='empty'
      bar.append(segment)
    }
  }
}
function courseForm(box,c,s,update,choose){
  const list=table(c.tables[0],(td,v,r,col,tr)=>{
    const row=c.tables[0].rows[r]
    if(col){
      td.setAttribute('aria-label',c.tables[0].heads[col]+' '+v)
      return
    }
    const radio=input('Boje '+address(row)+', Torleiste innen '+row[2]+', Seite ASCII '+row[3])
    radio.type='radio';radio.name='address';radio.value=address(row)
    radio.checked=radio.value===s.address
    radio.onchange=()=>choose(row)
    tr.onclick=()=>{if(!radio.checked)radio.click();radio.focus()}
    td.prepend(radio)
  })
  list.classList.add('signals')
  const near=el('div',Bord.received,'near')
  const sign=select('Freie Seite im Heckbild (L/R)',['L','R'],send),lever=select('Hebel am Pult',['links','rechts'],send),echo=input('Echo der Torleiste (Hex)',4)
  echo.oninput=send
  function send(){update([(sign.value||'?'),(lever.value||'?'),echo.value].join(' ').trim())}
  box.append(el('p',c.nearNote,'note'),near,el('p',c.addressNote),list,
    actions(label('Freie Seite im Heckbild (L/R)',sign),label('Hebel am Pult',lever),label('Echo der Torleiste (Hex)',echo)))
  return raw=>{
    near.classList.toggle('sample',!!s.address)
    list.querySelectorAll('input').forEach(radio=>{
      radio.checked=radio.value===s.address
      radio.closest('tr').lastChild.classList.toggle('sample',radio.checked)
    })
    const v=courseFields(raw)
    sign.value=v.sign;lever.value=v.lever
    if(document.activeElement!==echo)echo.value=v.hex
    for(const caption of document.querySelectorAll('#work .arrow,#panel .arrow'))drawArrow(caption,v.lever)
  }
}
function arrow(lever){
  return lever?'Hebel am Pult '+lever+'\nBewegung im Heckbild nach '+(lever==='rechts'?'links ←':'rechts →'):'Noch kein Schub'
}
function drawArrow(node,lever){
  node.textContent=arrow(lever)
  node.parentNode.querySelector('.mapImage').dataset.lever=lever
}
function plan(box,labels,lever,cone=false){
  const fig=figure(cone?'kegel':'tor',labels.tor)
  const caption=el('span',arrow(lever),'arrow')
  fig.classList.add('plan')
  const mapImage=el('div','','mapImage')
  mapImage.append(fig.firstChild)
  fig.prepend(mapImage)
  fig.append(caption)
  drawArrow(caption,lever)
  box.append(fig)
}
globalThis.Pult={$,el,button,actions,picture,figure,label,input,table,lookup,cameras,web,deckImages,raster,drive,courseForm,plan}
})()
