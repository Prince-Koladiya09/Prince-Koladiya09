import {group,times,wrap} from './svg.mjs'
export function hero(c,k,m){
 const {svg,box,wire,node,heading,t,label,a,v,fg,mut,ok,gold,panel,line,soft,path,dot,pulse}=k
 const W=m?550:1160,H=m?742:438
 let body=heading('01','REQUEST TRACE   /   2.0')
 body+=t(30,126,c.name,66,fg,491,'start',700)+t(33,174,c.role,33,a,486)
 body+=t(33,218,c.mobileFocus||c.focus||'',23,mut,482)
 const lines=wrap(c.intro||c.promise,23,477)
 body+=lines.slice(0,3).map((l,i)=>t(33,277+i*31,l,23,fg,482,'start',400)).join('')
 if(!m)body+=label(34,395,'CLIENT',mut)+path('M115 389H457',line)+times(4,i=>pulse(dot(149+91*i,389,5,[a,v,gold,ok][i]),i*.6))+label(476,395,'ACK',ok)
 let scene=box(0,0,526,382,panel,20)+label(22,34,'ARCHITECTURE   /   EXAMPLE',mut)
 scene+=times(11,i=>times(8,j=>dot(27+i*47,62+j*41,1.4,line)))
 scene+=wire('M62 117H203',a,0,1)+wire('M203 117H346',v,1,1)+wire('M346 117H466',ok,2,1)
 scene+=wire('M376 117H406V210H330V248',gold,2,1.5)+wire('M330 248H466',gold,3.5,1)
 scene+=wire('M466 87V61H62V87',ok,3,2.3)+wire('M330 248H19V117H32',v,4.6,2.4)
 scene+=node(62,117,'client','Client',a)+node(203,117,'api','API gateway',a,1,133)+node(346,117,'service','Service',v,2)+node(466,117,'db','Database',ok,3,109)
 scene+=node(330,248,'queue','Queue',gold,3)+node(466,248,'worker','Worker',gold,4)
 scene+=label(91,235,'Job status',v,170,19)+pulse(dot(26,350,6,ok),3)+label(43,356,'Response',ok)+dot(249,350,6,gold)+label(266,356,'Background work',gold)
 return svg(W,H,c.name+' · '+c.role,body+group(m?12:606,m?345:28,scene))
}
export function universe(c,k,m){
 const {svg,box,wire,heading,label,t,a,v,ok,mut,gold,icon,fg,soft,pulse,dot}=k
 const rows=Object.entries(c.groups),W=m?550:1100,H=86+Math.ceil(rows.length/(m?1:2))*148
 let body=heading('02','TECHNOLOGY MAP')
 const order=rows
 const xs=m?[70]:[77,623]
 for(let i=0;i<order.length;i++){
  const ix=!m&&rows.length===6?[0,3,1,4,2,5][i]:i
  const [name,stack]=rows[ix],x=xs[m?0:i%2],y=131+Math.floor(i/(m?1:2))*148
  const col=[a,v,ok,gold,a,v][ix%6]
  if(i>=(m?1:2))body+=wire(`M${x} ${y-110}v88`,col,ix)
  if(!m&&i%2===1)body+=wire(`M520 ${y}H587`,col,i*.8)
  body+=box(x-48,y-62,492,125,k.panel,18)+box(x-27,y-28,54,56,soft,15)+icon(x,y,['client','api','db','queue','service','spark'][ix%6],col)
  body+=pulse(dot(x+24,y-24,5,col),ix)+label(x+49,y-25,name.toUpperCase(),col,375,19)
  const items=stack.split(' · '),split=Math.ceil(items.length/2)
  body+=t(x+49,y+8,items.slice(0,split).join('  ·  '),23,fg,373)+t(x+49,y+38,items.slice(split).join('  ·  '),22,mut,373)
 }
 return svg(W,H,'Tools across projects',body)
}
export function freelance(f,k,m){
 const {svg,box,wire,heading,t,label,a,v,ok,fg,mut,gold,icon,node,mid,path,dot,pulse}=k
 const W=m?550:1100
 let b=heading('04','FREELANCE ENGINEERING')+t(28,99,f.title,39,fg,W-56)
 let device=box(12,0,114,198,k.panel,18,a)+path('M51 14H86 M52 184H84',a,4)
 device+=times(3,i=>box(23,31+i*48,92,38,k.soft,7)+box(31,39+i*48,23,22,k.line,5)+path(`M63 ${46+48*i}h39m-39 9h25`,mut))
 device+=box(322,19,183,139,k.panel,12,v)+path('M322 48H505 M413 158V181 M376 181H450',v,3)+times(3,i=>path(`M342 ${70+31*i}h${82+i*12}`,mut,6)+pulse(dot(480,70+31*i,6,i===2?gold:ok),i))
 device+=wire('M126 104H322',a)+box(184,64,80,80,k.soft,18,gold)+icon(224,104,'service',gold)
 device+=mid(72,231,f.mobile||'Buyer',21,fg,144)+mid(224,172,'Order',21,gold)+mid(411,231,f.admin||'Staff',21,fg,200)
 b+=group(m?15:25,144,device)
 const services=f.services||[]
 let backend=label(21,30,f.backend||'Services',a,467,23)
 services.forEach((n,i)=>{
  const x=70+126*i
  backend+=wire(`M248 44V74H${x}V132`,[ok,a,v,gold][i],i*.6)+node(x,144,['db','service','lock','tick'][i],n,[ok,a,v,gold][i],i*.6,119)
 })
 if(services.length)b+=group(m?13:553,m?415:150,box(0,-6,517,238)+backend)
 const y=m&&services.length?695:449
 const dx=(W-110)/(f.flow.length-1)
 b+=wire(`M55 ${y}H${W-55}`,a,1,4)
 f.flow.forEach((n,i)=>{const x=55+i*dx;b+=pulse(dot(x,y,9,i===f.flow.length-1?ok:a),i)+mid(x,y+45,n,m?19:23,fg,dx-8)})
 return svg(W,y+76,f.title,b)
}
export function system(pattern,k,m,index){
 const {svg,box,wire,label,mid,a,v,ok,fg,mut,gold,pulse,dot}=k
 const w=m?540:1080,dx=(w-166)/2
 let b=label(25,39,'05   /   '+pattern.label,a,w-48,19)
 pattern.actors.forEach((n,i)=>{const x=83+i*dx;b+=box(x-74,64,148,43,k.soft,11)+mid(x,93,n,21,fg,134)+k.path(`M${x} 107V${137+pattern.events.length*81}`)})
 pattern.events.forEach(([from,to,n],i)=>{
  const x=83+dx*from,end=83+dx*to,y=175+i*81,col=[a,v,ok,gold][i%4],dir=to>from?1:-1
  b+=wire(`M${x} ${y}H${end}`,col,i*1.2,1.2)+k.path(`M${end-11*dir} ${y-7}l${11*dir} 7 ${-11*dir} 7`,col,3)+pulse(dot(x,y,6,col),i*1.2)+mid((x+end)/2,y-15,n,22,fg,Math.abs(x-end)+55)
 })
 return svg(w,145+pattern.events.length*81,pattern.title,b)
}
export function contact(k,m){
 const w=m?540:1080
 return k.svg(w,152,'Response returned to client',k.heading('07','CONNECT')+k.wire(`M${w-60} 94H60`,k.ok,0,2)+k.box(26,63,65,62,k.soft,15)+k.icon(58,94,'client')+k.box(w-91,63,65,62,k.soft,15)+k.icon(w-59,94,'tick',k.ok)+k.box(w/2-133,69,266,50,k.bg,8,'none')+k.mid(w/2,103,'Response delivered',24,k.ok,252))
}