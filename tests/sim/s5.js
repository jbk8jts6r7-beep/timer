const B0=boat;
let LINE=true;
boat=function(h,kn,o){B0(h,kn,o); if(LINE){const p=JSON.stringify({lat:LAT,lng:LNG-0.001}),q=JSON.stringify({lat:LAT,lng:LNG+0.001});E(`gps.ptPin=${p};gps.ptBoat=${q}`);}else E('gps.ptPin=null;gps.ptBoat=null');};
const st=()=>E('({ref:tack.ref,side:tack.side,down:tack.down})');
const disp=()=>{E('setRace(true);renderDist()');const d=w.document,b=d.getElementById('shift-bar'),f=d.getElementById('shift-fill');if(b.hidden)return 'hidden';if(!f.className)return 'mid';return (f.className==='lift'?'green':'red')+(f.style.left==='50%'?'-R':'-L');};
const seeded=(i,k)=>{seed=(k||4000)+i*613;rnd();rnd();};
const tally=a=>{const c={};a.forEach(x=>c[x]=(c[x]||0)+1);return JSON.stringify(c);};
const truth=s=>s.ref===null?'noref':(()=>{const c=B.h;const port=ad(c,0)>0;const down=Math.abs(ad(c,0))>90;return s.side===(port?'port':'stbd')&&s.down===down&&Math.abs(ad(s.ref,c))<10?'ok':'WRONG';})();
function gybe(ang,kn,D,loss,o={},dir=1){boat(180-dir*ang/2,kn,o);hold(30);turn(ang*dir,D,loss,{over:5,rec:8});hold(30);}
function G(name,args,N=30){let det=0;const r=[];for(let i=0;i<N;i++){seeded(i);gybe(...args,i%2?1:-1);if(B.log.some(e=>e.type==='det'))det++;r.push(truth(st()));}out(`${name}: det ${det}/${N} ${tally(r)}`);}
const SEC=window.SEC;
if(SEC==='g'){
 for(const ang of [30,35,40,50,60,70,90,110]) G(`gybe ${ang} 5kn D6 loss10`,[ang,5,6,.1]);
 for(const ang of [40,60,90]) for(const kn of [3,8]) G(`gybe ${ang} ${kn}kn`,[ang,kn,6,.1]);
 for(const D of [3,10,12]) G(`gybe 60 D${D}`,[60,5,D,.1]);
 G('gybe 60 loss0 waves10',[60,5,6,0,{wave:10,wkn:.5}]);G('gybe 60 loss35',[60,5,6,.35]);
}
if(SEC==='f'){
 // false gybes: deep running, no gybe
 for(const h of [180,172,165,155]) for(const wv of [6,10,15,20]) for(const per of [6,12]){let det=0,lost=0,wr=[],N=20;for(let i=0;i<N;i++){seeded(i,800);boat(h,5,{wave:wv,per});hold(300);if(B.log.some(e=>e.type==='det'))det++;wr.push(truth(st()));}
   if(det||wv===6) out(`run hdg${h} wave±${wv} per${per}s 5min: any det ${det}/${N} final ${tally(wr)}`);}
 // ref held on a deep run
 for(const h of [165,170]) for(const wv of [6,10,15]){const r=[];let nd=0;for(let i=0;i<30;i++){seeded(i,900);gybe(2*(180-h),5,6,.1,{wave:wv},1);const had=st().ref!==null;if(!had){r.push('no-initial');continue}const n=B.log.length;hold(180);if(B.log.slice(n).some(e=>e.type==='det'))nd++;r.push(truth(st()));}out(`after gybe, hold ${360-h} 3min wave±${wv}: redetected ${nd} ${tally(r)}`);}
 // slow wander across dead downwind
 const r=[];for(let i=0;i<30;i++){seeded(i,950);boat(160,5);hold(30);turn(40,40,0,{over:0});hold(30);r.push(st().ref===null?'noref':'ref');}out('slow 40deg gybe over 40s '+tally(r));
 // surfing: S-turns around 180 amplitude
 for(const a of [15,20,25]){let det=0,ref=0;for(let i=0;i<30;i++){seeded(i,990);boat(180,5);hold(20);for(let k=0;k<6;k++){turn(a,3,0,{over:0,rec:1});hold(3);turn(-a,3,0,{over:0,rec:1});hold(3);} /* offset */ det+=B.log.some(e=>e.type==='det')?1:0;ref+=st().ref!==null?1:0;}out(`S-turns 180..${180+a}: det ${det}/30 ref ${ref}/30`);}
 for(const a of [30,40]){let det=0,ref=0;for(let i=0;i<30;i++){seeded(i,991);boat(180-a/2,5);hold(20);for(let k=0;k<6;k++){turn(a,3,0,{over:0,rec:1});hold(2);turn(-a,3,0,{over:0,rec:1});hold(2);}det+=B.log.some(e=>e.type==='det')?1:0;ref+=st().ref!==null?1:0;}out(`surf weave ±${a/2} around 180 (6 cycles ~11s): det ${det}/30 ref at end ${ref}/30`);}
}
if(SEC==='r'){
 const up=()=>{boat(315,5);hold(30);turn(90,8,.45);hold(30);};
 const dn=()=>{gybe(60,5,6,.1,{},1);}; // ends 210 stbd
 const run=(name,pre,fn,N=30)=>{const r=[],b=[];for(let i=0;i<N;i++){seeded(i,1200);pre();const had=st().ref;if(had===null){r.push('no-initial');continue}fn();const s=st();r.push(s.ref===null?'cleared':Math.abs(ad(s.ref,had))<.01?'OLD kept':`new ${s.down?'down':'up'} ${s.side}`);b.push(disp());}out(`${name}: ${tally(r)} bar ${tally(b)}`);};
 const to=(tgt,D,loss=0)=>()=>{turn(ad(tgt,B.h),D,loss,{over:0});hold(30);};
 for(const t of [95,105,115,135,160,200]) run(`windward: 045 -> ${t}`,up,to(t,8,-.1));
 for(const t of [100,85,75,45,315]) run(`leeward: 210 -> ${t}`,dn,to(t,9,.3));
 for(const wv of [6,15,20]) run(`beat 10min wave±${wv}`,()=>{boat(315,5,{wave:wv,wkn:.4});hold(30);turn(90,8,.45);hold(30);},()=>hold(600));
 run('pinch to 015 for 60s',up,to(15,4,.35));run('luff to 000 and back',up,()=>{turn(-45,4,.5,{over:0,rec:1});turn(45,4,0,{over:0});hold(30);});
 run('foot off to 075',up,to(75,4));
 run('beat->reach 045->090 ',up,to(90,6));
 run('run->reach 210->265',dn,to(265,6));
 for(const [a,c] of [[100,150],[110,175],[120,200],[150,210],[140,220]]){let det=0;const r=[];for(let i=0;i<30;i++){seeded(i,1300);boat(a,5);hold(30);turn(c-a,6,0,{over:0});hold(30);det+=B.log.some(e=>e.type==='det')?1:0;r.push(st().ref===null?'noref':st().down?'down-'+st().side:'up-'+st().side);}out(`bear-away no ref ${a}->${c}: det ${det}/30 ${tally(r)}`);}
 run('tack then bear away to run at t=12s',()=>{boat(315,5);hold(30);turn(90,8,.45);hold(30);},()=>{turn(-90,8,.45,{rec:4});turn(-135,6,0,{over:0});hold(30);});
}
if(SEC==='c'){
 for(const [lbl,base,mark] of [['up port',45,0],['up stbd',315,0],['down port',150,180],['down stbd',210,180]]) for(const sh of [12,-12]){const r=[];for(let i=0;i<40;i++){seeded(i,1500);
   if(mark===0){boat((360-base)%360,5);hold(30);turn(ad(base,B.h),8,.45);}else{boat((360-base)%360,5);hold(30);turn(ad(base,B.h),6,.1,{over:5});}hold(30);B.h=(base+sh+360)%360;hold(20);r.push(st().ref===null?'noref':disp());}
   const good=Math.abs(ad(base+sh,mark))<Math.abs(ad(base,mark));out(`${lbl} shift ${sh}: expect ${good?'green':'red'}-${sh>0?'R':'L'} got ${tally(r)}`);}
 // wind not square to line
 for(const off of [-20,-10,10,20]) for(const ang of [40,60]){const r=[];for(let i=0;i<30;i++){seeded(i,1600);boat(180+off-ang/2,5);hold(30);turn(ang,6,.1,{over:5});hold(30);const s=st();r.push(s.ref===null?'noref':s.down&&s.side==='stbd'?'ok':'WRONG');}out(`wind ${off} off line, gybe ${ang}: ${tally(r)}`);}
}
if(SEC==='t'){
 for(const line of [false,true]){LINE=line;out('--- line '+line);
  for(const [kn,ang,loss] of [[5,90,.45],[3,90,.45],[7,90,.35],[5,75,.45],[5,100,.45],[5,110,.45],[3,100,.35]]){let det=0;const r=[];for(let i=0;i<60;i++){seeded(i,1700);const dir=i%2?1:-1;boat((360-dir*ang/2)%360,kn);hold(30);turn(ang*dir,8,loss);hold(30);det+=B.log.some(e=>e.type==='det')?1:0;r.push(truth(st()));}out(`tack ${kn}kn ${ang} loss${loss*100}: det ${det}/60 ${tally(r)}`);}}
}
for(const h of [195,205,215]) for(const [wv,per] of [[6,12],[10,12],[15,12],[20,12],[15,6]]){const r=[];let nd=0,first=[];for(let i=0;i<30;i++){seeded(i,2100);gybe(60,5,6,.1,{},1);B.h=h;B.o.wave=0;hold(5);if(st().ref===null)continue;B.o.wave=wv;B.o.per=per;const n=B.log.length;hold(180);if(B.log.slice(n).some(e=>e.type==='det'))nd++;r.push(truth(st())==='noref'?'lost':'kept/renewed');}out(`ref held, run ${h} wave±${wv} per${per} 3min: false det ${nd}/30 ${tally(r)}`);}
for(const a of [20,30]){const r=[];for(let i=0;i<30;i++){seeded(i,2200);gybe(60,5,6,.1,{},1);if(st().ref===null)continue;B.h=195;hold(5);turn(-a,3,0,{over:0,rec:1});hold(3);turn(a,3,0,{over:0,rec:1});hold(40);r.push(st().ref===null?'lost':'ref '+(Math.round(st().ref/5)*5)+' '+st().side+(st().down?' down':' up'));}out(`one weave 195->${195-a}->195 with ref held: ${tally(r)}`);}
