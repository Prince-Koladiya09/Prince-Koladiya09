export const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
export const group=(x,y,v)=>`<g transform="translate(${x} ${y})">${v}</g>`
export function measure(s,z,mono=false){
 return [...String(s)].reduce((w,l)=>w+z*(mono?.63:/[lijI| .,:!]/.test(l)?.32:/[MW@%]/.test(l)?.99:/[A-Z]/.test(l)?.76:/[^\x00-\x7f]/.test(l)?1:.6),0)
}
export function wrap(s,z,w){
 let lines=['']
 for(const word of s.split(/\s+/)){
  const candidate=(lines.at(-1)+' '+word).trim()
  if(lines.at(-1)&&measure(candidate,z)>w)lines.push(word)
  else lines[lines.length-1]=candidate
 }
 return lines
}
export function kit(c,dark,still){
 const terminal=c.theme==='Terminal',quiet=c.theme==='Quiet Studio'
 const [bg,panel,a,v,ok,gold,fg,mut,line,soft]=dark?
 ['#090F1C','#101827','#38BDF8','#818CF8','#34D399','#FBBF24','#F1F5F9','#94A3B8','#2B405A','#17263B']:
 ['#F6F9FE','#FFFFFF','#006693','#4F46B8','#007151','#8B5100','#101B31','#445773','#BCD0E1','#E5EFFB']
 const pal={bg,panel,a,v,ok,gold,fg,mut,line,soft}
 if(terminal)Object.assign(pal,{bg:dark?'#101916':'#F1FBF6',a:ok,v:ok,gold:ok})
 if(quiet)Object.assign(pal,{v:mut,a:dark?'#A6D6E7':'#31576A'})
 return drawing(pal,!still&&!quiet&&c.motion==='full',c.intensity||'normal')
}
function drawing(p,moving,intensity){
 const {bg,panel,a,v,ok,gold,fg,mut,line,soft}=p
 const box=(x,y,w,h,fill=panel,r=14,border=line)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${border}"/>`
 const dot=(x,y,r=4,color=a)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
 const path=(d,color=line,width=2)=>`<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
 const t=(x,y,s,z=22,color=fg,max=1000,align='start',weight=600,mono=false)=>{
  const size=Math.min(z,z*max/Math.max(1,measure(s,z,mono))).toFixed(2)
  return `<text x="${x}" y="${y}" fill="${color===v&&bg==='#090F1C'?'#A6AEFF':color}" font-size="${size}" font-weight="${weight}" text-anchor="${align}" font-family="${mono?'Consolas,monospace':'Arial,sans-serif'}">${esc(s)}</text>`
 }
 const label=(x,y,s,color=a,max=490,z=17)=>t(x,y,s,z,color,max,'start',600,true)
 const mid=(x,y,s,z=20,color=fg,max=160)=>t(x,y,s,z,color,max,'middle')
 const pulse=(shape,delay=0)=>moving?`<g class="blink" style="animation-delay:${delay}s">${shape}</g>`:shape
 const wire=(d,color=a,delay=0,dur=1.6)=>path(d,line,3)+path(d,color,1)+(moving?`<g class="motion"><path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-dasharray="10 90" pathLength="100" style="animation:travel ${dur}s linear ${delay}s both"/><circle fill="${color}" r="${intensity==='subtle'?4:intensity==='high'?8:6}" visibility="hidden"><set attributeName="visibility" to="visible" begin="${delay}s" dur="${dur}s"/><animateMotion path="${d}" begin="${delay}s" dur="${dur}s"/></circle></g>`:'')
 const svg=(w,h,title,body)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"><title>${esc(title)}</title>${moving?'<style>@keyframes travel{0%{stroke-dashoffset:10;opacity:0}15%,85%{opacity:1}100%{stroke-dashoffset:-90;opacity:0}}@keyframes beat{0%,100%{opacity:1}50%{opacity:.32}}.blink{animation:beat 1.45s ease-in-out '+(intensity==='subtle'?1:intensity==='high'?5:3)+'}@media(prefers-reduced-motion:reduce){.motion{display:none}.blink{animation:none}}</style>':''}${box(1,1,w-2,h-2,bg,22)}<defs><clipPath id="frame"><rect width="${w}" height="${h}" rx="22"/></clipPath></defs><g clip-path="url(#frame)">${body}</g></svg>`
 const icons={
 client:'M-16-12H16V9H-16Z M-8 15H8 M0 9V15 M-16-6H16',
 api:'M-6-11L-17 0-6 11 M6-11L17 0 6 11 M3-15L-3 15',
 service:'M0-17L16-8V9L0 17-16 9V-8Z M-16-8L0 1 16-8 M0 1V17',
 db:'M-15-10C-15-19 15-19 15-10S-15-1-15-10V10C-15 19 15 19 15 10V-10 M-15 0C-15 9 15 9 15 0',
 queue:'M-16-10H-10V10H-16Z M-3-10H3V10H-3Z M10-10H16V10H10Z',
 worker:'M-17-9L-6 0-17 9 M-2 10H16',
 tick:'M-15 0L-5 10 15-11',
 search:'M7 7L17 17 M9-3A12 12 0 1 1-15-3A12 12 0 1 1 9-3',
 doc:'M-12-16H5L13-8V16H-12Z M-5-3H6 M-5 4H6 M-5 11H2',
 lock:'M-13-2H13V15H-13Z M-9-2V-8A9 9 0 0 1 9-8V-2 M0 5V9',
 spark:'M0-18Q2-2 16 0Q2 2 0 18Q-2 2-16 0Q-2-2 0-18Z',
 graph:'M-13 12V-3H13V12 M0-3V-14 M-17 12H-9 M9 12H17 M-4-14H4'
 }
 const icon=(x,y,name,col=a)=>group(x,y,path(icons[name]||icons.service,col,2.6))
 const node=(x,y,name,caption,col=a,delay=0,w=118)=>box(x-29,y-29,58,58,soft,15,col)+icon(x,y,name,col)+pulse(dot(x+26,y-24,5,col),delay)+mid(x,y+57,caption,20,fg,w)
 const heading=(num,s)=>dot(34,34,5,a)+label(51,40,num+'  /  '+s)
 return {...p,svg,box,dot,path,t,label,mid,pulse,wire,icon,node,heading,moving}
}