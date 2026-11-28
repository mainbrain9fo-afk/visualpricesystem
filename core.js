const $=id=>document.getElementById(id), fmt=(n,d=0)=>n==null||isNaN(n)?"—":n.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
const S={price:0,open24:0,c5:[],c15:[],c4h:[],c1d:[],bids:new Map(),asks:new Map(),trades:[],heat:[],zones:[],liq:[],watch:[],signals:[],manual:[],mode:'CONNECTING',lastTrade:0,fuel:null,firstTrade:0};
try{S.manual=JSON.parse(localStorage.mz||'[]')}catch(e){}
const TF={5:300,15:900};
const atr=a=>{const x=a.slice(-14);return x.reduce((s,c)=>s+(c.h-c.l),0)/Math.max(1,x.length)};
function mk(t,p){return {t,o:p,h:p,l:p,c:p,v:0,bv:0,sv:0}}
const dl=c=>c.bv-c.sv;
function seedRows(rows){return rows.map(r=>{const o=+r[1],h=+r[2],l=+r[3],c=+r[4],v=+r[6];const pos=h>l?(c-l)/(h-l):.5;const d=v*(2*pos-1)*.6;return {t:+r[0],o,h,l,c,v,bv:(v+d)/2,sv:(v-d)/2,est:true}})}
async function rest(i){const r=await fetch('https://api.kraken.com/0/public/OHLC?pair=XBTUSD&interval='+i);const j=await r.json();const k=Object.keys(j.result).find(k=>k!=='last');return seedRows(j.result[k])}
function synth(n,min,p0){let p=p0,t=Math.floor(Date.now()/1000/(min*60))*min*60-n*min*60,a=[];for(let i=0;i<n;i++){const o=p;let h=o,l=o,c=o;const dr=(Math.random()-.5)*.0015*Math.sqrt(min/15);for(let k=0;k<10;k++){c+=o*(dr/10+(Math.random()-.5)*.0012*Math.sqrt(min/15)/3);h=Math.max(h,c);l=Math.min(l,c)}p=c;const v=20+Math.random()*60,d=(Math.random()-.5)*v;a.push({t,o,h,l,c,v,bv:(v+d)/2,sv:(v-d)/2,est:true});t+=min*60}return a}
function onTrade(p,q,side,ts){
 S.price=p;S.lastTrade=Date.now();if(!S.firstTrade)S.firstTrade=Date.now();S.trades.push({p,q,side,ts});
 for(const m of [5,15]){const arr=S['c'+m],b=Math.floor(ts/TF[m])*TF[m];let k=arr[arr.length-1];
  if(!k||k.t<b){if(k)closed(m,k);k=mk(b,p);arr.push(k);if(arr.length>600)arr.shift()}
  if(k.t===b){if(k.est){k.est=false;k.bv=0;k.sv=0}k.h=Math.max(k.h,p);k.l=Math.min(k.l,p);k.c=p;k.v+=q;side==='buy'?k.bv+=q:k.sv+=q}}
 for(const[a,s]of [[S.c4h,14400],[S.c1d,86400]]){const k=a[a.length-1];if(k&&Math.floor(ts/s)*s===k.t){k.h=Math.max(k.h,p);k.l=Math.min(k.l,p);k.c=p}else if(k&&ts>k.t+s){a.push(mk(Math.floor(ts/s)*s,p))}}
 const cut=Date.now()/1000-900;while(S.trades.length&&S.trades[0].ts<cut)S.trades.shift()}
function pivots(a,k){const o=[];for(let i=k;i<a.length-k;i++){let H=true,L=true;for(let j=1;j<=k;j++){if(a[i].h<=a[i-j].h||a[i].h<=a[i+j].h)H=false;if(a[i].l>=a[i-j].l||a[i].l>=a[i+j].l)L=false}
 if(H)o.push({t:a[i].t,p:a[i].h,ty:'H'});if(L)o.push({t:a[i].t,p:a[i].l,ty:'L'})}return o}
function recompute(){
 const a=S.c15;if(a.length<30)return;const A=atr(a),pr=S.price||a[a.length-1].c;
 const pv=pivots(a.slice(-400),4).sort((x,y)=>x.p-y.p);let cl=[];
 for(const q of pv){const c=cl[cl.length-1];if(c&&q.p-c.hi<=A*.6){c.hi=q.p;c.n++;c.last=Math.max(c.last,q.t);c.sum+=q.p}else cl.push({lo:q.p,hi:q.p,n:1,last:q.t,sum:q.p})}
 cl=cl.map(c=>{const m=c.sum/c.n,w=Math.min(Math.max(c.hi-c.lo,A*.35),A*1.6);return {lo:m-w/2,hi:m+w/2,mid:m,n:c.n,last:c.last}}).filter(z=>Math.abs(z.mid-pr)/pr<.04);
 cl.sort((x,y)=>(y.n+(y.last/1e10))-(x.n+(x.last/1e10)));
 const keep=[];for(const z of cl){if(keep.every(k=>Math.abs(k.mid-z.mid)>A*1.2))keep.push(z);if(keep.length>=6)break}
 for(const m of S.manual)keep.push({lo:m-A*.3,hi:m+A*.3,mid:m,n:99,last:0,manual:true});
 S.zones=keep.sort((x,y)=>x.mid-y.mid);
 const d=a.slice(-96);S.liq=[{p:Math.max(...d.map(c=>c.h)),n:'24h HIGH'},{p:Math.min(...d.map(c=>c.l)),n:'24h LOW'}];
 const ph=a.slice(-192,-96);if(ph.length){S.liq.push({p:Math.max(...ph.map(c=>c.h)),n:'PRIOR HIGH'},{p:Math.min(...ph.map(c=>c.l)),n:'PRIOR LOW'})}}
const ema=(a,n)=>{let e=a[0];const k=2/(n+1);for(const x of a)e=x*k+e*(1-k);return e};
function bias(a){if(a.length<30)return 'range';const c=a.map(x=>x.c),e20=ema(c,20),e50=ema(c,50),l=c[c.length-1];return l>e20&&e20>e50?'up':l<e20&&e20<e50?'down':'range'}
function nearZones(){const p=S.price;let up=null,dn=null,inz=null;for(const z of S.zones){if(p>=z.lo&&p<=z.hi)inz=z;else if(z.lo>p&&(!up||z.lo<up.lo))up=z;else if(z.hi<p&&(!dn||z.hi>dn.hi))dn=z}return{up,dn,inz}}
function bookSum(lo,hi){let b=0,a=0;for(const[p,q]of S.bids)if(p>=lo&&p<=hi)b+=q;for(const[p,q]of S.asks)if(p>=lo&&p<=hi)a+=q;return{b,a}}
function cover(){let mn=Infinity,mx=0;for(const p of S.bids.keys())if(p<mn)mn=p;for(const p of S.asks.keys())if(p>mx)mx=p;return{mn,mx}}
function tape(sec){const cut=Date.now()/1000-sec;let b=0,s=0;for(const t of S.trades)if(t.ts>=cut)t.side==='buy'?b+=t.q:s+=t.q;return {d:(b-s)/((b+s)||1),v:b+s}}
function fuel(){if(!S.price)return;const t15=tape(900),t5=tape(300),span=S.firstTrade?(Date.now()-S.firstTrade)/60000:0;
 const bk=bookSum(S.price*.995,S.price*1.005),im=(bk.b-bk.a)/((bk.b+bk.a)||1);
 const sc=50+50*Math.max(-1,Math.min(1,.4*t15.d*2+.3*t5.d*2+.3*im));S.fuel={up:sc,dn:100-sc,d3:t15.d,cv:t5.d,im,span}}
function closed(m,k){
 if(S.mode==='CONNECTING')return;
 if(m===15){recompute();const a=S.c15,prev=a[a.length-2]||k,av=a.slice(-21,-1).reduce((s,c)=>s+c.v,0)/20;
  for(const z of S.zones){
   const upB=k.c>z.hi&&prev.c<=z.hi,dnB=k.c<z.lo&&prev.c>=z.lo;
   if((upB||dnB)&&!S.watch.find(w=>w.z.mid===z.mid&&w.st==='RETEST')){S.watch.push({z,dir:upB?1:-1,st:'RETEST',type:'Breakout',t:k.t,age:0,conf:!k.est&&(upB?dl(k)>0:dl(k)<0)&&k.v>av})}
   for(const w of S.watch){if(w.z.mid!==z.mid||w.st!=='RETEST'||w.t===k.t)continue;
    const inside=Math.min(k.o,k.c)>=z.lo&&Math.max(k.o,k.c)<=z.hi;
    if(inside){w.st='FAILED';w.type='Failed breakout';w.dir*=-1;w.t=k.t;w.age=0}}}
  S.watch.forEach(w=>w.age++);S.watch=S.watch.filter(w=>w.age<20)}
 if(m===5){const A=atr(S.c15),bi=bias(S.c4h),bd=bias(S.c1d);
  for(const w of S.watch){const z=w.z,body=Math.abs(k.c-k.o),uw=k.h-Math.max(k.o,k.c),lw=Math.min(k.o,k.c)-k.l;let ok=false;
   if(w.type==='Breakout'){ok=w.dir===1?(k.l<=z.hi*1.0004&&k.c>z.hi&&k.c>k.o&&lw>=body*.7):(k.h>=z.lo*.9996&&k.c<z.lo&&k.c<k.o&&uw>=body*.7)}
   else{ok=w.dir===-1?(k.h>=z.lo&&k.c<k.o&&k.c<z.hi&&uw>=body*.7):(k.l<=z.hi&&k.c>k.o&&k.c>z.lo&&lw>=body*.7)}
   if(!ok||w.fired)continue;w.fired=true;w.st='SIGNAL';
   const side=w.dir===1?'long':'short',want=w.dir===1?'up':'down';
   const aligned=bi===want&&bd===want,conf=bi!==bd,against=bi===(w.dir===1?'down':'up')&&bd===(w.dir===1?'down':'up');
   let mode=aligned?'FULL SIZE':conf?'CONFLICT · reduced':against?(w.type==='Failed breakout'?'COUNTER-TREND · reduced':'AGAINST HTF · skip/reduce'):'NEUTRAL HTF · normal';
   const stop=w.dir===1?Math.min(k.l,z.lo)-A*.1:Math.max(k.h,z.hi)+A*.1,R=Math.abs(k.c-stop);
   const tgt=w.dir===1?((S.zones.filter(q=>q.lo>k.c).sort((x,y)=>x.lo-y.lo)[0]||{}).lo||k.c+2*R):((S.zones.filter(q=>q.hi<k.c).sort((x,y)=>y.hi-x.hi)[0]||{}).hi||k.c-2*R);
   const g={t:k.t,side,type:w.type,entry:k.c,stop,tgt,rr:Math.abs(tgt-k.c)/R,mode,conf:w.conf};S.signals.unshift(g);S.signals=S.signals.slice(0,12);
   $('en').value=k.c.toFixed(1);$('sl').value=stop.toFixed(1);$('sd').value=side;try{beep()}catch(e){}
   tg('🚨 BTC/USD '+side.toUpperCase()+' · '+w.type+'\nEntry '+fmt(k.c,1)+'\nStop '+fmt(stop,1)+'\nTarget '+fmt(tgt,1)+' ('+g.rr.toFixed(1)+'R)\n'+mode)}}}
function beep(){const c=new (window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator();o.connect(c.destination);o.frequency.value=880;o.start();o.stop(c.currentTime+.15)}
function tg(msg){let t,c;try{t=localStorage.tgt;c=localStorage.tgc}catch(e){}if(!t||!c)return;fetch('https://api.telegram.org/bot'+t+'/sendMessage?chat_id='+encodeURIComponent(c)+'&text='+encodeURIComponent(msg)).catch(()=>{})}
