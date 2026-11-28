// GSC: kezdőlap megjelenései témánként, 10-03→10-30 (28 nap) vs 11-01→11-25 (25 nap)
import fs from 'fs';
const L=f=>JSON.parse(fs.readFileSync(new URL(f,import.meta.url))).rows||[];
const P={'10-03..10-30':[L('./gsc_qp_1003_1030.json'),28],'11-01..11-25':[L('./gsc_qp_1101_1125.json'),25]};
const G={szempilla:/szempill|lash/i,szemoldok:/szemöld|szemold|brow/i,lezer:/lézer|lezer|szőrtelen|szortelen|ipl/i};
const home=u=>/^https:\/\/(www\.)?frubeauty\.com\/?$/.test(u);
for(const [k,[rows,d]] of Object.entries(P)){
  console.log('\n'+k+' ('+d+' nap)');
  for(const [g,re] of Object.entries(G)){
    const h=rows.filter(r=>re.test(r.keys[0])&&home(r.keys[1]));const all=rows.filter(r=>re.test(r.keys[0]));
    const s=a=>({i:a.reduce((t,r)=>t+r.impressions,0),c:a.reduce((t,r)=>t+r.clicks,0),q:a.length});
    const hs=s(h),as=s(all);
    const wp=h.length?(h.reduce((t,r)=>t+r.position*r.impressions,0)/hs.i).toFixed(1):'-';
    console.log(`  ${g}: kezdőlap megj ${hs.i} (${(hs.i/d).toFixed(1)}/nap), katt ${hs.c}, lekérdezés ${hs.q}, súlyozott poz ${wp} | teljes domain megj ${as.i}, katt ${as.c}`);
    console.log('    top: '+h.sort((a,b)=>b.impressions-a.impressions).slice(0,4).map(r=>`${r.keys[0]} ${r.impressions}/${r.clicks}/${r.position.toFixed(1)}`).join('; '));
  }
}
