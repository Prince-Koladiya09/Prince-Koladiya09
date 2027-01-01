import {times,group} from './svg.mjs'
export function dashboard(k,m,s){
 const {svg,box,t,mid,label,heading,pulse,dot,a,v,ok,fg,mut,gold,line,soft}=k
 const W=m?548:1100
 if(!s)return svg(W,170,'Public activity',heading('06','OBSERVE')+t(32,107,'Public activity unavailable',27))
 const sum=s.days.reduce((n,i)=>n+i,0),max=Math.max(1,...s.days)
 const start=new Date(Date.parse(s.date)-27*86400000).toISOString().slice(0,10)
 let body=heading('06','PUBLIC ACTIVITY')+label(m?28:713,m?81:40,start+' — '+s.date+' UTC',mut,430,20)
 const y=m?112:72, bw=(W-72)/3
 ;[[s.repos,'Public repos'],[s.stars,'Stars'],[sum,'Commits']].forEach(([n,name],i)=>{
  const x=24+(bw+12)*i
  body+=box(x,y,bw,120)+mid(x+bw/2,y+60,n,43,[a,v,ok][i],bw-10)+mid(x+bw/2,y+96,name,21,mut,bw-16)
 })
 let left=label(0,23,'FEATURED COMMITS   /   28 DAYS',a,500,19)
 const colors=[soft,'#22577C','#247BAE',a,ok]
 left+=times(28,i=>{
  const n=s.days[i],x=2+18*i,h=120*n/max
  return box(x,170-h,13,4+h,n===max?ok:n?a:line,3,'none')+box(x,194,14,22,colors[n?Math.max(1,Math.ceil(n/max*4)):0],3,'none')+(n?pulse(dot(x+6,160-h,4,ok),i*.08):'')
 })
 left+=t(0,248,start.slice(5),19,mut)+t(498,248,s.date.slice(5),19,mut,100,'end')
 const langs=s.languages||[]
 left+=label(0,310,'PRIMARY LANGUAGE   /   REPOS',a,496,19)
 left+=langs.slice(0,5).map(([name,n],i)=>{
  const Y=350+37*i
  return t(0,Y,name,21,fg,178)+box(195,Y-14,235,13,soft,6,'none')+box(195,Y-14,235*n/langs[0][1],13,[a,v,ok,gold,mut][i],6,'none')+mid(476,Y,n,21)
 }).join('')||t(0,358,'No language data',21,mut)
 const featured=(s.featured||[]).slice().sort((a,b)=>b[3].localeCompare(a[3]))
 let right=label(0,23,'RECENT PUSHES   /   FEATURED',ok,488,19)
 right+=featured.slice(0,6).map(([name,n,stars,date],i)=>{
  const Y=48+i*80
  return box(0,Y,492,71)+t(15,Y+30,name,22,fg,292)+label(335,Y+30,date,mut,150,19)+t(15,Y+56,n+' commits   ·   '+stars+' stars',19,mut)
 }).join('')||t(0,90,'No project metadata',21,mut)
 return svg(W,m?1360:775,'Activity through '+s.date+' · '+sum+' featured commits',body+group(25,y+150,left)+group(m?25:576,m?805:y+150,right))
}
export function snake(k,s){
 const {svg,box,wire,dot,a,ok,gold,soft,mut,label}=k
 let path='M32 64'
 return svg(1080,202,'Daily featured commits capped at four',label(24,32,'FEATURED COMMITS   /   UP TO FOUR PER DAY',mut,850,20)+times(28,i=>{
  const x=32+37.6*i
  path+='H'+x+'V'+(i%2?64:172)
  return times(4,j=>box(x-12,52+j*36,24,24,s&&s.days[i]>j?ok:soft,6,'none'))
 })+wire(path,gold,0,10)+dot(32,64,6,a))
}