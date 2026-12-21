// Eigene Vektorgrafik in einem 480 × 270 großen Pixelraster.
export function sea() {
 let seed=217
 const rand=n=>((seed=seed*16807%2147483647)%n)
 const many=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
 const group=(x,y,k,shape)=>`<g transform="translate(${x} ${y}) scale(${k})">${shape}</g>`
 const path=(color,d)=>`<path fill="${color}" d="${d}"/>`
 const rock=(y,color,slope)=> {
   let h=0
   return path(color,'M0 270'+many(92,i=>{
     h=Math.max(-13,Math.min(14,h+rand(11)-5))
     return 'V'+Math.round(y+h+9*Math.sin(i/4)-Math.max(0,i-73)*slope)+'H'+(i+1)*6
   })+'V270Z')
 }
 const weed=(x,y,c,k)=>group(x,y,k,many(5,i=>{
   const ht=4+rand(10)
   return path(c,`M${i*3} 0v-3`+many(ht,j=>`h${j%4<2?1:-1}v-2`)+
    'h2'+many(ht,j=>`v2h${(ht-1-j)%4<2?-1:1}`)+'v3Z')
 }))
 const coral='M0 0v-12h-5v-2h-4v-9h2v5h3v-10h3v12h3v-17h3v9h4v-6h2v8h-2v2h-4v11h5v-5h3v-5h3v9h-3v4h-7v6Z'
 const fish='M0 0h3v-1h5v1h2v1h2v1h-2v1H8v1H3V3H0V2h-2v2h-2v-6h2v2Z'
 const star='M0 0h1v2h2v1H1v2H0V3h-2V2h2Z'
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" shape-rendering="crispEdges">
 <defs>
 <radialGradient id="o" cx="73%" cy="0%" r="80%"><stop stop-color="#128c9c"/><stop offset=".45" stop-color="#07536d"/><stop offset=".84" stop-color="#062439"/><stop offset="1" stop-color="#041625"/></radialGradient>
 <linearGradient id="beam"><stop stop-color="#f9ffa8" stop-opacity=".68"/><stop offset="1" stop-color="#70ffd1" stop-opacity="0"/></linearGradient>
 <linearGradient id="ray" x2="0" y2="1"><stop stop-color="#59ffe9" stop-opacity=".16"/><stop offset="1" stop-color="#31fff0" stop-opacity="0"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#82fff1" stop-opacity=".5"/><stop offset="1" stop-color="#41fae2" stop-opacity="0"/></radialGradient>
 </defs>
 <path fill="url(#o)" d="M0 0H480V270H0Z"/>
 ${many(10,i=>path('url(#ray)',`M${221+rand(240)} 0h${rand(35)+2}l-140 204h-${rand(60)+15}Z`))}
 <g opacity=".13">${many(90,()=>path('#90fff8',`M${rand(480)} ${rand(25)}h${rand(32)+3}v${1+rand(2)}h-35Z`))}</g>
 ${rock(183,'#084058',4)}
 ${many(12,()=>weed(rand(480),209,'#07344c',1+rand(2)))}
 ${rock(199,'#07344c',5)}
 ${many(195,()=>path(['#136087','#34abae','#24818a','#4fa8b7'][rand(4)],`M${rand(480)} ${rand(235)}h1v1h-1Z`))}
 ${many(15,()=>group(202+rand(93),40+rand(41),0.3+rand(7)*.09,path('#054056',fish)))}
 ${many(7,()=>group(325+rand(96),185+rand(28),.3+rand(7)*.1,path('#09617a',fish)))}
 ${many(13,()=>group(209+rand(251),35+rand(180),.6+rand(3)*.2,path('#62efdb',star)))}
 <g fill="none" stroke="#52d8d1" stroke-width=".75" opacity=".8">
 ${many(13,i=>`<circle cx="${255+rand(35)-i*2}" cy="${126-i*4+rand(9)}" r="${1+rand(3)}"/>`)}</g>
 <g transform="translate(280 91)">
 <path fill="url(#beam)" d="M99 48L200 18V96L99 53Z"/>
 <ellipse fill="url(#glow)" cx="105" cy="50" rx="26" ry="25"/>
 <!-- Kufen und Schnorchel -->
 <path fill="#031a2d" d="M29 56h9v12h29V56h8v12h9v5H20v-5h9ZM46 19V2h4v-4h13v12h-8v10Z"/>
 <path fill="#91ded0" d="M49 15V4h3V2h7v4h-7v9Zm12-15h2v7h-2ZM23 68h58v2H23Z"/>
 <path fill="#0b2233" d="M30 28V12h4V9h10v5h12v-3h10v3h5v12Z"/>
 <path fill="#f2a334" d="M33 25V15h33v9Z"/><path fill="#fff3a2" d="M34 15h31v3H34Z"/>
 <path fill="#ff6245" d="M36 9V5h6v4Z"/>
 <!-- Antrieb -->
 <path fill="#02172a" d="M-5 36v-9H5v9h4v-7h14v22H9v-6H5v10H-5V44h-3v-8Z"/>
 <path fill="#659ead" d="M-3 29h5v9h-5Zm0 14h5v9h-5ZM7 38h9v4H7Z"/>
 <path fill="#ffc440" d="M11 30h5v19h-5Z"/>
 <!-- Druckkörper -->
 <path fill="#031827" d="M14 30h5v-5h7v-4h53v3h7v4h6v5h5v8h4v16h-9v4h-8v4H27v-4h-7v-6h-5Z"/>
 <path fill="#ca5a1d" d="M18 32h5v-5h7v-3h47v3h7v4h6v5h4v18h-6v4h-7v4H30v-4h-6v-5h-6Z"/>
 <path fill="#ffaf27" d="M18 32h5v-5h7v-3h45v4h8v4h5v21h-9v3H28v-4h-7v-5h-3Z"/>
 <path fill="#ffda54" d="M20 33h5v-5h7v-3h39v6H28v4h-8Z"/>
 <path fill="#fff6ae" d="M31 25h34v2H31ZM24 29h10v2H24Z"/>
 <path fill="#ed7225" d="M27 52h34v2H27Zm-3-17h3v12h-3Zm5 0h3v12h-3Z"/>
 <path fill="#0a2939" d="M35 36h3v-3h12v3h3v12h-3v3H38v-3h-3Z"/>
 <path fill="#0c8199" d="M38 38h2v-2h8v2h2v8h-2v2h-8v-2h-2Z"/>
 <path fill="#a5fff0" d="M39 39h2v-2h6v2h-4v2h-4Z"/>
 <path fill="#082338" d="M61 33h4v-5h6v-3h10v3h6v3h5v5h4v13h-4v6h-6v4H68v-3h-4v-4h-4Z"/>
 <path fill="#80c5c6" d="M64 35h4v-5h16v3h6v5h2v11h-4v4h-5v3H70v-3h-4v-5h-2Z"/>
 <path fill="#086681" d="M67 36h4v-4h11v3h5v4h3v9h-4v3h-5v2H71v-3h-3Z"/>
 <path fill="#13b8be" d="M68 36h4v-3h10v3h4v3h2v4h-6v3h-6v3h-8Z"/>
 <path fill="#c6fff0" d="M70 37h3v-3h8v3h-5v3h-3v4h-3Zm14 2h2v3h-2Z"/>
 <path fill="#051c2e" d="M92 44h11v13H92Z"/><path fill="#ffda54" d="M94 46h6v9h-6Z"/>
 <path fill="#ffffcd" d="M99 46h4v9h-4Z"/>
 </g>
 ${many(9,()=>weed(184+rand(320),250,'#05273b',1.8))}
 ${rock(229,'#052237',6)}
 ${many(13,()=>weed(rand(480),273,'#031728',1.6))}
 ${many(7,i=>group([260,391,415,439,460,216,70][i],[259,251,240,223,236,266,267][i],.6+rand(6)*.12,path(i%2?'#ee714d':'#139b98',coral)))}
 ${rock(254,'#031321',3.3)}
 ${many(19,()=>group(233+rand(240),219+rand(39),.8,path('#5ffcd8',star)))}
 </svg>`
}

// Am Ende liegt der Druckkörper halb über der Wasserlinie.
export function surface() {
 const original=sea()
 const boat=original.slice(original.indexOf('<!-- Kufen'),original.indexOf('</g>',original.indexOf('<!-- Kufen')))
 const ripple=Array.from({length:134},(_,n)=>{
   const x=(n*317)%476, y=152+((n*n*11+23*n)%117)
   return `<path fill="${n%3?'#7ce5d2':'#ffdf93'}" opacity=".${2+n%6}" d="M${x} ${y}h${3+n%14}v1H${x}Z"/>`
 }).join('')
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 270" shape-rendering="crispEdges">
 <defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#155581"/><stop offset=".31" stop-color="#40b7bf"/><stop offset=".55" stop-color="#ffc579"/><stop offset=".56" stop-color="#197f97"/><stop offset="1" stop-color="#04253b"/></linearGradient>
 <radialGradient id="sun"><stop stop-color="#fff5a6"/><stop offset="1" stop-color="#ffeb97" stop-opacity="0"/></radialGradient>
 </defs>
 <path fill="url(#sky)" d="M0 0H480V270H0Z"/>
 <circle cx="386" cy="96" r="80" fill="url(#sun)"/>
 <circle cx="386" cy="96" r="29" fill="#fff5b4"/>
 <path fill="#fff9cd" opacity=".8" d="M191 80h24v-4h13v-4h23v5h15v3h15v3h-90ZM390 80h33v-5h10v-4h22v4h15v4h10v4h-90ZM289 58h13v-3h17v4h14v2h-44Z"/>
 <path fill="#155574" d="M251 101h5v2h4v3h3v-3h5v-2h6v2h-5v2h-4v3h-6v-3h-4v-2h-4Zm80-27h6v2h4v-2h5v2h-4v2h-6v-2h-5Zm87 24h6v2h5v-2h5v2h-4v2h-7v-2h-5Z"/>
 <path fill="#246378" d="M0 151v-20h192v-9h16v6h12v-5h15v8h14v5h19v7h16v8ZM400 151v-8h8v-6h15v-7h10v-6h6v-8h16v4h12v6h13v25Z"/>
 <path fill="#ffefae" d="M306 151h104v2H306Z"/>
 <g transform="translate(280 94)">${boat}</g>
 <path fill="#1b8195" d="M259 147h20v3h19v-3h24v3h17v-2h15v-3h18v5h22v6H259Z"/>
 <path fill="#dbfff2" d="M263 146h16v2h-16Zm15 3h19v2h-19Zm20-3h24v2h-24Zm24 3h17v2h-17Zm32-5h18v2h-18Zm18 5h20v2h-20Z"/>
 ${ripple}</svg>`
}

// Dieselben Motive stehen im Pult und in der Papierreserve.
const many=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const path=(fill,d)=>`<path fill="${fill}" d="${d}"/>`
const text=(x,y,label,size=13)=>`<text x="${x}" y="${y}" fill="#efffff" font-family="monospace" font-size="${size}" font-weight="bold" text-anchor="middle">${label}</text>`
const svg=(body,h=144)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ${h}" shape-rendering="crispEdges">
<defs><linearGradient id="depth" x2="0" y2="1"><stop stop-color="#10617a"/><stop offset="1" stop-color="#031423"/></linearGradient>
<radialGradient id="light"><stop stop-color="#b9ffff"/><stop offset=".25" stop-color="#24b8ff" stop-opacity=".85"/><stop offset="1" stop-color="#1869e7" stop-opacity="0"/></radialGradient></defs>
<rect width="360" height="100%" fill="url(#depth)"/>${body}</svg>`
const rock=(y,tone,seed)=>path(tone,'M0 160'+many(60,i=>'V'+Math.floor(y+9*Math.sin(i/4+seed)+8*Math.cos(i/6)+(i*seed)%6)+'h6')+'V160Z')
const specks=many(85,i=>path(i%2?'#4a90a4':'#437989','M'+(i*137%360)+' '+((i*97)%139)+'h1v1h-1Z'))
// Die fest montierte Deckkamera bleibt zwischen beiden Aufnahmen am selben Ort.
function deckLamp(lit){
  const rail='#081c31',steel='#274861',rim=lit?'#ffd36a':'#5f8295'
  const sky=many(25,i=>path('#8fbbd1',`M${(41*i+27)%360} ${(67*i+12)%46}h1v1h-1Z`))
  const water=many(80,i=>path(i%3?'#285777':'#438295',
    `M${(i*137)%360} ${82+(i*29%30)}h${3+(i*3%13)}v1h-9Z`))
  const flash=lit?`<circle cx="180" cy="61" r="85" fill="url(#glow)"/>
    ${path('#fff0a1','M122 59h18v4h-18Z M220 59h18v4h-18Z M178 6h4v11h-4Z')}
    ${[0,1].map(n=>`<g transform="translate(${360*n} 0) scale(${n?-1:1} 1)">
      ${path('#ffe880','M131 22h6v4h5v4h5v5h-6v-4h-5v-4h-5Z M132 95h5v-4h5v-4h5v5h-5v4h-5v4h-5Z')}
    </g>`).join('')}`:''
  return svg(`<defs>
    <linearGradient id="twilight" x2="0" y2="1">
      <stop stop-color="#08152f"/><stop offset=".65" stop-color="#165078"/><stop offset="1" stop-color="#99809b"/>
    </linearGradient>
    <radialGradient id="glow"><stop stop-color="#ffeb73"/><stop offset=".33" stop-color="#ffaf24" stop-opacity=".85"/><stop offset="1" stop-color="#ff6c17" stop-opacity="0"/></radialGradient>
    </defs>
    ${path('url(#twilight)','M0 0H360V81H0Z')}${sky}
    ${path('#486588','M20 46h14v-4h18v4h16v3H20Z M256 51h14v-3h26v-4h21v5h19v4h-80Z')}
    ${path('#233b59','M0 58h31v5h12v-5h12v-5h19v6h12v5h10v4h15v6h12v9H0Z M360 55h-34v5h-12v9h-22v-4h-18v6h-15v5h-20v6h121Z')}
    ${path('#154264','M0 81H360V117H0Z')}${water}
    <g stroke="${rail}" fill="none">
      <path d="M-25 87L100 0H67L0 47 M3 75L9 42L30 55L33 24L57 37L60 6L83 16" stroke-width="5"/>
      <path d="M83 11V54M90 6V54 M274 0L337 89 M302 0L360 77" stroke-width="2"/>
    </g>
    ${path(rail,'M78 52h17v9h-5v5h-2v5h-8v-6h3v3h2v-7h-7Z M0 91h360v5H0Z M0 105h360v3H0Z M0 115h360v29H0Z'+many(6,i=>`M${13+i*65} 90h6v27h-6Z`))}
    ${path(steel,'M0 90h360v2H0Z M0 114h360v3H0Z M12 127h97v2H12Z M246 127h102v2H246Z')}
    ${flash}
    ${path('#051426','M146 32h6v-6h13v-5h30v5h13v6h6v10h-5v47h7v10h-5v9h10v11h11v25H128v-25h11v-11h10v-9h-5V89h7V42h-5Z')}
    ${path(steel,'M152 32h56v6h-56Z M160 28h40v4h-40Z M150 92h60v4h-60Z M156 100h48v9h-48Z M144 111h72v7h-72Z M133 122h94v20h-94Z')}
    ${path(rim,'M156 42h48v46h-48Z M145 111h70v2h-70Z M132 122h96v2h-96Z')}
    ${path(lit?'#fffbd3':'#18394e','M161 44h38v42h-38Z')}
    ${path(lit?'#fff':'#3e6578','M164 46h4v35h-4Z M171 46h3v11h-3Z')}
    ${path(lit?'#bd6f18':'#081e2f','M155 51h50v4h-50Z M155 74h50v4h-50Z M159 40h3v49h-3Z M198 40h3v49h-3Z')}
    ${path('#101c29','M139 127h82v12h-82Z')}
    ${many(5,i=>path(lit?'#ffbf39':'#947945',`M${140+i*16} 138l6-10h8l-6 10Z`))}`)
}


function reef(n){
  const lights=[[154,77],[164,72],[181,55],[198,52],[229,31],[237,75],[283,58],[112,61],[89,97],[59,77],[22,104],[318,97],[118,107],[271,111]]
  const lines='M0 105H22V104H36V98H55V94H71V97H89V89H102V82H129V77H154V72H164V66H177V55H181V52H207V44H217V31H229V27H245 M129 82V92H118V112H98V125H83 M177 66H214V75H237V86H251V99H271V111H301V117H360 M237 75H261V66H271V58H298V65H315V75H332V88H318V97H306 M129 77V61H112V53H91V47H82 M71 97V77H59V69H52'
  return svg(`${specks}${rock(47,'#0a3b54',4)}${rock(61,'#082b42',3)}${rock(88,'#031526',2)}
    ${n===3?`<path d="${lines}" stroke="#047fff" fill="none" stroke-width="5" opacity=".6"/><path d="${lines}" stroke="#86faff" fill="none" stroke-width="1.8"/>`:''}
    ${lights.slice(0,[0,1,2,lights.length][n]).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="12" fill="url(#light)"/><rect x="${x-1}" y="${y-1}" width="3" height="3" fill="white"/>`).join('')}
    <path d="M170 68Q158 56 143 64Q130 74 141 88Q154 99 168 86Q176 77 165 65" fill="none" stroke="#3595ff" stroke-width="3" shape-rendering="geometricPrecision"/>
    ${path('#fff','M332 14h2v2h-2Z')}<rect x="2" y="2" width="356" height="140" stroke="#041320" stroke-width="5" fill="none"/>`)
}
function posts(kind){
  const film=kind==='film'||kind==='stand', open=kind==='tang'
  if(kind==='archiv')return svg(`${path('#528297','M0 0H360V144H0Z')}${specks}
    <g transform="translate(144 0) skewX(-11)">${path('#142e37','M28 0h46v144H28Z M13 38h76v14H13Z M14 101h76v13H14Z')}
      ${path('#a5b7ba','M36 0h9v144h-9Z M15 40h69v5H15Z M16 103h69v5H16Z')}</g>
    ${text(83,26,'14. AUG · VORJAHR')}`)
  const gate=x=>path('#162735',`M${x} 23h140v7h-140Z M${x} 110h140v6h-140Z`+many(11,i=>`M${x+5+12*i} 30h5v80h-5Z`))
  return svg(`${path('#7499a4','M0 17H360V122H0Z')}${rock(90,'#3f6b78',2)}
    ${film||open?gate(film?40:180):''}
    ${open?path('#2b543c','M90 24v23h-4V31h-5v28h7v10h6V40h6V25Z'):''}
    ${!film&&!open?path('#638394','M0 18H360V119H0Z'):''}
    <g opacity=".76">${many(28,i=>path(i%2?'#7398a5':'#88a4aa',`M${(i*47)%360} ${(91*i)%95+19}h${20+i%7*4}v${3+i%11}h-48Z`))}</g>
    ${rock(118,'#224358',4)}${rock(132,'#0b2232',3)}
    ${[20,171,325].map((x,i)=>`<g transform="translate(${x} 0) skewX(${i===1?-11:i===0?4:-4})">${path('#132836','M0 8h14v124H0Z M-3 15h20v7H-3Z M-4 108h22v6H-4Z')}${path('#a5b7ba','M3 9h3v96H3Z M0 17h15v2H0Z M2 112h14v2H2Z')}</g>`).join('')}
${open?path('#101c2c','M179 117V87L208 72V53L251 37L291 53V74L311 91V119Z')+path('#486379','M179 87L208 72V53L251 37L291 53L239 61L221 95Z')+path('#28394e','M239 61L291 53V74L311 91L270 86L221 95Z')+path('#132836','M35 21H168V27H35Z'):''}
    ${specks}
    <g class="cloud">${film?path('#c4d6d4','M242 46h13v-5h19v-5h27v6h25v8h14v5h-35v4h-43v-5h-20Z'):''}</g>
    ${kind==='tafel'?`<rect fill="#061827" x="195" y="53" width="64" height="45"/>${many(40,i=>{
          const bit='000110000?10??0111111111?0??11??00011000'[i]
          const at='M'+(200+7*(i%8))+' '+(58+7*Math.floor(i/8))
          if(bit==='?')return path('#ffca58',at+'h4v2h-2v1h-1v-2h2v-0.2h-3Z m1 4h1v1h-1Z')
          return path(bit==='1'?'#c4fff3':'#324858',at+'h4v4h-4Z')
        })}`:''}`)
}
function section(kind){
  const source=sea()
  const boat=source.slice(source.indexOf('<!-- Kufen'),source.indexOf('</g>',source.indexOf('<!-- Kufen')))
  return svg(`${specks}${rock(122,'#062435',3)}${rock(136,'#031726',5)}
    ${path('#062537','M0 0h360v144h-47v-17h-18V98h12V86h-21V53h15V29h-58v-7h-63v-5h-70v12H0Z')}
    ${path('#124257','M287 48h23V34h22v28h-28V80h-17Z M293 104h33v25h-33Z')}
    ${path('#458798','M45 32h6v90h-6Z M79 29h6v88h-6Z M43 32h44v5H43Z M43 110h44v5H43Z'+many(4,i=>`M${53+i*7} 36h3v74h-3Z`))}
    <path d="M0 77H302" stroke="#a4fff7" stroke-dasharray="5 6" opacity=".6"/>
    ${kind==='blick'?path('#459a9e','M164 77L85 44v64Z'):''}
    ${kind==='karte'?`<path d="M149 77H9" stroke="#fff" stroke-dasharray="5 3" stroke-width="2"/>${text(126,45,'Vorjahr',11)}`:''}
    <g transform="translate(159 42) scale(.86)">${boat}</g>
    ${text(61,20,'Gitter')}${text(306,20,'Fels')}${text(208,136,'SOMA · Bug →')}`)
}
function tor(cone){
  return svg(`${path('#092839','M0 100H360V251H0Z')}
    ${path('#23677a','M35 54h290v15H35Z M35 54h7v45h-7Z M318 54h7v45h-7Z M176 54h8v45h-8Z')}
    ${text(180,18,'MEER · Empfänger außen')}${many(8,i=>text(53+36*i,43,8-i)+(i?text(35+36*i,43,'←'):''))}
    ${many(8,i=>path('#d8fffb',`M${49+i*36} 57h9v9h-9Z`))}
    ${many(8,i=>text(53+36*i,89,i+1)+(i?text(35+36*i,89,'→'):''))}
    ${cone?path('#216573','M180 144L91 100H269Z'):''}
    ${path('#52efda','M57 179v-53h-8l11-18 11 18h-8v53Z')}
    ${text(60,200,'Lotse')}${text(180,122,'Heck')}
    ${path('#ffca58','M165 144h30v10h6v36h-7v9h-28v-9h-7v-36h6Z M162 130h36v6h-36Z M177 136h6v8h-6Z')}
    ${path('#095677','M168 171h24v13h-24Z')}${text(180,219,'Bug ↓')}${text(180,242,'INNENBECKEN')}`,250)
}
export function illustrations(){
  return {
    ...Object.fromEntries(['archiv','sand','film','stand','tafel','tang'].map(key=>[key,posts(key)])),
    ...Object.fromEntries(['plan','blick','karte'].map(key=>[key,section(key)])),
    decklicht:deckLamp(true),deckdunkel:deckLamp(false),
    riff1:reef(1),riff2:reef(2),riff3:reef(3),tor:tor(false),kegel:tor(true),
    fels:svg(`${specks}${rock(23,'#124152',4)}${rock(55,'#082a40',2)}${rock(81,'#031a2d',3)}
      ${path('#ffcd56','M0 113h168v15H0Z M21 128h21v16H21Z')}
      ${path('#6a8a91','M101 113v-10h6v-8h14v9h6v9Z M70 69h6v6h-6Z M165 60h8v8h-8Z')}`),
    bojen:svg(`${text(136,23,'Messstation')}${text(276,23,'Nachbarhöhle')}
      ${[72,76].map((d,i)=>`<g transform="translate(0 ${i*49})">${text(38,63,d+' m')}
        <path d="M74 58H350" stroke="#79cfc5" stroke-dasharray="5 5"/>
        ${['2D','53'].map((v,j)=>`<rect x="${111+j*140}" y="39" width="50" height="36" rx="8" fill="#083043" stroke="#6bede1"/>${text(136+j*140,63,v,17)}`).join('')}</g>`).join('')}`)
  }
}
