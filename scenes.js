(function(){
const base=drawMap;
const mm=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
function pill(x,tx,px,py,col,fs){x.font='bold '+fs+'px '+P.font;const tw=x.measureText(tx).width+14,hh=fs+9;x.fillStyle='rgba(5,3,13,.7)';x.fillRect(px-tw/2,py-hh/2,tw,hh);x.strokeStyle=col;x.lineWidth=1;x.strokeRect(px-tw/2,py-hh/2,tw,hh);x.fillStyle=col;x.textAlign='center';x.fillText(tx,px,py+fs/3);x.textAlign='left'}
function ring(x,cx,cy,r,frac,col,big,small){x.lineWidth=5;x.strokeStyle=rgba(P.ln,.9);x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();x.strokeStyle=col;glow(x,col,12);x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.001,Math.min(1,frac)));x.stroke();x.shadowBlur=0;x.lineWidth=1;x.textAlign='center';x.fillStyle=P.tx;x.font='bold 13px '+P.font;x.fillText(big,cx,cy+4);x.fillStyle=P.mu;x.font='8px '+P.font;x.fillText(small,cx,cy+r+12);x.textAlign='left'}
function hud(sc){const cvs=$('map'),r=cvs.getBoundingClientRect(),w=r.width,h=r.height,x=cvs.getContext('2d'),m=S.mt;if(!m||!S.price)return;
 const Y=p=>m.T+(m.hi-p)/(m.hi-m.lo)*m.H,L0=m.L0,R0=m.R0,CW=R0-L0,ox=L0+CW*.7,oy=Y(S.price),f=sc.f,k=sc.key,now=Date.now(),t=now/1000;
 const g=x.createRadialGradient(w/2,h/2,Math.min(w,h)*.35,w/2,h/2,Math.max(w,h)*.8);g.addColorStop(0,rgba(sc.c,0));g.addColorStop(1,rgba(sc.c,.2));x.fillStyle=g;x.fillRect(0,0,w,h);
 const word=k==='TR'?'OPEN AIR':k.startsWith('DZ')?'DECIDE':k.startsWith('RT')?'RETEST':k.startsWith('FR')?'RE-ENTRY':k.startsWith('ENTRY')?'ENTRY':'';
 const fz=Math.min(64,CW/(word.length*.66+.1));x.font='800 '+fz+'px '+P.font;x.fillStyle=rgba(sc.c,.07);x.fillText(word,L0+8,h-22);
 if(k==='TR'){const up=f.up>=f.dn,s=Math.abs(f.up-50)/50,col=up?P.up:P.dn,n=16,dir=up?-1:1,tz=up?sc.n.up:sc.n.dn,end=tz?Math.abs(Y(up?tz.lo:tz.hi)-oy):110,len=Math.max(50,Math.min(end-10,230));
  for(let i=0;i<n;i++){const ph=((t*(.25+s*.9)+i/n)%1),yy=oy+dir*(18+ph*len),xx=ox+Math.sin(i*7.3)*30,al=Math.sin(ph*Math.PI);x.fillStyle=rgba(col,al*.8);x.beginPath();x.arc(xx,yy,1.5+al*1.8,0,7);x.fill()}
  const px=ox-70;if(sc.n.up){pill(x,'▲ '+((sc.n.up.lo/S.price-1)*100).toFixed(2)+'% to resistance',px,(oy+Y(sc.n.up.lo))/2,P.dn,10)}
  if(sc.n.dn){pill(x,'▼ '+((1-sc.n.dn.hi/S.price)*100).toFixed(2)+'% to support',px,(oy+Y(sc.n.dn.hi))/2,P.up,10)}}
 else if(k.startsWith('DZ')){const c15=900-t%900;ring(x,L0+46,h-78,28,1-c15/900,sc.c,mm(c15),'15m CLOSE DECIDES');
  const bw=CW*.6,bx=L0+CW*.2,by=m.T+6,sh=(1+f.cv)/2;x.fillStyle=rgba(P.dn,.8);x.fillRect(bx,by,bw,8);x.fillStyle=rgba(P.up,.9);x.fillRect(bx,by,bw*sh,8);x.fillStyle=P.mu;x.font='8px '+P.font;x.fillText('BUYERS 5m',bx,by+20);x.textAlign='right';x.fillText('SELLERS',bx+bw,by+20);x.textAlign='left';x.fillStyle=P.tx;x.fillRect(bx+bw*sh-1,by-3,2,14)}
 else if(k.startsWith('RT')||k.startsWith('FR')){const c5=300-t%300;ring(x,L0+46,h-92,26,1-c5/300,sc.c,mm(c5),'5m CLOSE');
  const cs=sc.checks.slice(0,5),cw=(w-16)/cs.length;cs.forEach((c,i)=>{const px=8+i*cw;x.fillStyle=c[1]?rgba(sc.c,.28):'rgba(5,3,13,.55)';x.fillRect(px+1,h-34,cw-2,24);x.strokeStyle=c[1]?sc.c:P.ln;x.strokeRect(px+1,h-34,cw-2,24);x.fillStyle=c[1]?P.tx:P.mu;x.font='8px '+P.font;let tx=(c[1]?'● ':'○ ')+c[0];const mx=Math.floor((cw-8)/4.6);if(tx.length>mx)tx=tx.slice(0,mx-1)+'…';x.fillText(tx,px+5,h-19)})}
 else if(k.startsWith('ENTRY')){const sg=S.signals[0];if(!sg)return;const bw=Math.min(200,CW*.62),bx=L0+8,by=m.T+8,pl=.5+.5*Math.sin(now/350);
  x.fillStyle='rgba(5,3,13,.82)';x.fillRect(bx,by,bw,112);glow(x,sc.c,16);x.strokeStyle=rgba(sc.c,.5+.5*pl);x.lineWidth=2;x.strokeRect(bx,by,bw,112);x.shadowBlur=0;x.lineWidth=1;
  x.fillStyle=sc.c;x.font='800 22px '+P.font;x.fillText(sg.side.toUpperCase(),bx+10,by+28);x.font='9px '+P.font;x.fillStyle=P.mu;x.fillText(sg.type,bx+10,by+42);
  const eq=+$('eq').value,rp=+$('rk').value/100,d=Math.abs(sg.entry-sg.stop),q=d?eq*rp/d:0,rows=[['ENTRY',fmt(sg.entry,1),P.ac],['STOP',fmt(sg.stop,1),P.dn],['TARGET',fmt(sg.tgt,1),P.up]];
  rows.forEach((r,i)=>{x.fillStyle=P.mu;x.font='9px '+P.font;x.fillText(r[0],bx+10,by+58+i*14);x.fillStyle=r[2];x.font='bold 11px '+P.font;x.textAlign='right';x.fillText(r[1],bx+bw-10,by+58+i*14);x.textAlign='left'});
  x.fillStyle=P.tx;x.font='bold 10px '+P.font;x.fillText(sg.rr.toFixed(1)+'R · '+q.toFixed(4)+' BTC',bx+10,by+106)}
}
drawMap=function(sc){base(sc);try{hud(sc)}catch(e){}};
})();
