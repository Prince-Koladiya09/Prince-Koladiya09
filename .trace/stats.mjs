import fs from 'node:fs'
import assert from 'node:assert/strict'
export async function pages(path){
 const rows=[]
 for(let i=1;i<=100;i++){
  let result
  for(let j=0;j<3;j++){
   try{
    const r=await fetch('https://api.github.com/'+path+(path.includes('?')?'&':'?')+'per_page=100&page='+i,{headers:process.env.GITHUB_TOKEN?{Authorization:'Bearer '+process.env.GITHUB_TOKEN}:{},signal:AbortSignal.timeout(12000),redirect:'error'})
    if(r.status===409 && /\/commits\?/.test(path) && /repository is empty/i.test(await r.text()))return []
    assert(r.ok)
    result=await r.json()
    assert(Array.isArray(result))
    break
   }catch{if(j===2)throw Error('GitHub unavailable');await new Promise(r=>setTimeout(r,1000*(j+1)))}
  }
  rows.push(...result)
  if(result.length<100)return rows
 }
 throw Error('Incomplete pagination')
}
export function check(s,user){
 assert(s.username===user && /^\d{4}-\d\d-\d\d$/.test(s.date) && new Date(s.date).toISOString().startsWith(s.date))
 assert(s.days.length===28 && [s.repos,s.stars,...s.days].every(x=>Number.isSafeInteger(x)&&x>=0))
 const nat=x=>Number.isSafeInteger(x)&&x>=0
 assert(Object.keys(s).every(x=>['date','days','repos','stars','username','languages','featured'].includes(x)))
 if(s.languages){
  assert(Array.isArray(s.languages)&&s.languages.every(x=>Array.isArray(x)&&x.length===2&&typeof x[0]==='string'&&/^[a-z0-9 .+#_-]{1,50}$/i.test(x[0])&&nat(x[1])))
  assert(s.languages.reduce((n,r)=>n+r[1],0)===s.repos)
 }
 if(s.featured){
  assert(Array.isArray(s.featured)&&s.featured.every(x=>Array.isArray(x)&&x.length===4&&/^[\w.-]+$/.test(x[0])&&nat(x[1])&&nat(x[2])&&/^\d{4}-\d\d-\d\d$/.test(x[3])))
  assert(s.featured.reduce((n,r)=>n+r[1],0)===s.days.reduce((n,x)=>n+x,0))
 }
 return s
}
export async function stats(c){
 const u=c.username, repos=(await pages('users/'+u+'/repos?type=owner')).filter(r=>!r.fork&&!r.private)
 const end=new Date().setUTCHours(0,0,0,0),start=end-28*86400000
 const days=Array(28).fill(0),featured=[],counts=new Map()
 for(const r of repos){const lang=r.language||'Unclassified';counts.set(lang,(counts.get(lang)||0)+1)}
 const languages=[...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'en'))
 for(const [name] of c.projects){
  if(name.toLowerCase()===u.toLowerCase())continue
  const project=repos.find(r=>r.name.toLowerCase()===name.toLowerCase());assert(project);let count=0
  const commits=await pages('repos/'+u+'/'+name+'/commits?author='+u+'&since='+new Date(start).toISOString()+'&until='+new Date(end-1).toISOString())
  for(const {commit,author} of commits){
   const i=Math.floor((Date.parse(commit.committer.date)-start)/86400000)
   if(i>=0&&i<28&&author?.login?.toLowerCase()===u.toLowerCase()){days[i]++;count++}
  }
  featured.push([name,count,project.stargazers_count,project.pushed_at.slice(0,10)])
 }
 return check({featured,languages,username:u,date:new Date(end-1).toISOString().slice(0,10),days,repos:repos.length,stars:repos.reduce((a,b)=>a+b.stargazers_count,0)},u)
}
