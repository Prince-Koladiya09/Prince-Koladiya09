import {typeset} from './lib/typography.mjs'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {art,esc} from './art.mjs'
import {stats,check,pages} from './stats.mjs'
const home=path.dirname(fileURLToPath(import.meta.url)), root=path.dirname(home)
const [mode,...args]=process.argv.slice(2)
assert(['audit','preview','generate','validate','refresh'].includes(mode))
const flag=k=>args.includes('--'+k), opt=k=>flag(k)?args[args.indexOf('--'+k)+1]:undefined
const dir=path.resolve(opt('out')|| (path.basename(home)==='.trace'?root:'profile'))
const file=p=>path.join(dir,p), read=p=>fs.readFileSync(p,'utf8'), has=fs.existsSync
function write(p,data){
 if(has(p)&&fs.readFileSync(p).equals(Buffer.from(data)))return
 fs.mkdirSync(path.dirname(p),{recursive:true})
 fs.writeFileSync(p+'.trace-temp',data,{flag:'wx'})
 fs.renameSync(p+'.trace-temp',p)
}
const json=p=>JSON.parse(read(p))
const config=file('.trace/profile.json'),readme=file('README.md'),snapshot=file('assets/trace/activity.json')
let c=opt('config')?json(opt('config')):has(config)?json(config):{username:opt('username'),role:'Developer',theme:'Request Trace',motion:'full',groups:{},projects:[]}
if(opt('username')&&opt('username')!==c.username)throw Error('Start a fresh directory for a different account')
for(const k of ['role','theme','motion','intensity'])if(opt(k))c[k]=opt(k)
const scope=opt('section')
if(scope){
 const base=json(config)
 assert.equal(base.username,c.username)
 const fields={design:['patterns'],request:['intro','promise','role','focus','mobileFocus','name'],freelance:['freelance'],projects:['cards','projects','more'],contact:['linkedin','portfolio','background'],route:['groups'],activity:['snake','graph']}
 assert(Object.hasOwn(fields,scope))
 if(scope==='contact')assert.equal(base.email,c.email,'Email is shared with freelance. Use full generation.')
 if(scope==='projects')assert.deepEqual(base.projects.map(r=>[r[0],r[5]]),c.projects.map(r=>[r[0],r[5]]),'Use full generation to change the project list or source links.')
 for(const field of fields[scope])base[field]=c[field]
 c=base
}
const styled=c.textTheme==='midnight'
const darkOnly=c.colorScheme==='dark'
assert(['auto','dark'].includes(c.colorScheme??'auto'))
const u=c.username
assert(typeof u==='string'&&/^[a-z0-9][a-z0-9-]{0,38}$/i.test(u))
c.name||=u
c.promise||='I share my work on GitHub.'
c.version='2.0'
c.intensity||='normal'
assert(['subtle','normal','high'].includes(c.intensity))
assert(['Request Trace 2.0','Request Trace','Quiet Studio','Terminal'].includes(c.theme)&&['full','reduced','static'].includes(c.motion))
if(has(config))assert(json(config).username===u)
const safe=x=>assert(typeof x==='string'&&/^[a-z0-9][a-z0-9_.-]*$/i.test(x))
if(opt('projects'))assert(!scope,'Use full generation for a project list')
if(opt('projects'))c.projects=opt('projects').split(',').map(n=>c.projects.find(r=>r[0]===n))
const names=new Set(['contact','route','hero','chart','delivery','snake','typing','hero-mobile','route-mobile','chart-mobile'])
for(const r of c.projects){
 assert(r&&r.length===7)
 safe(r[0]);assert(!/(-mobile$|^pattern-)/i.test(r[0]));assert(!names.has(r[0].toLowerCase()));names.add(r[0].toLowerCase())
 r[5].split('/').forEach(safe)
 assert(r[6].length>=2&&r[6].length<=5)
}
assert(c.groups&&Object.keys(c.groups).length<=10)
if(c.freelance)assert(c.freelance.flow.length>=2&&c.freelance.flow.length<=5&&(c.freelance.services||[]).length<=4)
for(const p of c.patterns||[]){
 safe(p.source)
 assert(p.actors.length===3&&p.events.every(([from,to,title])=>[0,1,2].includes(from)&&[0,1,2].includes(to)&&from!==to&&typeof title==='string'))
}
for(const n of c.more||[])safe(n)
if(c.email)assert(/^[a-z0-9_.+-]+@[a-z0-9.-]+\.[a-z]+$/i.test(c.email))
for(const url of [c.linkedin,c.portfolio,...c.references||[]].filter(Boolean))assert(/^https:\/\/[a-z0-9.-]+[a-z0-9._~/-]*$/i.test(url))
const gh='https://github.com/'+u, repo=opt('repo'),source=opt('readme')||(repo&&path.join(repo,'README.md'))
const revision=c.revision||'HEAD'
safe(revision)
let current=has(readme)?read(readme):source?read(source):''
if(mode==='audit'){
 const report={user:u,references:c.references,links:current.match(/(?:https:\/\/|mailto:)[^"\s)<>]+/g),projects:c.projects.map(r=>gh+'/'+r[0])}
 if(opt('reference')){
  const ref=path.resolve(opt('reference'))
  const docs=fs.readdirSync(ref,{recursive:true}).filter(f=>/\.svg$/i.test(f))
  report.imported={pictures:(read(path.join(ref,'README.md')).match(/<picture/gi)||[]).length,assets:docs.map(f=>{
   const raw=read(path.join(ref,f))
   return {file:f,viewBox:raw.match(/viewBox="([^"]+)"/)?.[1],motion:(raw.match(/@keyframes|<animate/g)||[]).length}
  })}
 }
 if(!flag('offline'))report.public=(await pages('users/'+u+'/repos?type=owner')).map(r=>r.name)
 console.log(JSON.stringify(report,null,2));process.exit()
}
const verify=(paths,input)=>execFileSync(process.platform==='win32'?'python':'python3',[path.join(home,'verify.py'),...paths],{stdio:'pipe',input})
function validate(){
 const raw=read(readme)
 const md=keys.map(k=>raw.slice(raw.indexOf(marker(k)),raw.indexOf(marker(k,true)))).join('\n')
 assert(!/TO[D]O|FIX[M]E|<!-- VERIFY|github[_]pat_|ghp_[\w]{20}|PRIVATE KEY|local[h]ost|\.zip\b|<script/i.test(md))
 for(const [,a] of md.matchAll(/\]\(#([\w-]+)\)/g))assert(md.toLowerCase().includes('## '+a+'\n'))
 for(const [,src] of md.matchAll(/(?:src|srcset)="([^"]+)"/g))assert(/^assets\/trace\/[\w.-]+\.svg$/.test(src)&&has(file(src)))
 for(const img of md.match(/<img [^>]+>/g)||[])assert(/alt="[^"]+"/.test(img)&&(img.includes('width="100%"')||styled&&img.includes('height="38"')))
 for(const r of c.projects)assert(md.includes(gh+'/'+r[0]+'/blob/'+revision+'/' +r[5]))
 for(const link of [gh,c.email&&'mailto:'+c.email,c.linkedin,c.portfolio].filter(Boolean))assert(md.includes(link))
 for(const ref of md.matchAll(/<picture>([\s\S]+?)<\/picture>/g)){
  if(styled&&ref[1].includes('src="assets/trace/text-')){
   assert(ref[1].includes('-mobile.svg"')&&ref[1].includes('<img '))
   continue
  }
  if(darkOnly)assert(!ref[1].includes('-light.svg')&&!ref[1].includes('-light-still.svg'))
  for(const required of [...(darkOnly?[]:['-light.svg','-light-still.svg']),'-dark.svg','-dark-still.svg','<img ','prefers-reduced-motion'])assert(ref[1].includes(required),'Missing fallback '+required)
 }
 if(styled){
  for(const [,a] of md.matchAll(/href="#([\w-]+)"/g))assert(md.includes('name="'+a+'"'))
  assert(has(file('.trace/overview.md')))
 }
 const assets=fs.readdirSync(file('assets/trace'))
 assert(assets.every(a=>a==='activity.json'||/^[\w.-]+\.svg$/.test(a)))
 verify(assets.filter(x=>x.endsWith('.svg')).map(x=>file('assets/trace/'+x)))
 if(has(snapshot))check(json(snapshot),u)
 const wf=read(file('.github/workflows/profile-refresh.yml'))
 assert(!wf.includes('pull_request_target')&&wf.includes('17 */6 * * *')&&wf.match(/contents: write/g)?.length===1)
 for(const [,sha] of wf.matchAll(/uses: [^@\n]+@(\S+)/g))assert(/^[a-f0-9]{40}$/.test(sha))
 console.log('Validated',u,assets.length,'assets')
}
const keys=['request','route','projects','freelance','design','activity','contact']
const marker=(k,end=false)=>'<!-- trace:'+k+':'+(end?'end':'start')+' -->'
const owned=current.includes('<!-- trace:')
if(owned&&mode==='generate'&&!opt('section')&&!current.includes('<!-- trace:design:')&&(current.match(/<!-- trace:/g)||[]).length===12&&has(config)&&!json(config).version)current=current.replace(marker('activity'),marker('design')+'\n'+marker('design',true)+'\n\n'+marker('activity'))
if(owned||has(config)||mode==='validate'||mode==='refresh'){
 assert.equal((current.match(/<!-- trace:/g)||[]).length,keys.length*2,'Broken markers')
 let pos=-1
 for(const k of keys)for(const end of [false,true]){
  const index=current.indexOf(marker(k,end));assert(index>pos,'Broken markers');pos=index
 }
}
if(mode==='validate'){validate();process.exit()}
if(mode==='preview'){
 validate()
 const target=path.resolve(opt('gallery')||dir+'-preview')
 const prefix=path.relative(target,dir).replaceAll('\\','/')+'/assets/trace/'
 let md=read(readme).replace(/<!--.*?-->/g,'').replaceAll('assets/trace/',prefix).replaceAll('href=".trace/overview.md"','href="'+prefix+'../../.trace/overview.md"').replace(/<a name="([\w-]+)">/g,'<a id="$1">')
 const items=[]
 for(const dark of [true,false])for(const still of [false,true]){
  const name=(dark?'dark':'light')+(still?'-still':'')
  const body=md.replace(/<picture>[\s\S]*?<\/picture>/g,p=>{
   if(p.includes('/text-'))return p
   const img=p.match(/<img [^>]*>/)[0]
   const asset=darkOnly?'dark'+(still?'-still':''):name
   let x=img.replace(/-(light|dark)\.svg(?=")/,'-'+asset+'.svg')
   if(p.includes('max-width'))x='<picture><source media="(max-width: 680px)" srcset="'+x.match(/src="([^"]+)"/)[1].replace('-'+asset+'.svg','-mobile-'+asset+'.svg')+'">'+x+'</picture>'
   return x
  }).replace(/^### (.*)$/gm,'<h3>$1</h3>').replace(/^## (.*)$/gm,(_,v)=>'<h2 id="'+v.toLowerCase()+'">'+v+'</h2>').replace(/^# (.*)$/gm,'<h1>$1</h1>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2">$1</a>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replaceAll('  \n','<br>').replaceAll('\n\n','<p>')
  write(path.join(target,name+'.html'),'<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src &#39;none&#39;; img-src &#39;self&#39; file:; style-src &#39;unsafe-inline&#39;"><meta name="viewport" content="width=device-width"><title>'+name+'</title><style>body{max-width:1012px;margin:auto;padding:16px;background:'+(dark?'#0d1117;color:#e6edf3':'white;color:#1f2328')+';font:16px/1.55 system-ui}a{color:'+(dark?'#58cfff':'#0969da')+'}h2{margin-top:42px;border-bottom:1px solid #8886}h3{margin-top:32px}img{display:block;max-width:100%}img[height="38"]{display:inline-block;vertical-align:middle;margin:3px 0}p{margin:14px 0}</style>'+body)
  items.push('<a href="'+name+'.html">'+name+'</a>')
 }
 write(path.join(target,'index.html'),'<meta charset="utf-8"><style>body{background:#090f1c;color:#f1f5f9;padding:4%;font:17px system-ui}a{color:#38bdf8;padding:8px}</style><h1>Request Trace 2.0</h1>'+items.join(' · '));process.exit()
}
const refresh=mode==='refresh',section=opt('section')
if(section)assert(keys.includes(section)&&owned&&!refresh)
if(has(readme)&&!owned)throw Error('Use a new --out and pass the original via --readme')
if(!owned&&current&&!has(dir+'-original.md'))write(dir+'-original.md',current)
let s=has(snapshot)?check(json(snapshot),u):null
if(!section||section==='activity'){
 if(opt('snapshot'))s=check(json(opt('snapshot')),u)
 else if(!flag('offline')){
  try{s=await stats(c)}catch{console.warn('Public data unavailable. Keeping last valid snapshot.');if(refresh){if(flag('require-data'))process.exit(2);process.exit()}}
 }
 if(s)write(snapshot,JSON.stringify(s)+'\n')
}
const md=x=>esc(x).replace(/[\[\]*_`#|!\\\r\n]/g,x=>'&#'+x.charCodeAt(0)+';')
const join=arr=>arr.filter(Boolean).join('\n\n'), link=(label,url)=>'['+md(label)+']('+url+')'
let active='',plainCopy=false
function picture(id,alt){
 if(plainCopy)return ''
 if(id==='typing'&&!darkOnly)return '<picture>\n'+['dark','light'].map(t=>'<source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: '+t+')" srcset="assets/trace/typing-'+t+'-still.svg">').join('\n')+'\n<source media="(prefers-color-scheme: dark)" srcset="assets/trace/typing-dark.svg">\n<img width="100%" src="assets/trace/typing-light.svg" alt="'+esc(alt)+'">\n</picture>'
 const compact=!['snake','typing'].includes(id)
 const src=(tone,mobile=false,still=false)=>'assets/trace/'+id+(mobile?'-mobile':'')+'-'+tone+(still?'-still':'')+'.svg'
 if(id!=='typing'&&(refresh?active==='activity':!section||section===active)){
  for(const tone of ['light','dark'])for(const small of compact?[false,true]:[false])for(const still of [false,true]){
   write(file(src(tone,small,still)),art(c,id,tone==='dark',still,small,s))
  }
 }
 const source=(media,p)=>'<source media="'+media+'" srcset="'+p+'">'
 const dark='(prefers-color-scheme: dark)',mobile='(max-width: 680px)',quiet='(prefers-reduced-motion: reduce)'
 let tags=[]
 for(const small of compact?[true,false]:[false])for(const still of [true,false])for(const tone of (darkOnly?['dark']:['dark','light'])){
  const media=[small&&mobile,still&&quiet,!darkOnly&&tone==='dark'&&dark].filter(Boolean).join(' and ')
  if(media)tags.push(source(media,src(tone,small,still)))
 }
 return '<picture>\n'+tags.join('\n')+'\n<img width="100%" src="'+src(darkOnly?'dark':'light')+'" alt="'+esc(alt)+'">\n</picture>'
}
const mail=c.email?'mailto:'+c.email:gh
const sections={
 request:()=>join([
  picture('hero',c.name+' \u00b7 '+c.role+' \u00b7 '+(c.focus||'Request lifecycle')),
  md(c.promise),
  c.theme==='Terminal'&&c.motion==='full'&&c.typing!==false&&picture('typing',c.role),
  '[Featured projects](#projects)  \u00b7  [Client work](#freelance)  \u00b7  [System design](#design)  \u00b7  [Contact](#contact)'
 ]),
 route:()=>join(['## Technology stack',Object.keys(c.groups).length&&picture('route','API connections across separate project stacks'),Object.entries(c.groups).map(([k,v])=>'**'+md(k)+'** '+md(v)).join('  \n')]),
 projects:()=>join(['## Projects',...c.projects.map(([n,title,q,copy,stack,src,flow])=>join(['### '+link(title,gh+'/'+n),'**'+md(q)+'** '+md(copy),picture(n,flow.join(' → ')),md(stack)+'  ·  '+link('Inspect source',gh+'/'+n+'/blob/'+revision+'/' +src)])),c.more?.length&&'**More work**  \n'+c.more.map(n=>link(n,gh+'/'+n)).join(' · ')]),
 freelance:()=>{const f=c.freelance;return join(['## Freelance',f&&join(['### '+md(f.title),'**'+md(f.headline)+'**',picture('delivery',f.flow.join(' → ')+(f.services?' · '+f.services.join(', '):'')),md(f.role)+' '+md(f.summary),md(f.stack)]),link(f?.cta||'Discuss a project',mail)])},
 design:()=>join(['## Design','**05 / System design**',...(c.patterns||[]).map((p,i)=>{
  const r=c.projects.find(r=>r[0]===p.source)
  if(!r)return ''
  return join(['### '+md(p.title),picture('pattern-'+i,p.events.map(e=>e[2]).join(' → ')),md(p.copy)+' '+link('Inspect '+r[1],gh+'/'+r[0]+'/blob/'+revision+'/'+r[5])])
 })]),
 activity:()=>join(['## Activity',picture('chart','28 complete UTC days of author commits in featured projects and public repository totals'),(c.graph==='activity'?'External graph covers 31 days. Local fallback covers 28 days. ':c.graph==='metrics'?'Public metrics with a local fallback. ':'')+'The chart counts my commits on featured default branches over 28 complete UTC days. Public repository and star totals exclude forks. Languages show repository counts by primary language. Push dates include all authors.',c.snake&&picture('snake','Public activity snake. Static fallback shows up to four featured commits per day')]),
 contact:()=>join(['## Contact',picture('contact','Successful response returning to the client'),c.background&&md(c.background),link('Engineering opportunities',c.linkedin||mail)+' · '+link('Freelance inquiries',mail),[link('GitHub',gh),c.linkedin&&link('LinkedIn',c.linkedin),c.email&&link(c.email,mail),c.portfolio&&link('Portfolio',c.portfolio)].filter(Boolean).join(' · ')])
}
let result=owned?current:''
for(const k of keys){
 active=k
 if(section&&k!==section||refresh&&k!=='activity')continue
 const raw=sections[k]()
 const formatted=styled&&!refresh?typeset(k,raw,(name,svg)=>write(file(name),svg)):raw
 const block=marker(k)+'\n'+formatted+'\n'+marker(k,true)
 if(!owned)result+=block+'\n\n'
 else if(!refresh)result=result.slice(0,result.indexOf(marker(k)))+block+result.slice(result.indexOf(marker(k,true))+marker(k,true).length)
}
// Providers are opt-in. Download only known endpoints without auth or redirects.
async function provider(kind,id,url){
 const pair=[]
 try{
  for(const tone of ['light','dark']){
   const f=kind+'-'+tone+'.svg'
   let data
   if(opt('providers'))data=read(path.join(opt('providers'),f))
   else if(!flag('offline')&&url){
    const res=await fetch(url(tone),{redirect:'error',signal:AbortSignal.timeout(6500)})
    assert(res.ok&&res.headers.get('content-type')?.includes('svg'))
    data=await res.text()
   }else throw Error()
   assert(data.length<1800000&&!/rate limit|something went wrong|error fetching/i.test(data))
   verify(['-'],data)
   pair.push([tone,data])
  }
  for(const [tone,data] of pair){
   write(file('assets/trace/'+id+'-'+tone+'.svg'),data)
   if(id==='chart')write(file('assets/trace/chart-mobile-'+tone+'.svg'),data)
  }
  return true
 }catch{console.warn(kind+' unavailable, using local art');return false}
}
const wantsHero=!refresh&&(!section||section==='request')&&c.motion==='full'&&c.theme!=='Quiet Studio'
const wantsGraph=(!section||section==='activity')&&c.motion==='full'&&c.theme!=='Quiet Studio'
if(wantsHero&&c.theme==='Terminal'&&c.typing!==false){
 pictureFallback()
 await provider('typing','typing',tone=>'https://readme-typing-svg.demolab.com/?repeat=false&width=900&size=26&color='+(tone==='dark'?'80EDAF':'106039')+'&lines='+encodeURIComponent(c.role))
}
function pictureFallback(){
 for(const tone of ['light','dark'])for(const suffix of ['','-still'])write(file('assets/trace/typing-'+tone+suffix+'.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 60"><title>Role</title><text x="18" y="40" font-family="monospace" fill="'+(tone==='dark'?'#80EDAF':'#106039')+'" font-size="26">'+esc(c.role)+'</text></svg>')
}
if(wantsHero&&c.banner==='capsule')await provider('capsule','hero',tone=>'https://capsule-render.vercel.app/api?type=waving&height=280&color=gradient&fontColor='+(tone==='dark'?'FFFFFF':'091421')+'&text='+encodeURIComponent(c.name))
if(wantsGraph&&c.graph==='activity')await provider('activity','chart',tone=>'https://github-readme-activity-graph.vercel.app/graph?username='+u+'&theme='+(tone==='dark'?'github-compact':'github-light')+'&days=31')
if(wantsGraph&&c.graph==='metrics')await provider('metrics','chart',null)

if(!refresh){
 if(styled){
  plainCopy=true
  const copy=join(['# '+md(c.name),md(c.role),c.focus&&md(c.focus),...keys.map(k=>sections[k]())])
  write(file('.trace/overview.md'),copy+'\n')
 }
 write(readme,result)
 const {references,...publicConfig}=c
 write(config,JSON.stringify(publicConfig,null,2)+'\n')
 if(!section){
  for(const f of ['profile.mjs','stats.mjs','art.mjs','verify.py','lib/svg.mjs','lib/architecture.mjs','lib/cards.mjs','lib/statistics.mjs','lib/typography.mjs'])write(file('.trace/'+f),read(path.join(home,f)))
  const wf=path.join(root,'templates/profile-refresh.yml')
  if(has(wf))write(file('.github/workflows/profile-refresh.yml'),read(wf))
 }
}
validate()
