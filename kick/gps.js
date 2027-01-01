const P=new URLSearchParams(location.search),H=new URLSearchParams(location.hash.slice(1)),G={...SETTINGS.gps},$=i=>document.getElementById(i);
for(const k of["hideMetres","mapDelaySeconds","zoom"])if(P.has(k))G[k]=+P.get(k);
const MODE=P.get("mode")||"auto",SHOW=P.get("show")||"all",SIZE=P.has("sizing"),DEMO=P.has("demo");
if(P.get("look")!=="box")document.body.classList.add("clean");
if(SHOW==="stats")document.body.classList.add("nomap");if(SHOW==="map")document.body.classList.add("maponly");if(H.get("hr"))document.body.classList.add("hr");
const rad=Math.PI/180,dist=(a,b)=>{const x=(b.lon-a.lon)*rad*Math.cos((a.lat+b.lat)/2*rad),y=(b.lat-a.lat)*rad;return Math.hypot(x,y)*6371008.8};
const mem={get(k){try{return JSON.parse(localStorage.getItem("tng-"+k))}catch{return null}},set(k,v){try{localStorage.setItem("tng-"+k,JSON.stringify(v))}catch{}}};
let last=null,anchor=null,speed=0,km=0,secs=0,tickAt=0,moving=false,bike=false,fastFor=0,slowFor=0,fixes=[],start=null,lastFix=0,src="",hrAt=0;
// a reload in the middle of a run carries on; after 3 hours it starts again. The start point stays hidden for 12 hours.
{const o=mem.get("run");if(o&&!DEMO&&!SIZE){if(Date.now()-o.at<108e5){km=o.km;secs=o.secs;bike=o.bike}if(Date.now()-o.at<432e5)start=o.start}}
if(P.has("reset")){km=secs=0}
function save(){if(!DEMO&&!SIZE)mem.set("run",{at:Date.now(),km,secs,start,bike})}setInterval(save,1e4);
function fix(p){ // {lat,lon,acc,spd (m/s),t}
  if(!isFinite(p.lat)||!isFinite(p.lon)||p.acc>45)return;p.t=p.t||Date.now();if(last&&p.t<=last.t)return;lastFix=Date.now();$("p").classList.add("on");if(!start)start={lat:p.lat,lon:p.lon};
  let v=p.spd;if(!(v>=0)&&last){const dt=(p.t-last.t)/1000;v=dt>0?dist(last,p)/dt:0}v=v>=0?v:0;if(v>33)v=speed;                  // ignore GPS jumps
  const dt=last?Math.min(10,(p.t-last.t)/1000):1;speed+=(v-speed)*(1-Math.exp(-dt/(v<speed*.4?1.5:3.5)));
  moving=speed>.6;if(!anchor)anchor=p;if(moving){const d=dist(anchor,p);if(d>=4){if(d<400)km+=d/1000;anchor=p}}else anchor=p;
  if(speed>5.6){fastFor+=dt;slowFor=0}else{slowFor+=dt;fastFor=0}if(fastFor>15)bike=true;if(slowFor>90)bike=false;     // over 20 km/h for 15 s: that's the bike
  last=p;fixes.push({lat:p.lat,lon:p.lon,at:Date.now()});if(fixes.length>4000)fixes.splice(0,1000)}
const clock=s=>{s=Math.floor(s);const h=s/3600|0,m=(s%3600)/60|0;return(h?h+":"+String(m).padStart(2,"0"):m)+":"+String(s%60).padStart(2,"0")};
// shrink to fit the box, and stay that size so it does not jump around
let kfit=1;addEventListener("resize",()=>{kfit=1;fitBox()});function fitBox(){const e=$("p");kfit=Math.min(kfit,innerWidth*.985/e.offsetWidth,innerHeight*.985/e.offsetHeight);e.style.transform="translate(-50%,-50%) scale("+kfit+")"}document.fonts.ready.then(()=>{kfit=1;fitBox()});
function paint(){const now=Date.now(),dt=tickAt?Math.min(5,(now-tickAt)/1000):0;tickAt=now;const fresh=now-lastFix<12e3;if(moving&&fresh)secs+=dt;if(!fresh&&lastFix){speed=0;moving=false}
  const run=MODE==="run"||MODE==="auto"&&!bike;
  if(run){const s=speed>.9?1000/speed:0,r=Math.round(s);$("v").textContent=s?(r/60|0)+":"+String(r%60).padStart(2,"0"):"--:--";$("unit").textContent="/km"}else{$("v").textContent=(speed<.6?0:speed*3.6).toFixed(1);$("unit").textContent="km/h"}
  $("km").textContent=km<100?km.toFixed(2):km.toFixed(1);$("tm").textContent=clock(secs);
  if(H.get("hr")&&now-hrAt>15e3&&!DEMO&&!SIZE){$("bpm").textContent="--";$("hr").classList.remove("beat")}
  if(lastFix&&now-lastFix>6e4)$("p").classList.remove("on");                                                     // no GPS for a minute: step aside
  fitBox();map();dbg()}
function heart(n){if(!(n>25&&n<240))return;hrAt=Date.now();document.body.classList.add("hr");$("bpm").textContent=Math.round(n);const e=$("hr");e.style.setProperty("--b",(60/n).toFixed(2)+"s");e.classList.add("beat")}
// ---- small map, drawn by hand so it stays light on the phone
const tiles=new Map,wx=(lon,z)=>(lon+180)/360*256*2**z,wy=(lat,z)=>(1-Math.log(Math.tan(lat*rad)+1/Math.cos(lat*rad))/Math.PI)/2*256*2**z;
function tile(z,x,y){const k=z+"/"+x+"/"+y;let i=tiles.get(k);if(!i){i=new Image;i.onload=()=>{i.ok=true;drawn=""};i.onerror=()=>setTimeout(()=>tiles.delete(k),2e4);i.src=P.get("tiles")?P.get("tiles"):"https://tile.openstreetmap.org/"+k+".png";tiles.set(k,i);if(tiles.size>60)tiles.delete(tiles.keys().next().value)}return i}
let drawn="",hidden=true;
function map(){if(SHOW==="stats")return;const lim=Date.now()-G.mapDelaySeconds*1000;let n=fixes.length;while(n>0&&fixes[n-1].at>lim)n--;const c=fixes[n-1],now=last;
  // near where you started, now or on the delayed map, the map stays covered
  const d=c&&start?dist(start,c):0,d2=now&&start?dist(start,now):0;hidden=!c||(G.hideMetres>0&&(Math.min(d,d2)<G.hideMetres+(hidden?60:0)));$("m").classList.toggle("hide",hidden);if(hidden)return;
  const el=$("m"),W=Math.round(el.clientWidth*Math.min(2,devicePixelRatio)),key=c.at+"|"+W;if(key===drawn||!W)return;drawn=key;
  const a=$("tiles"),b=$("path");for(const e of[a,b])if(e.width!==W)e.width=e.height=W;const z=G.zoom,sc=W/256/1.15,X=wx(c.lon,z),Y=wy(c.lat,z),r=W/2/sc,g=a.getContext("2d"),h=b.getContext("2d");g.fillStyle="#ddd";g.fillRect(0,0,W,W);h.clearRect(0,0,W,W);
  for(let x=Math.floor((X-r)/256);x<=Math.floor((X+r)/256);x++)for(let y=Math.floor((Y-r)/256);y<=Math.floor((Y+r)/256);y++){const i=tile(z,x,y);if(i.ok)g.drawImage(i,W/2+(x*256-X)*sc,W/2+(y*256-Y)*sc,256*sc+.5,256*sc+.5)}
  const pts=fixes.slice(0,n).filter(f=>!(G.hideMetres>0&&dist(start,f)<G.hideMetres));                                   // the trail never shows the hidden part
  h.lineJoin=h.lineCap="round";for(const[w,col]of[[W*.034,"#0b0a0d"],[W*.02,"#ff4a36"]]){h.beginPath();let pr=null;for(const f of pts){const x=W/2+(wx(f.lon,z)-X)*sc,y=W/2+(wy(f.lat,z)-Y)*sc;if(!pr||dist(pr,f)>300)h.moveTo(x,y);else h.lineTo(x,y);pr=f}h.lineWidth=w;h.strokeStyle=col;h.stroke()}
  const R=W*.042,q=h.createRadialGradient(W/2-R*.35,W/2-R*.45,R*.1,W/2,W/2,R);q.addColorStop(0,"#fff6d8");q.addColorStop(.45,"#ffd983");q.addColorStop(1,"#a3691a");h.beginPath();h.arc(W/2,W/2,R*1.5,0,7);h.fillStyle="#0b0a0dcc";h.fill();h.beginPath();h.arc(W/2,W/2,R,0,7);h.fillStyle=q;h.fill()}
// ---- where the numbers come from
function phone(){src="phone GPS";if(!navigator.geolocation)return note="this app gives web overlays no GPS";navigator.geolocation.watchPosition(p=>{note="";const c=p.coords;fix({lat:c.latitude,lon:c.longitude,acc:c.accuracy,spd:c.speed===null?NaN:c.speed,t:p.timestamp})},e=>{note=e.code===1?"blocked: this app doesn't let overlays use GPS":"no GPS signal yet"},{enableHighAccuracy:true,maximumAge:1000,timeout:2e4})}
function realtime(key){src="RealtimeIRL";const s=document.createElement("script");s.src="rtirl.min.js?v=8";s.onerror=()=>note="couldn't load RealtimeIRL";s.onload=()=>{let t=0,acc=0,spd=NaN;const me=RealtimeIRL.forPullKey(key);
    try{me.addAccuracyListener(a=>acc=+a||0)}catch{}try{me.addSpeedListener(v=>{spd=v===null?NaN:+v;if(last&&Date.now()-lastFix>2500)fix({...last,spd,t:Date.now()})})}catch{}
    try{me.addHeartRateListener(heart)}catch{}
    me.addLocationListener(l=>{if(!l)return note="RealtimeIRL is hiding your location or is off";note="";fix({lat:l.latitude,lon:l.longitude,acc,spd,t:Date.now()})})};document.head.append(s)}
let back=1,hnote="";
function pulsoid(tok){const w=new WebSocket("wss://dev.pulsoid.net/api/v1/data/real_time?access_token="+encodeURIComponent(tok));w.onopen=()=>{back=1;hnote="connected, waiting for a beat"};w.onmessage=e=>{try{const d=JSON.parse(e.data);heart(d.data.heart_rate??d.data.heartRate);hnote=$("bpm").textContent+" bpm"}catch{}};w.onclose=()=>{hnote="not connected (check the token)";setTimeout(()=>pulsoid(tok),back*1000);back=Math.min(back*2,30)}}
let note="";function dbg(){if(!P.has("debug")&&!SIZE)return;$("dbg").style.display="block";$("dbg").textContent="GPS ("+src+"): "+(Date.now()-real<15e3?"working":note||(src==="RealtimeIRL"?"no fresh location. Press Play in RealtimeIRL, and check you are outside your privacy zone":"waiting"))+(H.get("hr")?" | Heart rate: "+hnote:"")+(start&&!SIZE?" | map "+(hidden?"covered":"showing"):"")}
let real=0;{const f=fix;fix=p=>{real=Date.now();if(!SIZE)f(p)}}
if(DEMO){src="demo";if(!P.has("bg"))document.body.style.background="linear-gradient(#26303a,#0f1216)";G.mapDelaySeconds=0;let t=0;const la=13.7420,lo=100.5420;const go=()=>{t++;const a=t/95;fix({lat:la+.0052*Math.sin(a),lon:lo+.0068*Math.cos(a*.9),acc:5,spd:(MODE==="bike"?9.6:3.75)+.25*Math.sin(t/7),t:Date.now()+t});heart(148+6*Math.sin(t/11))};G.hideMetres=0;speed=MODE==="bike"?9.6:3.75;if(MODE==="bike")bike=true;for(let i=0;i<150;i++){fixes.push({lat:la+.0052*Math.sin(i/95),lon:lo+.0068*Math.cos(i/95*.9),at:0})}t=150;km=6.42;secs=1934;go();setInterval(go,1000)}
else{if(SIZE){document.body.classList.add("sizing");$("p").classList.add("on");$("m").classList.add("hide");km=6.42;secs=1934;speed=3.8;if(H.get("hr"))$("bpm").textContent="152"}
  H.get("rt")?realtime(H.get("rt")):phone();if(H.get("hr"))pulsoid(H.get("hr"))}
if(SIZE){paint();setInterval(()=>{dbg()},1000)}else{paint();setInterval(paint,1000)}
