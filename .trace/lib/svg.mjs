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
// Each scene has its own dark surfaces, accent pair and signal period.
const scenes={
 hero:       ['#061925','#0A2635','#54E1E6','#B6ACFF',8],
 route:      ['#10162D','#17203C','#91BFFF','#BDACFF',7.5],
 seat:       ['#08201F','#0C302D','#61ECD0','#99CAFF',4.6],
 jobs:       ['#221A13','#332518','#FFC46B','#93CEFF',5],
 review:     ['#19152D','#281F42','#D0ABFF','#9BCBFF',7],
 forecast:   ['#0B2024','#102E35','#57E5CD','#9DB9FF',5.6],
 graph:      ['#0C1931','#12294A','#7AC5FF','#BBACFF',5.2],
 events:     ['#241621','#351F32','#FEA1B6','#C8B1FF',4.8],
 delivery:   ['#201A2A','#2B2439','#FBC883','#D0B3FF',6.3],
 'pattern-0':['#0B2029','#0E2A35','#5FE6E5','#B5BCFF',5.8],
 'pattern-1':['#211923','#372239','#FFB0A5','#C5B6FF',5],
 chart:      ['#091D28','#102B38','#65D2FF','#B7B9FF',6],
 snake:      ['#0D1B2C','#132942','#74CAFF','#A9B9FF',10.4],
 contact:    ['#07231E','#0B3028','#67E7B8','#9BD4FF',3.6]
}
export function kit(c,dark,still,id){
 const terminal=c.theme==='Terminal',quiet=c.theme==='Quiet Studio'
 const kind=c.cards?.[id]?.[0]||id
 const [base,surface,primary,secondary,period]=Object.hasOwn(scenes,kind)?scenes[kind]:scenes.hero
 const [bg,panel,a,v,ok,gold,fg,mut,line,soft]=dark?
 [base,surface,primary,secondary,'#55E8AC','#FFD077','#F5F9FF','#B3C6D8','#40556B','#1A3043']:
 ['#F6F9FE','#FFFFFF','#006693','#4F46B8','#007151','#8B5100','#101B31','#445773','#BCD0E1','#E5EFFB']
 const pal={bg,panel,a,v,ok,gold,fg,mut,line,soft}
 if(terminal)Object.assign(pal,{bg:dark?'#101916':'#F1FBF6',a:ok,v:ok,gold:ok})
 if(quiet)Object.assign(pal,{v:mut,a:dark?'#A6D6E7':'#31576A'})
 return drawing(pal,!still&&!quiet&&c.motion==='full',c.intensity||'normal',kind,period)
}
function drawing(p,moving,intensity,kind,period){
 const {bg,panel,a,v,ok,gold,fg,mut,line,soft}=p
 const box=(x,y,w,h,fill=panel,r=14,border=line)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${border}"/>`
 const dot=(x,y,r=4,color=a)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
 const path=(d,color=line,width=2)=>`<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
 const t=(x,y,s,z=22,color=fg,max=1000,align='start',weight=600,mono=false)=>{
  const size=Math.min(z,z*max/Math.max(1,measure(s,z,mono))).toFixed(2)
  return `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${align}" font-family="${mono?'Consolas,monospace':'Arial,sans-serif'}">${esc(s)}</text>`
 }
 const label=(x,y,s,color=a,max=490,z=17)=>t(x,y,s,z,color,max,'start',600,true)
 const mid=(x,y,s,z=20,color=fg,max=160)=>t(x,y,s,z,color,max,'middle')
 const speed=intensity==='subtle'?1.4:intensity==='high'?.82:1
 const pulse=(shape,delay=0)=>moving?`<g class="blink" style="animation-delay:${delay*speed}s">${shape}</g>`:shape
 // Hold a packet invisibly between legs. A common period keeps branches synchronized.
 const wire=(d,color=a,delay=0,dur=1.6)=>{
  const rail=path(d,line,3)+path(d,color,1.4)
  if(!moving)return rail
  const cycle=Math.max(period,dur+.2),end=(dur/cycle).toFixed(5)
  const attrs=lag=>`begin="${(delay+lag)*speed}s" dur="${cycle*speed}s" repeatCount="indefinite" calcMode="linear"`
  const ball=(lag,r,opacity)=>`<circle fill="${color}" r="${r}" opacity="0">
   <animateMotion path="${d}" keyPoints="0;1;1" keyTimes="0;${end};1" ${attrs(lag)}/>
   <animate attributeName="opacity" values="0;${opacity};${opacity};0;0" keyTimes="0;${end*.08};${end*.92};${end};1" ${attrs(lag)}/>
  </circle>`
  return rail+'<g class="motion">'+ball(0,intensity==='subtle'?4:6,1)+ball(.08,3.5,.55)+ball(.16,2,.3)+'</g>'
 }
 const trace=(d,col,i)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="1.6" stroke-linecap="round" opacity=".19"/>`+
  (moving?`<path class="motion sweep" d="${d}" fill="none" stroke="${col}" stroke-width="2.4" stroke-linecap="round" pathLength="100" stroke-dasharray="12 88" style="animation-delay:-${i*1.45}s"/>`:'')
 // A second layer sits behind each illustration, away from the copy.
 const texture=(w,h,scene=kind)=>{
  let marks=''
  if(scene==='seat'){
   marks=times(5,i=>trace(`M0 ${12+i*24} Q255 ${155+i*24} 516 ${12+i*24}`,a,i))
  }else if(scene==='jobs'){
   marks=times(6,i=>trace(`M0 ${12+40*i}h102l38 23h210l38 -23h128`,i%2?a:v,i))
  }else if(scene==='review'){
   marks=times(6,i=>trace(`M0 ${60+i*25}C120 ${-65+i*47} 360 ${350-i*48} 516 ${210-i*30}`,i%2?a:v,i))
  }else if(scene==='forecast'){
   marks=times(5,i=>trace(`M0 ${53+i*36}H516`,v,i))+times(10,i=>path(`M${42+i*48} 46v161`,line,1))
  }else if(scene==='graph'){
   marks=times(5,i=>trace(`M${54+102*i} 0l-48 133 48 133 48-133z`,a,i))
  }else if(scene==='events'){
   marks=times(5,i=>trace(`M0 ${41+i*43}H162l56 -39h124l56 39h118`,i%2?a:v,i))
  }else if(scene==='delivery'){
   marks=times(5,i=>trace(`M${w-350+i*58} 0l135 76v128l-135 76 -135 -76V76Z`,i%2?gold:v,i))
  }else if(scene==='chart'||scene==='snake'){
   marks=times(4,i=>trace(`M0 ${h-9-i*4}H${w}`,a,i))
  }else if(scene.startsWith('pattern-')){
   marks=times(Math.floor((h-145)/81),i=>trace(`M0 ${186+i*81}H${w}`,i%2?a:v,i))
  }else if(scene==='contact'){
   marks=times(4,i=>trace(`M${w} ${40+16*i}H${w*.69}l-48 ${-28+i*8}H0`,a,i))
  }else if(scene==='route'){
   marks=times(8,i=>trace(`M${w-330+i*45} -4v20l90 86v${h}`,i%2?a:v,i))
  }else{
   marks=times(8,i=>trace(`M${w*.29+i*31} -4q${w*.32} ${h*.42} ${-w*.06} ${h+15}`,i%2?a:v,i))
  }
  return '<g opacity=".52">'+marks+'</g>'
 }
 const css=moving?`<style>
 @keyframes beat{0%,100%{opacity:1}50%{opacity:.5}}
 @keyframes flow{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
 .blink{animation:beat ${3*speed}s ease-in-out infinite}
 .sweep{opacity:.52;animation:flow ${period*speed*1.5}s linear infinite}
 @media(prefers-reduced-motion:reduce){.motion{display:none}.blink,.sweep{animation:none}}
 </style>`:''
 const svg=(w,h,title,body)=>{
  const project=['seat','jobs','review','forecast','graph','events'].includes(kind)
  const background=project?times(5,i=>trace(`M${365+i*28} -14l118 118v${h}`,a,i)):texture(w,h)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"><title>${esc(title)}</title>${css}${box(1,1,w-2,h-2,bg,22)}<defs><clipPath id="frame"><rect width="${w}" height="${h}" rx="22"/></clipPath></defs><g clip-path="url(#frame)"><g opacity=".74">${background}</g>${body}</g></svg>`
 }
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
 return {...p,texture,svg,box,dot,path,t,label,mid,pulse,wire,icon,node,heading,moving}
}