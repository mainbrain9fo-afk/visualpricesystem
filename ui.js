const THEMES={
terminal:{bg:'#07090f',pn:'#0d1220',ln:'#1f2a44',tx:'#d8e2ff',mu:'#7d8db5',up:'#16e0a0',dn:'#ff4d6d',ac:'#4da3ff',am:'#ffb020',font:'ui-monospace,Menlo,Consolas,monospace',rad:'6px',glow:0,grid:0},
cinema:{bg:'#0a0620',pn:'rgba(22,14,52,.75)',ln:'#2c2160',tx:'#f1ecff',mu:'#9a8fd0',up:'#3dffb5',dn:'#ff3d81',ac:'#7af0ff',am:'#ffc15e',font:'Inter,Segoe UI,system-ui,sans-serif',rad:'18px',glow:22,grid:0},
blueprint:{bg:'#0a2a4a',pn:'#0c3358',ln:'#4f86bd',tx:'#ffffff',mu:'#b9d6f5',up:'#9dffd0',dn:'#ffb0b0',ac:'#ffffff',am:'#ffe08a',font:'ui-monospace,Menlo,Consolas,monospace',rad:'2px',glow:0,grid:1}};
const TN=['cinema','terminal','blueprint'];let P=THEMES.cinema,tn='cinema';
function applyTheme(n){tn=n;try{localStorage.th=n}catch(e){}P=THEMES[n];const r=document.documentElement.style;for(const k of ['bg','pn','ln','tx','mu','up','dn','ac','am','font','rad'])r.setProperty('--'+k,P[k]);document.body.style.background=n==='cinema'?'radial-gradient(1200px 700px at 30% 10%,#1a1040,#05030d)':'';$('th').textContent='🎨 '+n}
$('th').onclick=()=>applyTheme(TN[(TN.indexOf(tn)+1)%3]);let t0;try{t0=localStorage.th}catch(e){}applyTheme(THEMES[t0]?t0:'cinema');
let VOICE=false,lastKey='';$('vo').onclick=()=>{VOICE=!VOICE;$('vo').textContent=VOICE?'🔊':'🔈'};
const say=t=>{if(VOICE&&window.speechSynthesis)speechSynthesis.speak(new SpeechSynthesisUtterance(t))};
let WL=null;$('wl').onclick=async()=>{try{if(WL){await WL.release();WL=null;$('wl').classList.remove('on')}else{WL=await navigator.wakeLock.request('screen');$('wl').classList.add('on')}}catch(e){$('wl').textContent='☀✗'}};
$('hp').onclick=()=>{const d=$('help');d.open=!d.open;d.scrollIntoView({behavior:'smooth'})};
try{$('tgt').value=localStorage.tgt||'';$('tgc').value=localStorage.tgc||''}catch(e){}
$('tgs').onclick=()=>{try{localStorage.tgt=$('tgt').value.trim();localStorage.tgc=$('tgc').value.trim();$('tgm').textContent='Saved'}catch(e){$('tgm').textContent='Could not save'}};
$('tgx').onclick=()=>{$('tgs').click();tg('✅ Atlas test: alerts connected. BTC '+fmt(S.price,1));$('tgm').textContent='Test sent'};
function cv(id){const c=$(id),r=c.getBoundingClientRect(),d=devicePixelRatio||1;if(c.width!==Math.round(r.width*d)||c.height!==Math.round(r.height*d)){c.width=r.width*d;c.height=r.height*d}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,r.width,r.height);return{x,w:r.width,h:r.height}}
function glow(x,c,b){x.shadowColor=c;x.shadowBlur=P.glow?b:0}
const rgba=(hex,a)=>{if(hex[0]!=='#')return hex;const n=parseInt(hex.slice(1),16);return 'rgba('+(n>>16)+','+((n>>8)&255)+','+(n&255)+','+a+')'};
$('map').addEventListener('click',e=>{const m=S.mt;if(!m)return;const r=$('map').getBoundingClientRect(),y=e.clientY-r.top,xx=e.clientX-r.left;if(xx<m.L0||xx>m.R0)return;const p=m.hi-(y-m.T)/m.H*(m.hi-m.lo);
 const i=S.manual.findIndex(q=>Math.abs(q-p)<atr(S.c15)*.4);if(i>=0)S.manual.splice(i,1);else S.manual.push(Math.round(p));try{localStorage.mz=JSON.stringify(S.manual)}catch(e){}recompute()});
function scene(){const pr=S.price,n=nearZones(),f=S.fuel||{up:50,dn:50,d3:0,im:0,cv:0,span:0},A=atr(S.c15),b1=bias(S.c1d),b4=bias(S.c4h),al=b1===b4&&b1!=='range',conf=b1!==b4;
 const sg=S.signals[0],w=S.watch.slice().sort((a,b)=>b.t-a.t)[0],k5=S.c5[S.c5.length-1]||{};let o;
 const fmtD=(a,b)=>fmt(Math.abs(a-b))+' ('+(Math.abs(a/b-1)*100).toFixed(2)+'%)';
 const warm=f.span<5?' · warming '+f.span.toFixed(0)+'/5m':'';
 const lean=f.up>=f.dn?'up':'down',htfDir=b4===b1?b1:'mixed',agree=htfDir==='range'||htfDir==='mixed'?true:lean===htfDir;
 if(sg&&Date.now()/1000-sg.t<1500){const up=sg.side==='long';o={key:'ENTRY'+sg.t,title:(up?'LONG':'SHORT')+' entry window',sub:sg.type+' confirmed on 5m · '+sg.mode,c:up?P.up:P.dn,checks:[['Entry '+fmt(sg.entry,1),1],['Stop '+fmt(sg.stop,1),1],['Target '+fmt(sg.tgt,1)+' · '+sg.rr.toFixed(1)+'R',1],['HTF: '+sg.mode,sg.mode.startsWith('FULL')]]}}
 else if(w){const z=w.z,edge=w.dir===1?(w.type==='Breakout'?z.hi:z.lo):(w.type==='Breakout'?z.lo:z.hi),near=Math.abs(pr-edge)<A*.5,sd=w.dir===1?1:-1,wk=sd===1?(k5.l!=null&&Math.min(k5.o,k5.c)-k5.l>Math.abs(k5.c-k5.o)*.7):(k5.h!=null&&k5.h-Math.max(k5.o,k5.c)>Math.abs(k5.c-k5.o)*.7);
  const flow=sd===1?f.d3>0:f.d3<0,want=sd===1?'up':'down',htf=b4===want&&b1===want;
  if(w.type==='Breakout')o={key:'RT'+w.t,title:'Breakout '+(sd===1?'up':'down')+' — wait for the retest',sub:'Zone '+fmt(z.lo)+'–'+fmt(z.hi)+' flipped. Drop to 5m.',c:P.ac,checks:[['15m body closed beyond zone',1],['Volume + delta confirmed it',w.conf],['Price back at zone edge ('+fmt(edge)+')',near],['5m rejection wick forming',near&&wk],['Tape supports '+(sd===1?'buyers':'sellers'),flow],['HTF aligned',htf]]};
  else o={key:'FR'+w.t,title:'Failed breakout — hunting '+(sd===1?'long':'short'),sub:'Price re-entered '+fmt(z.lo)+'–'+fmt(z.hi)+'. Need 5m rejection.',c:P.am,checks:[['Break failed: 15m closed back inside',1],['Retesting zone from inside',near||(pr>=z.lo&&pr<=z.hi)],['5m rejection wick',wk],['Tape flipped to '+(sd===1?'buyers':'sellers'),flow],['HTF: '+(htf?'aligned':conf?'conflict — reduce size':'counter-trend — reduce size'),htf]]}}
 else if(n.inz){const z=n.inz,bk=bookSum(z.lo,z.hi);o={key:'DZ'+(z.mid|0),title:'Inside a decision zone',sub:fmt(z.lo)+'–'+fmt(z.hi)+(z.manual?' · your zone':' · '+z.n+' touches')+'. Wait for a 15m body close out, or a rejection.',c:P.am,checks:[['Resting size in zone '+fmt(bk.b+bk.a,1)+' BTC',1],['Tape delta 15m '+(f.d3*100).toFixed(1)+'%'+warm,Math.abs(f.d3)>.05],['Book imbalance '+(f.im*100).toFixed(1)+'%',Math.abs(f.im)>.1],['HTF '+(al?'aligned '+b1:'conflict'),al]]}}
 else{const tgt=f.up>=f.dn?n.up:n.dn;o={key:'TR',title:'Between zones — open air',sub:(n.dn?fmtD(pr,n.dn.hi)+' above support':'')+(n.dn&&n.up?'  ·  ':'')+(n.up?fmtD(n.up.lo,pr)+' below resistance':''),c:P.ac,checks:[['Leaning '+lean+' · fuel '+Math.max(f.up,f.dn).toFixed(0)+'%',Math.abs(f.up-50)>8],['Fuel vs HTF '+htfDir+': '+(agree?'with trend':'counter-trend bounce — caution'),agree],['Tape delta 15m '+(f.d3*100).toFixed(1)+'%'+warm,Math.abs(f.d3)>.05],['Next zone '+(tgt?fmt(tgt.mid):'—'),!!tgt]]}}
 o.conf=conf;o.al=al;o.w=w;o.n=n;o.f=f;o.A=A;return o}
function drawMap(sc){const{x,w,h}=cv('map'),pr=S.price,f=sc.f,n=sc.n,A=sc.A,nar=w<560,T=nar?34:44,B=14,H=h-T-B,G=nar?40:100,L0=G,R0=w-G,CW=R0-L0,fs=nar?10:11;
 let hi=pr*1.006,lo=pr*.994;if(n.up)hi=Math.max(hi,n.up.hi+(n.up.hi-pr)*.2);if(n.dn)lo=Math.min(lo,n.dn.lo-(pr-n.dn.lo)*.2);if(n.inz){hi=Math.max(hi,n.inz.hi+A*3);lo=Math.min(lo,n.inz.lo-A*3)}
 if(sc.w){hi=Math.max(hi,sc.w.z.hi+A*3);lo=Math.min(lo,sc.w.z.lo-A*3)}
 S.vr=S.vr||{hi,lo};S.vr.hi+=(hi-S.vr.hi)*.06;S.vr.lo+=(lo-S.vr.lo)*.06;hi=S.vr.hi;lo=S.vr.lo;const Y=p=>T+(hi-p)/(hi-lo)*H,cvr=cover();S.mt={hi,lo,T,H,L0,R0};
 if(P.grid){x.strokeStyle='rgba(160,200,255,.07)';for(let i=0;i<w;i+=24){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let j=0;j<h;j+=24){x.beginPath();x.moveTo(0,j);x.lineTo(w,j);x.stroke()}}
 x.font='9px '+P.font;x.fillStyle=rgba(P.mu,.9);x.textAlign='right';x.strokeStyle=rgba(P.ln,.4);
 const tk=(hi-lo)/7;for(let i=0;i<=7;i++){const p=lo+tk*i,y=Y(p);x.beginPath();x.moveTo(L0,y);x.lineTo(R0,y);x.stroke();x.fillText(fmt(p),R0-3,y-2)}x.textAlign='left';
 const nb=56,bs=(hi-lo)/nb,vb=new Array(nb).fill(0),vs=new Array(nb).fill(0),bb=new Array(nb).fill(0),ba=new Array(nb).fill(0),ix=p=>Math.floor((p-lo)/bs);
 for(const t of S.trades){const i=ix(t.p);if(i>=0&&i<nb)(t.side==='buy'?vb:vs)[i]+=t.q}for(const[p,q]of S.bids){const i=ix(p);if(i>=0&&i<nb)bb[i]+=q}for(const[p,q]of S.asks){const i=ix(p);if(i>=0&&i<nb)ba[i]+=q}
 const mv=Math.max(.01,...vb.map((v,i)=>v+vs[i])),mbk=Math.max(.01,...bb,...ba),gw=G-8;
 for(let i=0;i<nb;i++){const y=Y(lo+(i+1)*bs),hh=Math.max(1,H/nb-1);x.fillStyle=rgba(P.up,.75);x.fillRect(L0-4-vb[i]/mv*gw,y,vb[i]/mv*gw,hh/2+.5);x.fillStyle=rgba(P.dn,.75);x.fillRect(L0-4-vs[i]/mv*gw,y+hh/2,vs[i]/mv*gw,hh/2+.5);
  x.fillStyle=rgba(P.up,.7);x.fillRect(R0+4,y,bb[i]/mbk*gw,hh);x.fillStyle=rgba(P.dn,.7);x.fillRect(R0+4,y,ba[i]/mbk*gw,hh)}
 x.fillStyle=P.mu;x.font='8px '+P.font;x.fillText('TRADES',2,T-8);x.fillText('BOOK',R0+4,T-8);
 const nowS=Date.now()/1000,c15=900-nowS%900,c5=300-nowS%300,mm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');x.textAlign='right';x.fillStyle=P.tx;x.font='bold 10px '+P.font;x.fillText('15m '+mm(c15)+' · 5m '+mm(c5),w-4,12);x.textAlign='left';
 const ox=L0+CW*.7,oy=Y(pr),m=S.heat.length,sp=3;
 let mx=1;for(const s of S.heat)for(const[,q]of s.l)mx=Math.max(mx,q);
 S.heat.forEach((s,i)=>{const px=ox-(m-1-i)*sp;if(px<L0)return;for(const[p,q]of s.l){if(p<lo||p>hi)continue;const a=Math.min(1,Math.log1p(q)/Math.log1p(mx));if(a<.7)continue;x.fillStyle=rgba(P.am,a*.14);x.fillRect(px,Y(p+10),sp+.5,Math.max(2,10/(hi-lo)*H))}});
 const mxw=Math.max(.01,...S.zones.map(z=>{const b=bookSum(z.lo,z.hi);return b.a+b.b}));
 for(const z of S.zones){if(z.hi<lo||z.lo>hi)continue;const inz=pr>=z.lo&&pr<=z.hi,res=z.mid>pr,c=inz?P.am:res?P.dn:P.up,y1=Y(z.hi),y2=Math.max(Y(z.lo),y1+4),active=sc.w&&sc.w.z.mid===z.mid,zh=y2-y1;
  const g=x.createLinearGradient(L0,0,R0,0);g.addColorStop(0,rgba(c,.05));g.addColorStop(.5,rgba(c,active||inz?.3:.17));g.addColorStop(1,rgba(c,.08));x.fillStyle=g;x.fillRect(L0,y1,CW,zh);
  glow(x,c,active?18:8);x.strokeStyle=rgba(c,.9);x.lineWidth=active?2:1;if(z.manual)x.setLineDash([6,3]);x.beginPath();x.moveTo(L0,y1);x.lineTo(R0,y1);x.moveTo(L0,y2);x.lineTo(R0,y2);x.stroke();x.setLineDash([]);x.shadowBlur=0;x.lineWidth=1;
  const inb=z.hi>=cvr.mn&&z.lo<=cvr.mx,bk=bookSum(z.lo,z.hi),tot=bk.a+bk.b;if(inb){x.fillStyle=rgba(c,.85);x.fillRect(R0-tot/mxw*CW*.35,y2-3,tot/mxw*CW*.35,3)}
  x.fillStyle=c;x.font='bold '+fs+'px '+P.font;x.fillText((z.manual?'★ ':'')+(inz?'DECISION ':res?'RESIST ':'SUPPORT ')+fmt(z.lo)+'–'+fmt(z.hi),L0+6,y1+fs+3);
  if(zh>fs*2+10){x.font=(fs-1)+'px '+P.font;x.fillStyle=P.mu;x.fillText((z.manual?'your zone':z.n+'× touched')+' · '+(inb?'wall '+fmt(tot,1)+' BTC':'beyond book depth'),L0+6,y1+fs*2+6)}}
 x.setLineDash([3,5]);for(const l of S.liq){if(l.p<lo||l.p>hi)continue;const y=Y(l.p);x.strokeStyle=rgba(P.ac,.6);x.beginPath();x.moveTo(L0,y);x.lineTo(R0,y);x.stroke();x.fillStyle=P.ac;x.beginPath();x.moveTo(R0-12,y-5);x.lineTo(R0-7,y);x.lineTo(R0-12,y+5);x.lineTo(R0-17,y);x.fill();x.font='9px '+P.font;x.fillText('◆ '+l.n+' stops',L0+CW*.4,y-3)}x.setLineDash([]);
 if(m>1){x.lineWidth=2;for(let i=1;i<m;i++){const px=ox-(m-1-i)*sp;if(px<L0)continue;x.strokeStyle=rgba(P.tx,.15+.8*i/m);x.beginPath();x.moveTo(px-sp,Y(S.heat[i-1].pr));x.lineTo(px,Y(S.heat[i].pr));x.stroke()}x.lineWidth=1}
 const wt=sc.w;if(wt){const z=wt.z,s=wt.dir,brk=wt.type==='Breakout',edge=brk?(s===1?z.hi:z.lo):(s===1?z.lo:z.hi),fired=wt.st==='SIGNAL';
  const near=Math.abs(pr-edge)<A*.5,xs=[.12,.28,.44,.58].map(k=>L0+CW*k);
  const ys=brk?[Y(edge)+s*34,Y(edge)-s*34,Y(edge),Y(edge)-s*70]:[Y(edge)+s*34,Y(z.mid),Y(z.mid)+(Y(edge)-Y(z.mid))*.4,Y(z.mid)-s*50];
  const names=brk?['BREAK','HOLD','RETEST','ENTRY']:['FAIL','RE-ENTER','REJECT','ENTRY'],lit=[1,1,near||fired,fired];
  x.setLineDash([6,5]);x.strokeStyle=sc.c;x.lineWidth=2;glow(x,sc.c,14);x.beginPath();x.moveTo(xs[0],ys[0]);for(let i=1;i<4;i++){x.quadraticCurveTo((xs[i-1]+xs[i])/2,Math.min(ys[i-1],ys[i])-(i===2?18:0),xs[i],ys[i])}x.stroke();x.shadowBlur=0;x.setLineDash([]);x.lineWidth=1;
  for(let i=0;i<4;i++){x.fillStyle=lit[i]?sc.c:P.pn;x.strokeStyle=sc.c;glow(x,sc.c,lit[i]?16:0);x.beginPath();x.arc(xs[i],ys[i],lit[i]?7:5,0,7);x.fill();x.stroke();x.shadowBlur=0;x.fillStyle=lit[i]?P.tx:P.mu;x.font='bold 9px '+P.font;x.textAlign='center';x.fillText(names[i],xs[i],ys[i]+19);x.textAlign='left'}}
 const sg=S.signals[0];if(sg&&Date.now()/1000-sg.t<3600)for(const[v,c,t]of [[sg.entry,P.ac,'ENTRY'],[sg.stop,P.dn,'STOP'],[sg.tgt,P.up,'TARGET']]){if(v<lo||v>hi)continue;const y=Y(v);x.strokeStyle=c;x.setLineDash([8,4]);x.beginPath();x.moveTo(L0,y);x.lineTo(R0,y);x.stroke();x.setLineDash([]);x.fillStyle=c;x.font='bold 10px '+P.font;x.textAlign='right';x.fillText(t+' '+fmt(v,1),R0-4,y-3);x.textAlign='left'}
 const oc=f.up>55?P.up:f.up<45?P.dn:P.am,ph=(Date.now()%2000)/2000;
 x.strokeStyle=rgba(oc,.5*(1-ph));x.beginPath();x.arc(ox,oy,10+ph*26,0,7);x.stroke();
 const upz=n.up||{lo:pr*1.01},dnz=n.dn||{hi:pr*.99},maxU=Math.max(0,oy-Y(upz.lo)-22),maxD=Math.max(0,Y(dnz.hi)-oy-22),lu=Math.min(maxU,f.up*1.1),ld=Math.min(maxD,f.dn*1.1);
 const arrow=(len,dir,c,t)=>{if(len<8)return;const y0=oy+dir*16,y1=oy+dir*(16+len);glow(x,c,14);x.strokeStyle=c;x.fillStyle=c;x.lineWidth=2+len/30;x.beginPath();x.moveTo(ox,y0);x.lineTo(ox,y1);x.stroke();x.lineWidth=1;x.beginPath();x.moveTo(ox,y1+dir*9);x.lineTo(ox-7,y1);x.lineTo(ox+7,y1);x.fill();x.shadowBlur=0;x.font='bold 10px '+P.font;x.fillText(t,ox+12,(y0+y1)/2+4)};
 arrow(lu,-1,P.up,'fuel '+f.up.toFixed(0)+'%');arrow(ld,1,P.dn,'fuel '+f.dn.toFixed(0)+'%');
 glow(x,oc,P.glow+6);x.fillStyle=oc;x.beginPath();x.arc(ox,oy,8,0,7);x.fill();x.shadowBlur=0;x.fillStyle='#05030d';x.beginPath();x.arc(ox,oy,3,0,7);x.fill();
 const lab=fmt(pr,1);x.font='bold 12px '+P.font;const tw=x.measureText(lab).width;x.fillStyle=rgba('#000000',.55);x.fillRect(ox+13,oy-9,tw+8,18);x.fillStyle=P.tx;x.fillText(lab,ox+17,oy+4);
 x.font='10px '+P.font;x.fillStyle=P.mu;
 if(n.up){const y=Y(n.up.lo);x.fillText('▲ '+fmt(n.up.lo-pr)+' · '+((n.up.lo/pr-1)*100).toFixed(2)+'%',ox-30,Math.max(T+10,y-5))}
 if(n.dn){const y=Y(n.dn.hi);x.fillText('▼ '+fmt(pr-n.dn.hi)+' · '+((1-n.dn.hi/pr)*100).toFixed(2)+'%',ox-30,Math.min(h-B,y+12))}
 if(sc.conf&&sc.key!=='TR'){x.strokeStyle=rgba(P.am,.55);x.lineWidth=3;x.setLineDash([14,8]);x.strokeRect(2,2,w-4,h-4);x.setLineDash([]);x.lineWidth=1;x.fillStyle=P.am;x.font='bold 9px '+P.font;x.fillText('1D/4H CONFLICT',6,12)}}
function drawRb(){const{x,w,h}=cv('rb'),v=S.c15.slice(-80);if(v.length<5)return;const st=(w-16)/80,mid=h*.62;const hi=Math.max(...v.map(c=>c.h)),lo=Math.min(...v.map(c=>c.l)),Y=p=>8+(hi-p)/(hi-lo)*(h*.5);
 const md=Math.max(1e-9,...v.map(c=>Math.abs(dl(c))));let cs=0;const cum=v.map(c=>cs+=dl(c)),mn=Math.min(...cum),mxx=Math.max(...cum);
 v.forEach((c,i)=>{const cx=8+i*st+st/2,up=c.c>=c.o,col=up?P.up:P.dn;x.strokeStyle=col;x.fillStyle=col;x.beginPath();x.moveTo(cx,Y(c.h));x.lineTo(cx,Y(c.l));x.stroke();x.fillRect(cx-st*.3,Y(Math.max(c.o,c.c)),st*.6,Math.max(1,Math.abs(Y(c.o)-Y(c.c))));
  const d=dl(c);x.fillStyle=rgba(d>=0?P.up:P.dn,c.est?.3:.9);const bh=Math.abs(d)/md*(h*.3)/2;x.fillRect(cx-st*.3,d>=0?mid+h*.15-bh:mid+h*.15,st*.6,bh)});
 x.strokeStyle=P.am;x.lineWidth=1.5;x.beginPath();cum.forEach((q,i)=>{const px=8+i*st+st/2,py=h-14-(q-mn)/((mxx-mn)||1)*(h*.25);i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke();x.lineWidth=1;
 x.fillStyle=P.mu;x.font='9px '+P.font;x.fillText('15m · delta (dim = estimated history) · CVD',10,h-2)}
function drawCp(sc){const{x,w,h}=cv('cp');[['1D',S.c1d,w*.27],['4H',S.c4h,w*.73]].forEach(([nm,a,cx])=>{const b=bias(a);const e=a.length>25?ema(a.map(c=>c.c),20):1,l=a.length?a[a.length-1].c:1,pc=Math.max(-1,Math.min(1,(l/e-1)/.02));const cy=h-22,r=Math.min(w*.2,h*.62),col=b==='up'?P.up:b==='down'?P.dn:P.am;
  x.lineWidth=7;x.strokeStyle=rgba(P.ln,.8);x.beginPath();x.arc(cx,cy,r,Math.PI,0);x.stroke();
  const a2=Math.PI+Math.PI*(0.5+pc*.5);x.strokeStyle=col;glow(x,col,10);x.beginPath();x.arc(cx,cy,r,Math.PI,a2);x.stroke();x.shadowBlur=0;
  x.lineWidth=2;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a2)*r*.85,cy+Math.sin(a2)*r*.85);x.stroke();x.lineWidth=1;
  x.fillStyle=col;x.font='bold 12px '+P.font;x.textAlign='center';x.fillText(nm+' '+(b==='up'?'▲ UP':b==='down'?'▼ DOWN':'◆ RANGE'),cx,cy+16);x.textAlign='left'});
 x.fillStyle=P.mu;x.font='9px '+P.font;x.textAlign='center';x.fillText(sc.al?'HTF ALIGNED':'HTF CONFLICT',w/2,12);x.textAlign='left'}
function risk(){const eq=+$('eq').value,rp=+$('rk').value/100,en=+$('en').value||S.price,sl=+$('sl').value||S.price*.99,lv=+$('lv').value||1,lg=$('sd').value==='long',d=Math.abs(en-sl);if(!d||!eq)return;
 const q=eq*rp/d,no=q*en,mg=no/lv,lq=lg?en*(1-1/lv):en*(1+1/lv),ok=d<Math.abs(en-lq)*.5&&mg<eq;
 $('rsk').innerHTML='<div class="row"><span>Risk</span><b>$'+fmt(eq*rp,2)+'</b></div><div class="row"><span>Size</span><b>'+q.toFixed(4)+' BTC · $'+fmt(no)+'</b></div><div class="row"><span>Margin</span><b>$'+fmt(mg)+'</b></div><div class="row"><span>~Liq (rough)</span><b>'+fmt(lq)+'</b></div><div class="chip" style="--c:'+(ok?P.up:P.dn)+';display:inline-block">'+(ok?'Stop well inside liquidation':'Stop too near liq / margin too high')+'</div>'}
['eq','rk','en','sl','lv','sd'].forEach(i=>$(i).addEventListener('input',risk));
function render(){const pr=S.price;if(!pr)return;const sc=scene();drawMap(sc);drawRb();drawCp(sc);
 $('px').textContent=fmt(pr,1);const d=S.open24?(pr/S.open24-1)*100:0;$('chg').textContent=(d>=0?'+':'')+d.toFixed(2)+'% 24h';$('chg').style.setProperty('--c',d>=0?P.up:P.dn);
 $('scn').textContent=sc.title.toUpperCase();$('scn').style.setProperty('--c',sc.c);$('mode').textContent=S.mode;$('mode').style.setProperty('--c',S.mode==='LIVE'?P.up:P.am);
 const e=$('sc');e.style.setProperty('--c',sc.c);const html='<div class="k">CURRENT SCENE</div><h2>'+sc.title+'</h2><p>'+sc.sub+'</p><ul>'+sc.checks.map(c=>'<li class="'+(c[1]?'ok':'')+'"><i>'+(c[1]?'●':'○')+'</i>'+c[0]+'</li>').join('')+'</ul>';if(e.dataset.h!==html){e.innerHTML=html;e.dataset.h=html}
 if(sc.key!==lastKey){if(lastKey){say(sc.title);if(/^(RT|FR)/.test(sc.key))tg('👀 BTC/USD: '+sc.title+'\n'+sc.sub+'\nPrice '+fmt(pr,1))}lastKey=sc.key}
 $('sigs').innerHTML=S.signals.slice(0,4).map(g=>'<div class="sig '+(g.side==='short'?'s':'')+'"><b>'+g.side.toUpperCase()+'</b> '+g.type+' · '+fmt(g.entry,1)+' → '+fmt(g.tgt,1)+' · '+g.rr.toFixed(1)+'R</div>').join('')||'<div class="small">No signals yet.</div>';risk()}
