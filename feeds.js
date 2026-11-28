function applyBook(d){for(const[side,m]of [['bids',S.bids],['asks',S.asks]])for(const l of d[side]||[]){l.qty===0?m.delete(l.price):m.set(l.price,l.qty)}
 const trim=(m,desc)=>{if(m.size>1300){const k=[...m.keys()].sort((a,b)=>desc?b-a:a-b);k.slice(1000).forEach(x=>m.delete(x))}};trim(S.bids,true);trim(S.asks,false)}
function ws(){const s=new WebSocket('wss://ws.kraken.com/v2');
 s.onopen=()=>{s.send(JSON.stringify({method:'subscribe',params:{channel:'trade',symbol:['BTC/USD'],snapshot:false}}));s.send(JSON.stringify({method:'subscribe',params:{channel:'book',symbol:['BTC/USD'],depth:1000}}))};
 s.onmessage=e=>{const j=JSON.parse(e.data);if(j.channel==='trade'&&j.data){S.mode='LIVE';for(const t of j.data)onTrade(t.price,t.qty,t.side,Date.parse(t.timestamp)/1000)}
  if(j.channel==='book'&&j.data){if(j.type==='snapshot'){S.bids.clear();S.asks.clear()}applyBook(j.data[0])}};
 s.onclose=()=>{if(S.mode==='LIVE'||S.mode==='RECONNECT'){S.mode='RECONNECT';setTimeout(ws,2000)}};s.onerror=()=>{}}
function demo(){S.mode='DEMO (simulated)';let p=S.price||95000;
 setInterval(()=>{for(let i=0;i<3;i++){p+=(Math.random()-.5)*14+Math.sin(Date.now()/60000)*2;onTrade(p,Math.random()*.4,Math.random()<.5+Math.sin(Date.now()/90000)*.12?'buy':'sell',Date.now()/1000)}},250);
 setInterval(()=>{S.bids.clear();S.asks.clear();for(let i=1;i<=300;i++){let wb=Math.random()*1.5,wa=Math.random()*1.5;if(i%23===0)wb*=8;if(i%31===0)wa*=8;S.bids.set(+(p-i*3).toFixed(1),wb);S.asks.set(+(p+i*3).toFixed(1),wa)}},1000)}
async function init(){let ok=false;try{const[a,b,c,d]=await Promise.all([rest(15),rest(5),rest(240),rest(1440)]);S.c15=a.slice(-500);S.c5=b.slice(-500);S.c4h=c;S.c1d=d;S.price=a[a.length-1].c;S.open24=a[Math.max(0,a.length-97)].o;ok=true}catch(e){}
 if(!ok){S.c15=synth(400,15,95000);S.c5=synth(400,5,95000);S.c4h=synth(120,240,95000);S.c1d=synth(120,1440,95000);S.price=S.c15[S.c15.length-1].c;S.open24=S.c15[S.c15.length-97].o}
 recompute();fuel();$('en').value=S.price.toFixed(1);$('sl').value=(S.price*.99).toFixed(1);
 if(ok){S.mode='CONNECTING';ws();setTimeout(()=>{if(Date.now()-S.lastTrade>5000)demo()},6000)}else demo();
 setInterval(()=>{if(!S.price)return;S.heat.push({pr:S.price,l:[...S.bids,...S.asks].filter(([p])=>Math.abs(p/S.price-1)<.006).map(([p,q])=>[Math.floor(p/10)*10,q])});if(S.heat.length>200)S.heat.shift()},2000);
 setInterval(fuel,1000);setInterval(render,120)}
init();
