function many(name,fn,N=200){let det=0,ref=0,meas=[],bef=[];for(let i=0;i<N;i++){seed=9000+i*977;rnd();rnd();const {h,tg}=fn(i);const d=B.log.filter(e=>e.type==='det');if(d.length){det++;bef.push(Math.abs(ad(d[0].before,h)));}if(B.s.ref!==null){ref++;meas.push(Math.abs(ad(B.s.ref,d[d.length-1].before)));}}
 const m=a=>{a.sort((x,y)=>x-y);return a.length?`${a[a.length>>1].toFixed(0)} (max ${a[a.length-1].toFixed(0)})`:'-'};
 out(`${name}: det ${(100*det/N).toFixed(0)}% ref ${(100*ref/N).toFixed(0)}% | accepted turn med ${m(meas)} | before err med ${m(bef)}`);}
const run1=(h,ang,D,loss,kn=5,o={},t={})=>{boat(h,kn,o);hold(30);turn(ang,D,loss,t);hold(30);return{h,tg:(h+ang+360)%360};};
out('--- big turns, loss35 (should all be rejected)');
for(const a of [115,120,135,150,180]) for(const D of [6,8,10]) many(`turn ${a} D${D}`,()=>run1(180,-a,D,.35));
out('--- speed threshold, 90° D8 (true loss below 30 should not detect)');
for(const wave of [[0,0],[6,.25],[10,.5]]) for(const l of [0,.1,.15,.2,.25,.3]) many(`wave ${wave} loss ${l*100}`,()=>run1(315,90,8,l,5,{wave:wave[0],wkn:wave[1]}));
out('--- 3 kn');
for(const l of [0,.15]) many(`3kn loss ${l*100}`,()=>run1(315,90,8,l,3));
out('--- steady after tack, no shift: share of 1s samples');
let c={},n=0;for(let i=0;i<40;i++){seed=77+i*313;rnd();run1(315,90,8,.45);for(let j=0;j<60;j++){hold(1);E('setRace(true);renderDist()');const b=w.document.getElementById('shift-bar');const k=b.hidden?'hidden':b.getAttribute('aria-label').replace(/ \d+ Grad/,'');c[k]=(c[k]||0)+1;n++;}}
out(JSON.stringify(c)+' of '+n);
