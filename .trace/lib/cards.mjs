import {group,times,wrap} from './svg.mjs'
export function card(c,r,k,m){
 const {svg,box,wire,node,t,mid,label,a,v,ok,gold,mut,fg,soft,icon,pulse,dot,path}=k
 const [slug,name,q,copy,stack,src,flow]=r
 const [kind,category,detail]=c.cards?.[slug]||['flow','PROJECT',q]
 const lines=wrap(detail,24,450)
 let body=label(31,45,'03   /   '+category,a,454,19)+t(29,105,name,44,fg,468,'start',700)
 body+=lines.map((s,i)=>t(31,151+i*31,s,24,fg,450,'start',400)).join('')
 const top=Math.max(244,170+lines.length*31)
 body+=t(31,top,stack,20,mut,453)
 let art=box(0,0,516,266)+k.texture(516,266)
 const tag=(x,y,n,col=a)=>box(x-66,y-22,132,44,soft,11,col)+mid(x,y+7,n,19,fg,119)
 if(kind==='seat'){
  art+=wire('M84 67H140L214 121',a)+wire('M84 194H140L214 121',gold,.5)+wire('M214 121H360',ok,1.6)
  art+=tag(83,67,'Buyer A')+tag(83,194,'Buyer B',gold)+node(232,120,'lock','Redis Lua',a,1)
  art+=times(12,i=>{const x=337+(i%4)*39,y=58+Math.floor(i/4)*45
   const seat=box(x,y,28,23,i===5?ok:soft,6)+path(`M${x} ${y+28}h28`,i===5?ok:mut,3)
   return i===5?pulse(seat,1.7):seat})
  art+=mid(408,214,'Live seat map',20,ok,175)+label(26,244,'A holds   /   B retries',gold,445)
 }else if(kind==='jobs'){
  art+=wire('M66 116H251L362 54H439',a)+wire('M251 116L362 175H438',v,.8)+wire('M434 175V232H257V116',gold,2)
  art+=node(66,116,'api','Producer',a)+times(4,i=>pulse(box(147+27*i,96,20,40,i%2?v:a,5),i*.4))+mid(201,173,'Redis',21)+tag(423,54,'Worker 1')+tag(423,175,'Worker 2',v)+label(245,219,'Retry',gold)
 }else if(kind==='review'){
  art+=wire('M62 144V62H219',v)+wire('M248 62H300V180H219',ok,1.8)
  art+=wire('M248 180H317V62H343',a,3.4,1.2)+wire('M410 84V152',ok,4.6)+node(62,144,'doc','Ticket')+node(219,62,'search','Sources',v)+node(219,180,'spark','Draft',v,1)+tag(410,62,'Review',a)+node(410,180,'tick','Decision',ok,3)
 }else if(kind==='forecast'){
  art+=label(25,41,'OBSERVED',a)+label(275,41,'FORECAST',v)
  art+=times(7,i=>{const h=[47,77,56,98,75,82,116][i];return pulse(box(27+i*31,196-h,20,h,a,4),i*.2)})
  art+=path('M256 55V199')+wire('M226 80L284 105 337 74 385 96 462 58',v,1,3)+pulse(dot(462,58,7,ok),3)
  art+=mid(133,236,'Data version',20,mut)+mid(385,236,'Evaluate model',20,ok)
 }else if(kind==='graph'){
  art+=wire('M79 132L247 56 432 132',v)+wire('M79 132L247 207 432 132',a,1.8)+wire('M247 56V207',gold,3)
  art+=tag(84,132,'Symbol')+tag(247,56,'Caller A',v)+tag(247,207,'Caller B',v)+node(432,132,'graph','Impact',ok,3)
 }else if(kind==='events'){
  art+=wire('M80 82H246',gold,0,1.8)+wire('M80 82V184',v,.5)+wire('M246 82H427V173',ok,2)
  art+=tag(80,82,'Post')+node(80,184,'db','MongoDB',v)+node(246,82,'queue','RabbitMQ',gold,1)+node(427,173,'search','Search',ok,3)+tag(427,70,'Index',ok)
 }else{
  const dx=396/(flow.length-1)
  art+=wire('M60 116H456')+flow.map((s,i)=>node(60+i*dx,116,'service',s,a,i,dx-6)).join('')
 }
 const y=m?top+30:18
 return svg(m?550:1050,Math.max(y+286,top+35),name+' · '+q,body+group(m?17:515,y,art))
}