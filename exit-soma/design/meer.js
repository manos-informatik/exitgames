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
