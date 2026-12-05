const bar=()=>{E('setRace(true);renderDist()');const b=w.document.getElementById('shift-bar');return b.hidden?'hidden':b.getAttribute('aria-label').replace(/ \d+ Grad/,'');};
function rep(name,fn,N=40){let c={};for(let i=0;i<N;i++){seed=3000+i*541;rnd();rnd();const r=fn(i);c[r]=(c[r]||0)+1;}out(name+' '+JSON.stringify(c));}
// wind from 000: course 0..180 = port tack
for(const [h,a] of [[145,-100],[160,-115],[180,-135]]) for(const sh of [10,-10]) rep(`rounding ${h}->045, then shift ${sh} (port, truth ${sh>0?'Header':'Lift'}):`,()=>{boat(h,5);hold(30);turn(a,8,.35);hold(30);B.h=45+sh;hold(20);return B.s.side+'/'+bar();});
rep('gybe 135->225 (truth stbd):',()=>{boat(135,5);hold(30);turn(90,7,.35);hold(30);return B.s.side});
const det=(kn,loss,o)=>()=>{boat(315,kn,o);hold(30);turn(90,8,loss);hold(30);return B.log.some(e=>e.type==='det')?'det':'no'};
const Z={wave:0,wkn:0,pos:0,dsp:0,dhd:0};
for(const kn of [3,5]) for(const l of [0,.2]){rep(`${kn}kn loss${l*100} noise-free`,det(kn,l,Z),100);rep(`${kn}kn loss${l*100} doppler-noise only`,det(kn,l,{...Z,dsp:.2,dhd:4}),100);}
for(const hz of [.7,.8,.9,1]) rep('hz '+hz,det(5,.45,{hz}));
for(const wv of [0,3,6]) {let c={};let n=0;for(let i=0;i<40;i++){seed=77+i*313;rnd();boat(315,5,{wave:wv});hold(30);turn(90,8,.45);hold(30);for(let j=0;j<60;j++){hold(1);const k=bar();c[k]=(c[k]||0)+1;n++;}}out(`steady wave ${wv}: ${JSON.stringify(c)}`);}
rep('720 with port ref held: det count / final',()=>{boat(315,5);hold(30);turn(90,8,.45);hold(30);const n=B.log.filter(e=>e.type==='det').length;turn(720,30,.5,{over:0});hold(30);return `newdet=${B.log.filter(e=>e.type==='det').length-n} side=${B.s.side} ref=${B.s.ref===null?null:Math.abs(ad(B.s.ref,45))<8?'orig':'other'}`});
