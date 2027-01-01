import {kit} from './lib/svg.mjs'
import {hero,universe,freelance,system,contact} from './lib/architecture.mjs'
import {card} from './lib/cards.mjs'
import {dashboard,snake} from './lib/statistics.mjs'
export {esc} from './lib/svg.mjs'
export function art(c,id,dark,still,mobile,s){
 const k=kit(c,dark,still,id)
 switch(id){
  case 'hero':return hero(c,k,mobile)
  case 'route':return universe(c,k,mobile)
  case 'delivery':return freelance(c.freelance,k,mobile)
  case 'chart':return dashboard(k,mobile,s)
  case 'snake':return snake(k,s)
  case 'contact':return contact(k,mobile)
 }
 if(/^pattern-\d+$/.test(id))return system(c.patterns[Number(id.split('-')[1])],k,mobile)
 return card(c,c.projects.find(r=>r[0]===id),k,mobile)
}