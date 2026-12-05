const N=40;
function sc(name,fn){let c={det:0,ref:0,wrong:0,bar:{}},ex=[];for(let i=0;i<N;i++){seed=5000+i*131;rnd();rnd();const r=fn(i);if(B.log.some(e=>e.type==='det'))c.det++;if(B.s.ref!==null)c.ref++;if(r){c.bar[r]=(c.bar[r]||0)+1;}}
 out(`${name}: det ${c.det}/${N}, ref at end ${c.ref}/${N} ${JSON.stringify(c.bar)}`);}
const preRef=()=>{boat(315,5);hold(30);turn(90,8,.45);hold(30);}; // port, 045
const info=()=>`side=${B.s.side}`;
const bar=()=>{E('setRace(true);renderDist()');const b=w.document.getElementById('shift-bar');return b.hidden?'hidden':b.getAttribute('aria-label').replace(/ \d+ Grad/,'');};
sc('steady 10 min, waves ±12, 3kn',()=>{boat(0,3,{wave:12,wkn:.6});hold(600);});
sc('windward bear-away 100° speed +15%',()=>{boat(45,5);hold(30);turn(100,7,-.15,{over:3});hold(30);return B.s.side});
sc('gybe 90° loss 35% (right turn)',()=>{boat(135,5);hold(30);turn(90,7,.35);hold(30);return B.s.side});
sc('gybe 70° loss 15%',()=>{boat(145,5);hold(30);turn(70,6,.15);hold(30);});
sc('leeward rounding 135° loss35',()=>{boat(180,5);hold(30);turn(-135,10,.35);hold(30);return B.s.side});
sc('leeward rounding 115° loss35',()=>{boat(160,5);hold(30);turn(-115,9,.35);hold(30);return B.s.side});
sc('leeward rounding 100° loss35 (broad reach->beat)',()=>{boat(145,5);hold(30);turn(-100,8,.35);hold(30);return B.s.side});
for(const ang of [360,720]) for(const D of [12,18,25]) sc(`circle ${ang}° in ${D}s loss50`,()=>{boat(315,5);hold(30);turn(ang,D*ang/360,.5,{over:0});hold(30);return B.s.side});
sc('720 penalty with ref held (before: port ref)',()=>{preRef();turn(720,30,.5,{over:0});hold(5);turn(0,1,0);hold(30);return B.s.side+' '+bar()});
sc('stop 20s then bear away 90°',()=>{boat(0,4);hold(30);for(let k=4;k>0;k-=.1){B.kn=k;step(0,k);}for(let i=0;i<200;i++)step(rnd()*0,0.3);for(let i=0;i<=100;i++){B.h=90*sm(i/50);step(B.h,4*i/100);}B.kn=4;hold(30);return B.s.side});
sc('luff head-to-wind and fall back (aborted tack)',()=>{preRef();const h=B.h;turn(-40,4,.5,{over:0,rec:1});turn(40,4,0,{over:0});hold(30);return B.s.ref===null?'ref lost':'ref kept '+bar()});
sc('tack then bear away 30° at t=12s (during measure)',()=>{boat(315,5);hold(30);turn(90,7,.45,{rec:5});turn(30,3,0,{over:0,rec:1});hold(30);return B.s.ref===null?'no ref':'refErr~'+Math.round(ad(B.s.ref,45)/5)*5});
sc('double tack 10s apart',()=>{boat(315,5);hold(30);turn(90,7,.45,{rec:3});turn(-90,7,.45);hold(30);return B.s.ref===null?'no ref':B.s.side+' refErr '+Math.round(ad(B.s.ref,315)/5)*5});
for(const g of [[2,6],[2,7.5],[3,11]]) sc(`gap ${g[1]-g[0]}s during tack`,()=>{preRef();turn(-90,8,.45,{gap:g});hold(30);return B.s.ref===null?'no ref':B.s.side+' ref '+Math.round(ad(B.s.ref,0)/45)*45+' '+bar()});
sc('gap 7s during wait phase',()=>{boat(315,5);hold(30);turn(90,8,.45,{rec:20,gap:[14,21]});hold(30);return B.s.ref===null?'no ref':'ref ok'});
sc('slow tack 3kn loss55 (goes below 1.5kn)',()=>{boat(315,3);hold(30);turn(90,10,.8,{rec:15});hold(30);return B.s.side});
// sign with wind shifts: TWA 42, wind 0
for(const port of [true,false]) for(const shift of [10,-10]) sc(`wind shift ${shift} on ${port?'port':'stbd'} tack`,()=>{
 const tgt=port?42:318, from=port?318:42;boat(from,5);hold(30);turn(ad(tgt,from),8,.45);hold(30);B.h=(tgt+shift+360)%360;hold(20);
 // heading toward wind-from direction moved with wind => closer to mark at 0 deg is lift
 const lift=Math.abs(ad(tgt+shift,0))<Math.abs(ad(tgt,0));return `expect ${lift?'Lift':'Header'} got ${bar()}`;});
