// Kategóriateszt 4 hetes összevetés: nullpont (10-31) / 2 hét (11-16) / 4 hét (11-28)
import fs from 'fs';
const L=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url)));
const sets={
  '10-31':[...L('../grid-2026-10-31-kozmetika-26pont.json'),...L('../grid-2026-10-31-lezer-26pont.json')],
  '11-16':L('../raw-2026-11-16/grid-2026-11-16.json'),
  '11-28':L('../grid-2026-11-28-kategoriateszt.json'),
};
const isFru=n=>/fru ?beauty/i.test(n||''), isNat=n=>/natural beauty/i.test(n||'');
const agg=a=>{const m={};for(const r of a){const x=m[r.kw]=m[r.kw]||{n:0,first:0,t3:0,found:0,empty:0,nat:0,both:0,ranks:[]};
  x.n++;if(!r.n)x.empty++;if(r.rank===1)x.first++;if(r.rank>=1&&r.rank<=3)x.t3++;if(r.rank>=1){x.found++;x.ranks.push(r.rank)}
  const nat=(r.top||[]).some(c=>isNat(c.name));if(nat)x.nat++;if(nat&&(r.top||[]).some(c=>isFru(c.name)))x.both++;}return m};
const A=Object.fromEntries(Object.entries(sets).map(([k,v])=>[k,agg(v)]));
const KW=['lézeres szőrtelenítés','lézeres szőrtelenítés budapest','intim lézeres szőrtelenítés','szempilla lifting','szemöldök laminálás','kozmetikus zugló'];
console.log('kw | '+Object.keys(sets).map(d=>d+' 1./top3/listán (üres) | NatB top5 | együtt top5').join(' | '));
for(const k of KW)console.log(k+' | '+Object.keys(sets).map(d=>{const x=A[d][k];if(!x)return '- | - | -';return `${x.first}/${x.t3}/${x.found}/${x.n} (${x.empty}) | ${x.nat} | ${x.both}`}).join(' | '));
for(const d of Object.keys(sets)){const s=KW.slice(0,3).reduce((t,k)=>t+(A[d][k]?.t3||0),0);console.log(d,'lézer top3-összeg:',s)}
// top3 vezetők 11-28
for(const k of KW){const lead={};for(const r of sets['11-28'].filter(r=>r.kw===k))for(const c of r.top.slice(0,3)){const key=c.name.slice(0,40)+' ['+c.cat+', '+c.reviews+']';lead[key]=(lead[key]||0)+1}
 console.log('\n'+k+' top3 vezetők 11-28:');Object.entries(lead).sort((a,b)=>b[1]-a[1]).slice(0,5).forEach(([n,c])=>console.log('  '+c+'x '+n))}
// pontonként 10-31 > 11-16 > 11-28
for(const k of KW){const o=Object.fromEntries(sets['10-31'].filter(r=>r.kw===k).map(r=>[r.pt,r.rank]));const m=Object.fromEntries(sets['11-16'].filter(r=>r.kw===k).map(r=>[r.pt,r.rank]));
 console.log('\n'+k+': '+sets['11-28'].filter(r=>r.kw===k).sort((a,b)=>a.pt<b.pt?-1:1).map(r=>r.pt+':'+o[r.pt]+'>'+m[r.pt]+'>'+r.rank).join(' '))}
const fru=sets['11-28'].flatMap(r=>r.top).find(c=>isFru(c.name));console.log('\nFRU kártya 11-28:',JSON.stringify(fru));
