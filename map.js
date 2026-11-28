function drawMap(sc){const{x,w,h}=cv('map'),pr=S.price,f=sc.f,n=sc.n,A=sc.A,nar=w<560,T=nar?34:44,B=14,H=h-T-B,G=nar?40:100,L0=G,R0=w-G,CW=R0-L0,fs=nar?10:11;
 let hi=pr*1.006,lo=pr*.994;if(n.up)hi=Math.max(hi,n.up.hi+(n.up.hi-pr)*.2);if(n.dn)lo=Math.min(lo,n.dn.lo-(pr-n.dn.lo)*.2);if(n.inz){hi=Math.max(hi,n.inz.hi+A*3);lo=Math.min(lo,n.inz.lo-A*3)}
 if(sc.w){hi=Math.max(hi,sc.w.z.hi+A*3);lo=Math.min(lo,sc.w.z.lo-A*3)}
 S.vr=S.vr||{hi,lo};S.vr.hi+=(hi-S.vr.hi)*.06;S.vr.lo+=(lo-S.vr.lo)*.06;hi=S.vr.hi;lo=S.vr.lo;const Y=p=>T+(hi-p)/(hi-lo)*H,cvr=cover();S.mt={hi,lo,T,H,L0,R0};
 if(P.grid){x.strokeStyle='rgba(160,200,255,.07)';for(let i=0;i<w;i+=24){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let j=0;j<h;j+=24){x.beginPath();x.moveTo(0,j);x.lineTo(w,j);x.stroke()}}
 x.font='9px '+P.font;x.fillStyle=rgba(P.mu,.9);x.textAlign='right';x.strokeStyle=rgba(P.ln,.4);
 const occ=[Y(pr)];for(const l of S.liq)occ.push(Y(l.p));const sg0=S.signals[0];if(sg0&&Date.now()/1000-sg0.t<3600)occ.push(Y(sg0.entry),Y(sg0.stop),Y(sg0.tgt));
 const tk=(hi-lo)/7;for(let i=0;i<=7;i++){const p=lo+tk*i,y=Y(p);x.beginPath();x.moveTo(L0,y);x.lineTo(R0,y);x.stroke();if(!occ.some(o=>Math.abs(o-y)<13))x.fillText(fmt(p),R0-3,y-2)}x.textAlign='left';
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
  x.fillStyle=c;x.font='bold '+fs+'px '+P.font;x.fillText((z.manual?'★ ':'')+(inz?'DECISION ':res?'RESIST ':'SUPPORT ')+fmt(z.lo)+'–'+fmt(z.hi),L0+6,Math.min(y1+fs+3,h-B-2));
  if(zh>fs*2+10){x.font=(fs-1)+'px '+P.font;x.fillStyle=P.mu;x.fillText((z.manual?'your zone':z.n+'× touched')+' · '+(inb?'wall '+fmt(tot,1)+' BTC':'beyond book depth'),L0+6,y1+fs*2+6)}}
 x.setLineDash([3,5]);for(const l of S.liq){if(l.p<lo||l.p>hi)continue;const y=Y(l.p);x.strokeStyle=rgba(P.ac,.6);x.beginPath();x.moveTo(L0,y);x.lineTo(R0,y);x.stroke();x.fillStyle=P.ac;x.beginPath();x.moveTo(R0-12,y-5);x.lineTo(R0-7,y);x.lineTo(R0-12,y+5);x.lineTo(R0-17,y);x.fill();x.font='9px '+P.font;x.textAlign='right';x.fillText('◆ '+l.n+' stops',R0-24,y-3);x.textAlign='left'}x.setLineDash([]);
 if(m>1){x.lineWidth=2;for(let i=1;i<m;i++){const px=ox-(m-1-i)*sp;if(px<L0)continue;x.strokeStyle=rgba(P.tx,.15+.8*i/m);x.beginPath();x.moveTo(px-sp,Y(S.heat[i-1].pr));x.lineTo(px,Y(S.heat[i].pr));x.stroke()}x.lineWidth=1}
 const wt=sc.w;if(wt){const z=wt.z,s=wt.dir,brk=wt.type==='Breakout',edge=brk?(s===1?z.hi:z.lo):(s===1?z.lo:z.hi),fired=wt.st==='SIGNAL';
  const near=Math.abs(pr-edge)<A*.5,xs=[.12,.28,.44,.58].map(k=>L0+CW*k);
  const ys=brk?[Y(edge)+s*34,Y(edge)-s*34,Y(edge),Y(edge)-s*70]:[Y(edge)+s*34,Y(z.mid),Y(z.mid)+(Y(edge)-Y(z.mid))*.4,Y(z.mid)-s*50];
  ys.forEach((v,i)=>{ys[i]=Math.max(T+16,Math.min(h-B-28,v))});const names=brk?['BREAK','HOLD','RETEST','ENTRY']:['FAIL','RE-ENTER','REJECT','ENTRY'],lit=[1,1,near||fired,fired];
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
