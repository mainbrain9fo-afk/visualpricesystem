(function(){
function zonesFor(arr,pr){const A=atr(arr),pv=pivots(arr.slice(-400),4).sort((x,y)=>x.p-y.p);let cl=[];
 for(const q of pv){const c=cl[cl.length-1];if(c&&q.p-c.hi<=A*.6){c.hi=q.p;c.n++;c.last=Math.max(c.last,q.t);c.sum+=q.p}else cl.push({lo:q.p,hi:q.p,n:1,last:q.t,sum:q.p})}
 cl=cl.map(c=>{const m=c.sum/c.n,w=Math.min(Math.max(c.hi-c.lo,A*.35),A*1.6);return {lo:m-w/2,hi:m+w/2,mid:m,n:c.n,last:c.last}}).filter(z=>Math.abs(z.mid-pr)/pr<.04);
 cl.sort((x,y)=>(y.n+(y.last/1e10))-(x.n+(x.last/1e10)));const keep=[];for(const z of cl){if(keep.every(k=>Math.abs(k.mid-z.mid)>A*1.2))keep.push(z);if(keep.length>=6)break}return keep}
function run(){const a15=S.c15.slice(0,-1),a5=S.c5.slice(0,-1);if(a15.length<120||a5.length<60)return null;
 const t5=a5[0].t,res=[],watch=[];const biasAt=(arr,t)=>bias(arr.filter(c=>c.t<=t));
 for(let i=80;i<a15.length;i++){const k=a15[i],prev=a15[i-1],zs=zonesFor(a15.slice(0,i+1),k.c),A=atr(a15.slice(0,i+1));
  for(const z of zs){const upB=k.c>z.hi&&prev.c<=z.hi,dnB=k.c<z.lo&&prev.c>=z.lo;if((upB||dnB)&&!watch.find(w=>Math.abs(w.z.mid-z.mid)<A*.5&&w.type==='Breakout'))watch.push({z,dir:upB?1:-1,type:'Breakout',t:k.t,age:0,fired:false})}
  for(const w of watch){if(w.type==='Breakout'&&w.t<k.t&&k.t>=w.t+900){const z=w.z;if(Math.min(k.o,k.c)>=z.lo&&Math.max(k.o,k.c)<=z.hi){w.type='Failed breakout';w.dir*=-1;w.t=k.t;w.age=0}}w.age++}
  for(const w of watch){if(w.fired||w.age>20||k.t+900<t5)continue;const z=w.z;
   for(const c of a5){if(c.t<k.t+900||c.t>=k.t+1800)continue;const body=Math.abs(c.c-c.o),uw=c.h-Math.max(c.o,c.c),lw=Math.min(c.o,c.c)-c.l;let ok=false;
    if(w.type==='Breakout'){ok=w.dir===1?(c.l<=z.hi*1.0004&&c.c>z.hi&&c.c>c.o&&lw>=body*.7):(c.h>=z.lo*.9996&&c.c<z.lo&&c.c<c.o&&uw>=body*.7)}
    else{ok=w.dir===-1?(c.h>=z.lo&&c.c<c.o&&c.c<z.hi&&uw>=body*.7):(c.l<=z.hi&&c.c>c.o&&c.c>z.lo&&lw>=body*.7)}
    if(!ok)continue;w.fired=true;const ct=c.t+300,long=w.dir===1,stop=long?Math.min(c.l,z.lo)-A*.1:Math.max(c.h,z.hi)+A*.1,R=Math.abs(c.c-stop);if(!R)break;
    const other=zs.filter(q=>long?q.lo>c.c:q.hi<c.c).sort((x,y)=>long?x.lo-y.lo:y.hi-x.hi)[0],tgt=other?(long?other.lo:other.hi):(long?c.c+2*R:c.c-2*R);
    const want=long?'up':'down',b4=biasAt(S.c4h,ct),b1=biasAt(S.c1d,ct),al=b4===want&&b1===want;
    let out='timeout',r=0,last=c.c;for(const d of a5){if(d.t<=c.t)continue;last=d.c;const hs=long?d.l<=stop:d.h>=stop,ht=long?d.h>=tgt:d.l<=tgt;if(hs){out='loss';r=-1;break}if(ht){out='win';r=Math.abs(tgt-c.c)/R;break}if(d.t-c.t>86400)break}
    if(out==='timeout')r=(long?last-c.c:c.c-last)/R;res.push({type:w.type,side:long?'long':'short',out,r,al,t:ct});break}}
  }return res}
function stats(rs){const n=rs.length,w=rs.filter(x=>x.out==='win').length,l=rs.filter(x=>x.out==='loss').length,avg=n?rs.reduce((s,x)=>s+x.r,0)/n:0;return {n,w,l,avg}}
function show(rs){let ov=$('btov');if(!ov){ov=document.createElement('div');ov.id='btov';ov.style.cssText='position:fixed;inset:0;z-index:99;background:rgba(3,2,10,.92);color:#eee;padding:18px;overflow:auto;font:13px/1.5 sans-serif';document.body.appendChild(ov)}
 const row=(nm,x)=>'<tr><td>'+nm+'</td><td>'+x.n+'</td><td>'+x.w+'/'+x.l+'</td><td>'+x.avg.toFixed(2)+'R</td></tr>';
 let h='<h2>Setup check on recent history</h2>';
 if(!rs){h+='<p>Not enough history loaded yet. Wait for live mode, then retry.</p>'}
 else{const A=stats(rs);h+='<table cellpadding=6 style=border-collapse:collapse><tr><th align=left>Group</th><th>Setups</th><th>Win/Loss</th><th>Avg R</th></tr>'+row('All',A)+row('Breakout retests',stats(rs.filter(x=>x.type==='Breakout')))+row('Failed breakouts',stats(rs.filter(x=>x.type!=='Breakout')))+row('1D+4H aligned',stats(rs.filter(x=>x.al)))+row('Not aligned',stats(rs.filter(x=>!x.al)))+'</table>';
  h+='<p style=color:#aab>Covers about the last '+Math.round(S.c5.length*5/60)+' hours of 5m data. Small sample, structure rules only: no delta or volume filter (older delta is estimated). Stops/targets use the same rules as live signals; no fees or slippage. Use as a sanity check, not proof.</p>'}
 h+='<button id=btx style=padding:8px;margin-top:10px>Close</button>';ov.innerHTML=h;ov.style.display='block';$('btx').onclick=()=>{ov.style.display='none'}}
const b=document.createElement('button');b.id='bt';b.textContent='🧪';b.title='Check the setup rules on recent history';b.onclick=()=>{let r=null;try{r=run()}catch(e){r=null}show(r)};
const hd=document.querySelector('header');if(hd)hd.appendChild(b);
window.__bt=run;
})();
