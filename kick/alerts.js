const A=SETTINGS.alerts,P=new URLSearchParams(location.search),$=i=>document.getElementById(i),sleep=s=>new Promise(r=>setTimeout(r,s*1000)),n0=x=>Number(x).toLocaleString("en-US");
const mem={get(k){try{return localStorage.getItem("tna-"+k)}catch{}},set(k,v){try{localStorage.setItem("tna-"+k,v)}catch{}}};
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const snd={};for(const k of["follow","sub","gift","raid"]){snd[k]=new Audio("alert-"+k+".mp3");snd[k].preload="auto"}
// what each bib says
const BIB={
  follow:d=>d.name?["New starter",d.name,d.count?"Follower number "+n0(d.count):"Welcome to the start line"]:["New starter",d.count?n0(d.count):"Welcome!","New follower on the start line"],
  sub:d=>["On the team",d.name,d.months>1?n0(d.months)+" months strong":"Just subscribed"],
  gift:d=>["Feed zone",d.name,d.n===1?(d.to?"Gifted a sub to "+d.to:"Gifted a sub"):"Handed out "+n0(d.n)+" subs"],
  raid:d=>["Peloton",d.name,d.n>0?"Rolls in with "+n0(d.n)+(d.n===1?" rider":" riders"):"Rolls in with the crew"],
  kicks:d=>["Power up",d.name,"Sent "+n0(d.n)+" KICKs"]};
function squeeze(el,max){el.style.fontSize="";const w=el.scrollWidth,r=el.getBoundingClientRect().width,room=$("mid").clientWidth*.92,x=Math.max(w,r);if(x>room)el.style.fontSize=parseFloat(getComputedStyle(el).fontSize)*room/x+"px"}
function fill(type,d){$("a").className=type+" on";const[s,b,l]=BIB[type](d);$("s1").textContent=s;$("big").textContent=b;$("line").textContent=l;squeeze($("big"));squeeze($("line"))}
const go=(el,k,ms,o)=>el.animate(k,{duration:ms,fill:"both",...o});
async function play(type,d){fill(type,d);const a=snd[type==="kicks"?"sub":type];a.volume=A.volume;a.currentTime=0;a.play().catch(()=>dbg("sound blocked"));
  if(calm){for(const e of["bib","h"])$(e).style.transform="none";$("rays").style.opacity=1;await sleep(A.seconds);$("a").className="";return}
  const bib=$("bib"),h=$("h"),rays=$("rays"),big=type==="gift"||type==="raid";
  go(rays,[{opacity:0,transform:"scale(.2) rotate(0)"},{opacity:1,transform:"scale(1) rotate(20deg)",offset:.12},{opacity:1,transform:"scale(1.03) rotate(80deg)"}],A.seconds*1000+900);
  go(bib,[{transform:"translateY(130%) rotate(5deg)"},{transform:"translateY(-5%) rotate(-3deg)",offset:.7},{transform:"translateY(0) rotate(-2deg)"}],330,{easing:"cubic-bezier(.2,.8,.3,1)"});
  await go(h,[{transform:"translate(-190%,120%) rotate(-50deg)"},{transform:"translate(-70%,-60%) rotate(-18deg)",offset:.6},{transform:"translate(0,0) rotate(0)"}],430,{easing:"cubic-bezier(.3,.1,.5,1)"}).finished;
  // landing: he squashes, the bib takes the hit, streaks fly
  go(h,[{transform:"scale(1.1,.84)"},{transform:"scale(.96,1.06)",offset:.45},{transform:"none"}],360,{composite:"replace"});h.style.transformOrigin="50% 100%";
  go(bib,[{transform:"translateY(7%) rotate(1.5deg)"},{transform:"translateY(-2%) rotate(-3deg)",offset:.5},{transform:"translateY(0) rotate(-2deg)"}],380);
  const N=big?34:16;for(let i=0;i<N;i++){const p=document.createElement("div"),r=-90+(i/(N-1)-.5)*190+Math.random()*8,far=20+Math.random()*(big?24:14);p.className="p";p.style.background=["#e8352b","#c9b8ff","#f6f3ff"][i%3];$("a").insertBefore(p,bib);
    go(p,[{opacity:1,transform:`rotate(${r+90}deg) translateY(calc(var(--v)*-6)) scaleY(.4)`},{opacity:1,offset:.6},{opacity:0,transform:`rotate(${r+90}deg) translateY(calc(var(--v)*${-far})) scaleY(1)`}],700+Math.random()*400,{easing:"cubic-bezier(.1,.7,.3,1)"}).finished.then(()=>p.remove())}
  await sleep(A.seconds+(big?1.5:0));
  go(h,[{transform:"none"},{transform:"scale(1.08,.86)",offset:.25},{transform:"translate(160%,-230%) rotate(50deg)"}],560,{easing:"ease-in"});
  go(rays,[{opacity:1},{opacity:0}],420);
  await go(bib,[{transform:"rotate(-2deg)"},{transform:"translateY(-4%) rotate(-3deg)",offset:.3},{transform:"translateY(140%) rotate(9deg)"}],520,{delay:130,easing:"ease-in"}).finished;
  $("a").className="";for(const e of[bib,h,rays])e.getAnimations().forEach(x=>x.cancel());await sleep(.4)}
const q=[];let busy=false;const seen=new Map,gifted=new Map;
async function add(type,d){const k=type+"|"+(d.name||d.count)+"|"+(d.n||d.months||"");if(Date.now()-(seen.get(k)||0)<8000)return;seen.set(k,Date.now());   // Kick can send the same thing twice
  if(type==="follow"&&q.length>5)return;q.push([type,d]);if(busy)return;busy=true;while(q.length){const j=q.shift();try{await play(...j)}catch(e){console.error(e)}}busy=false}
let lastCount=+mem.get("count")||0;
function event(name,d){
  if(name==="FollowersUpdated"){const c=+(d.followersCount??d.followers_count)||0,up=d.followed===true||(d.followed===undefined||d.followed===null)&&(!lastCount||c>lastCount);if(c){lastCount=c;mem.set("count",c)}if(up&&d.followed!==false)add("follow",{name:d.username||"",count:c})}
  else if(name==="SubscriptionEvent"){const u=d.username||"Someone";setTimeout(()=>{if(Date.now()-(gifted.get(u.toLowerCase())||0)>6e4)add("sub",{name:u,months:+d.months||1})},1500)}      // waits, so gifted subs don't show twice
  else if(name==="GiftedSubscriptionsEvent"){const to=d.gifted_usernames||[];to.forEach(u=>gifted.set(String(u).toLowerCase(),Date.now()));add("gift",{name:d.gifter_username||"Anonymous",n:to.length||1,to:to[0]})}
  else if(name==="StreamHostEvent")add("raid",{name:d.host_username||"A raid",n:+d.number_viewers||0});
  else if(name==="KicksGifted"){const n=+((d.gift||{}).amount)||0;if(n>=A.minKicks)add("kicks",{name:(d.sender||{}).username||"Someone",n})}
  else if(name==="ChatMessageEvent"){const s=d.sender||{},b=((s.identity||{}).badges||[]).map(x=>x.type),m=/^!test\s+(follow|sub|gift|raid|kicks)\b/i.exec(d.content||"");if(m&&(b.includes("broadcaster")||b.includes("moderator")||s.slug===SETTINGS.channel)){seen.clear();add(m[1].toLowerCase(),SAMPLE[m[1].toLowerCase()])}}}
const SAMPLE={follow:{count:291},sub:{name:"RunnerJay",months:4},gift:{name:"mek_bkk",n:5},raid:{name:"TriDad42",n:120},kicks:{name:"NokIRL",n:500}};
let ki=0,back=1,ok=false;
function connect(){const k=SETTINGS.chatKeys[ki%SETTINGS.chatKeys.length],w=new WebSocket("wss://ws-us2.pusher.com/app/"+k+"?protocol=7&client=js&version=8.4.0&flash=false");let at=Date.now();
  w.onmessage=e=>{at=Date.now();let m;try{m=JSON.parse(e.data)}catch{return}
    if(m.event==="pusher:connection_established")for(const c of["chatrooms."+SETTINGS.chatroomId+".v2","chatroom_"+SETTINGS.chatroomId,"channel."+SETTINGS.channelId,"channel_"+SETTINGS.channelId])w.send(JSON.stringify({event:"pusher:subscribe",data:{auth:"",channel:c}}));
    else if(m.event==="pusher_internal:subscription_succeeded"){ok=true;back=1;dbg()}
    else if(m.event==="pusher:ping")w.send('{"event":"pusher:pong","data":{}}');
    else if(m.event==="pusher:error"){ki++;dbg(e.data)}
    else if(m.event&&!m.event.startsWith("pusher")){let d=m.data;try{if(typeof d==="string")d=JSON.parse(d)}catch{return}const n=m.event.split("\\").pop();if(n!=="ChatMessageEvent")dbg("last event "+n);event(n,d||{})}};
  const ping=setInterval(()=>{if(Date.now()-at>75e3)w.close();else if(w.readyState===1)w.send('{"event":"pusher:ping","data":{}}')},3e4);
  w.onclose=()=>{clearInterval(ping);ok=false;dbg("reconnecting");setTimeout(connect,back*1000);back=Math.min(back*2,30)}}
function dbg(x){if(!P.has("debug"))return;$("dbg").style.display="block";$("dbg").textContent="Alerts: "+(ok?"connected":"not connected")+(x?" | "+x:"")}
dbg();
if(P.has("sizing")){document.body.classList.add("sizing");document.fonts.ready.then(()=>{fill("sub",{name:"Sizing mode",months:1});$("line").textContent="Resize this box, then swap the link";squeeze($("line"));$("bib").style.transform="rotate(-2deg)";$("h").style.transform="none";$("rays").style.opacity=1})}
else if(P.has("demo"))(async()=>{await document.fonts.ready;for(;;)for(const k in SAMPLE)await play(k,SAMPLE[k])})();
else connect();
