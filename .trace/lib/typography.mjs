import {esc,measure,wrap} from './svg.mjs'

// Only generated sections use this presentation. Existing project artwork passes through unchanged.
const bg='#10182C',ink='#E6ECFA',mint='#76E6D0',lavender='#CBB8FF',line='#354362'
const plain=s=>s.replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&amp;','&')
function text(x,y,value,size,color,weight=400,max=1000){
 const z=Math.min(size,size*max/Math.max(1,measure(value,size)))
 return `<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${z.toFixed(1)}" font-weight="${weight}" fill="${color}">${esc(value)}</text>`
}
const frame=(w,h,body,alt,fill=bg,r=12)=>`<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><title>${esc(alt)}</title><rect width="${w}" height="${h}" rx="${r}" fill="${fill}"/>${body}</svg>`
function button(label){
 const w=Math.ceil(measure(label,15)*1.05)+49
 return frame(w,38,text(15,24,label,15,lavender,600,w-42)+`<path d="M${w-25} 24l10-10m-9 0h9v9" fill="none" stroke="${lavender}" stroke-width="1.8"/>`,label,'#1C2140',9)
}
function strip(rows,alt,narrow,section,linked){
 const w=narrow?420:990,pad=narrow?17:27,room=w-2*pad
 let y=narrow?15:19,body=''
 const big=rows[0].kind==='heading'
 if(big){
  const name=rows[0].value
  const n=narrow?19:21,z=narrow?25:30,x=pad+(narrow?52:63)
  const baseline=narrow?36:45
  body+=text(pad,baseline-1,section,n,mint,600)+text(x-19,baseline-1,'/',n,'#A7B6D4',400)+text(x,baseline,name,z,ink,700,room-70)
  const start=x+Math.ceil(measure(name,z))+16
  if(start<w-pad-16)body+=`<path d="M${start} ${baseline-9}H${w-pad}" stroke="${line}" stroke-width="2"/><circle cx="${w-pad}" cy="${baseline-9}" r="4" fill="${mint}"/>`
  return frame(w,narrow?54:68,body,alt,'#13223A')
 }
 for(const [i,{value,kind}] of rows.entries()){
  if(i)y+=kind==='body'?6:10
  const z=(narrow?{title:22,em:18,body:17,meta:16,link:17}:{title:27,em:21,body:19,meta:18,link:19})[kind]
  const color=({title:linked?lavender:mint,em:mint,body:ink,meta:'#C3D0E8',link:lavender})[kind]
  const left=pad+(kind==='title'?0:5)
  const width=room-(linked?34:8)
  for(const str of wrap(value,z,width)){
   body+=text(left,y+z*.85,str,z,color,kind==='body'||kind==='meta'?400:600,width)
   y+=Math.ceil(z*1.38)
  }
 }
 const h=y+(narrow?8:12)
 if(linked)body+=`<path d="M${w-pad-15} 35l14-14m-13 0h13v13" fill="none" stroke="${lavender}" stroke-width="2.4"/>`
 if(rows[0].kind!=='title')body+=`<rect x="${narrow?7:11}" y="14" rx="2" width="3" height="${h-28}" fill="${linked?lavender:mint}"/>`
 return frame(w,h,body,alt)
}
const linkRx=/\[([^\]]+)\]\(([^)]+)\)/g
function anchor(href,content){
 return '<a href="'+esc(href)+'">'+content+'</a>'
}
export function typeset(section,source,save){
 const stages={request:'01',route:'02',projects:'03',freelance:'04',design:'05',activity:'06',contact:'07'}
 let id=0
 const next=()=>'assets/trace/text-'+section+'-'+(++id)
 function shortcuts(links){
  return '<p>'+links.map(([,caption,target])=>{
   const label=plain(caption),src=next()+'.svg'
   save(src,button(label))
   return anchor(target,'<img height="38" src="'+src+'" alt="'+esc(label)+'">')
  }).join(' ')+'</p>'
 }
 function panel(rows,href,heading){
  const alt=rows.map(r=>r.value).join(' '),base=next()
  save(base+'.svg',strip(rows,alt,false,stages[section],!!href))
  save(base+'-mobile.svg',strip(rows,alt,true,stages[section],!!href))
  let html='<picture><source media="(max-width: 680px)" srcset="'+base+'-mobile.svg"><img width="100%" src="'+base+'.svg" alt="'+esc(alt)+'"></picture>'
  if(href)html=anchor(href,html)
  if(heading===2)return '<a name="'+rows[0].value.toLowerCase().replace(/ /g,'-')+'"></a>\n<h2>'+html+'</h2>'
  if(heading===3)return '<h3>'+html+'</h3>'
  return html
 }
 const parts=[]
 for(const block of source.split('\n\n')){
  if(block.startsWith('<picture>')){parts.push(block);continue}
  if(block.startsWith('## ')){parts.push(panel([{kind:'heading',value:plain(block.slice(3))}],null,2));continue}
  const links=[...block.matchAll(linkRx)]
  const copy=block.replace(linkRx,'').trim()
  if(block.startsWith('### ')){
   parts.push(panel([{kind:'title',value:plain(links[0]?.[1]||block.slice(4))}],links[0]?.[2],3))
   continue
  }
  if(links.length>1){
   if(copy.startsWith('**'))parts.push(panel([{kind:'em',value:plain(copy.split('**')[1])}]))
   if(section==='request')links.push(['','Text version','.trace/overview.md'])
   parts.push(shortcuts(links));continue
  }
  const rows=[]
  for(const line of copy.split(/  \n/)){
   const match=line.match(/^\*\*(.+?)\*\*\s*(.*)$/)
   if(match&&section==='route')rows.push({kind:'meta',value:plain(match[1]+'   /   '+match[2])})
   else if(match){
    rows.push({kind:'em',value:plain(match[1])})
    if(match[2])rows.push({kind:'body',value:plain(match[2])})
   }else if(line)rows.push({kind:'body',value:plain(line)})
  }
  if(links.length){
   const [,caption,target]=links[0]
   if(rows.length===1&&rows[0].value.endsWith('·')){
    rows[0]={kind:'link',value:rows[0].value+'  '+plain(caption)}
   }else rows.push({kind:'link',value:plain(caption)})
   parts.push(panel(rows,target))
  }else if(rows.length)parts.push(panel(rows))
 }
 return parts.join('\n\n')
}