// Kleine wiederkehrende Details der Zeichnung. Die feste Folge hält den Blick
// aus der Leitstelle auch über Szenenwechsel und neue Builds hinweg identisch.
export function panorama(svg) {
  let seed = 12112026
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const int = n => Math.floor(rand() * n)
  const repeat = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join('')
  const line = (x,y,w,h=0) => 'M'+x+' '+y+'l'+w+' '+h
  const path = (d, attrs='') => '<path d="'+d+'" '+attrs+'/>'
  const window = (x,y,w,h) => 'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z'

  function town(y, size) {
    let houses = '', shade = '', dark = '', light = ''
    for (let x = -10; x < 1660;) {
      const width = 16 + int(size), height = 15 + int(size), top = y - height
      const roof = 5 + int(13)
      houses += window(x,top,width,height+6)
      const gable = rand() > .36
      houses += gable ? 'M'+x+' '+top+'l'+(width/2)+' -'+roof+' '+(width/2)+' '+roof+'Z'
        : 'M'+x+' '+top+'l7 -'+roof+'h'+(width-14)+'l7 '+roof+'Z'
      if (rand() > .45) houses += window(x+width-9,top-roof-5,4,roof+6)
      if (gable) shade += window(x+width-7,top,7,height)
      for (let i=x+5; i<x+width-4; i+=9) {
        for (let j=top+5; j<y-8; j+=12) {
          if (rand()>.92) light += window(i,j,3,5)
          else if (rand()>.45) dark += window(i,j,3,5)
        }
      }
      x += width-1
    }
    return path(houses)+path(shade+dark,'fill="#243947" opacity=".48"')+path(light,'fill="#ffdfaa"')
  }

  function tree(x,y,height,angle,weight) {
    const paths = Array.from({length:6}, () => '')
    function grow(x,y,len,a,depth) {
      const xx = Math.round(x+Math.sin(a)*len), yy = Math.round(y-Math.cos(a)*len)
      paths[depth] += line(x,y,xx-x,yy-y)
      if (!depth) return
      const direction = rand() > .5 ? 1 : -1
      grow(xx,yy,len*(.68+rand()*.21),a+(rand()-.5)*.54,depth-1)
      grow(xx,yy,len*(.53+rand()*.4),a+direction*(.22+rand()*.68),depth-1)
      if (rand() > .35) grow(xx,yy,len*(.52+rand()*.29),a-direction*(.24+rand()*.75),depth-1)
    }
    grow(x,y,height*.27,angle,5)
    return paths.map((d,i)=>path(d,'stroke-width="'+(weight*[.005,.008,.013,.022,.038,.06][i]*100).toFixed(2)+'"')).join('')
  }

  const railing = repeat(102,i=>{
    const t = i/101
    const x = Math.round(1320*(1-(1-t)**1.85))
    const y = Math.round(191 + 111*((x-890)/890)**2)
    const h = Math.round(8+29*(1-t)**2)
    return line(x,y,0,-h)
  })
  const reflections = repeat(17, i=>{
    const x=[1060,1085,1190,1230,1312,1320,1456,948,720,832,1510,990,1390,1331,1209,1121,1464][i]
    return path(repeat(24,j => line(x+int(10)-5-j/3|0,234+int(4)+j*3,int(6+j*.4)+2)), 'opacity="'+(.18+rand()*.54).toFixed(2)+'"')
  })
  const bank = repeat(17, i=>tree(791+52*i,230,60+int(60),rand()*.5-.25,.56))
  const near = tree(1578,343,320,-.21,3.8)+tree(1521,342,216,-.35,1.8)+tree(1645,278,400,-.46,3)
  const details = {
    distant:town(176,42), houses:town(217,52), bank, near, railing:path(railing), reflections,
    water:repeat(4, i=>path(repeat(210,()=>line(30+int(1550),231+int(130),3+int(52))), 'opacity=".32" stroke="'+['#d7e5df','#253e4a','#62818b','#bacfd0'][i]+'"')),
    rain: path(repeat(260,()=>line(int(470),261+int(99),int(18)))),
    weeds: path(repeat(245,()=>line(1300+int(320),359-int(38),int(31)-23,-int(46)))),
    birds: repeat(9, i=>'<use href="#gull" transform="translate('+(690+i*24+int(14))+' '+(45+int(35)+Math.abs(4-i)*4)+') scale('+(rand()*.48+.48).toFixed(2)+') rotate('+(int(42)-21)+')"/>')
  }
  return svg.replace(/<!-- (\w+) -->/g, (match,name) => details[name] ?? match)
}
