const A=SETTINGS.alerts,P=new URLSearchParams(location.search),$=i=>document.getElementById(i),sleep=s=>new Promise(r=>setTimeout(r,s*1000)),n0=x=>Number(x).toLocaleString("en-US");
const mem={get(k){try{return localStorage.getItem("tna-"+k)}catch{}},set(k,v){try{localStorage.setItem("tna-"+k,v)}catch{}}};
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const KINDS=["follow","sub","gift","raid","kicks"],V={},SHOW=1.0,HIDE=6.12,END=7;
for(const k of KINDS){const v=document.createElement("video");v.src="alert-"+k+".webm?v=8";v.preload="auto";v.playsInline=true;v.volume=A.volume;const i=new Image;i.src="alert-"+k+".webp?v=8";$("m").append(v,i);V[k]={v,i}}
// what each plate says: [big, small]
const SRC=P.get("chat")||"kick",TT=SRC==="tiktok",YT=SRC==="youtube";
const TXT=YT||TT?{
  follow:d=>d.name?[d.name,YT?"ติดตามช่องแล้ว ขอบคุณครับ":"กดติดตามแล้ว ขอบคุณครับ"]:["ผู้ติดตามใหม่",d.count?"คนที่ "+n0(d.count)+" ที่จุดสตาร์ท":"ยินดีต้อนรับสู่จุดสตาร์ท"],
  sub:d=>[d.name,d.months>1?"เป็นสมาชิกมาแล้ว "+n0(d.months)+" เดือน":"สมัครสมาชิกแล้ว ยินดีต้อนรับครับ"],
  gift:d=>TT?[d.name,d.what]:[d.name,d.n>1?"แจกสมาชิกให้ "+n0(d.n)+" คน":"แจกสมาชิกให้เพื่อน"],
  raid:d=>[d.name,"แชร์ไลฟ์ให้เพื่อนแล้ว"],
  kicks:d=>[d.name,d.what]}:{
  follow:d=>d.name?[d.name,d.count?"New follower, number "+n0(d.count)+" on the start line":"New follower on the start line"]:["New follower",d.count?"Number "+n0(d.count)+" on the start line":"Welcome to the start line"],
  sub:d=>[d.name,d.months>1?n0(d.months)+" months on the team":"New subscriber, welcome to the team"],
  gift:d=>[d.name,d.n===1?(d.to?"Gifted a sub to "+d.to:"Gifted a sub"):"Gifted "+n0(d.n)+" subs to the team"],
  raid:d=>[d.name,d.n>0?"Raids with a peloton of "+n0(d.n):"Raids with the whole peloton"],
  kicks:d=>[d.name,"Powers up with "+n0(d.n)+" KICKs"]};
function squeeze(el){el.style.fontSize="";const room=$("t").clientWidth*.93,x=el.scrollWidth>$("t").clientWidth?el.scrollWidth:(()=>{const r=document.createRange();r.selectNodeContents(el);return r.getBoundingClientRect().width})();if(x>room)el.style.fontSize=parseFloat(getComputedStyle(el).fontSize)*room/x+"px"}
const graph=s=>self.Intl&&Intl.Segmenter?[...new Intl.Segmenter("th").segment(s)].map(x=>x.segment):[...s];
function fill(type,d){$("a").className=type+" on";const[b,l]=TXT[type](d);$("big").replaceChildren(...graph(String(b)).map(c=>Object.assign(document.createElement("span"),{textContent:c})));$("line").textContent=l;squeeze($("big"));squeeze($("line"))}
function still(){for(const s of $("big").children)s.style.opacity=1;$("line").style.opacity=1}
async function play(type,d){fill(type,d);const{v,i}=V[type],B=[...$("big").children],L=$("line"),an=[];
  v.currentTime=0;v.muted=false;v.volume=A.volume;
  let ok=await new Promise(r=>{const t=setTimeout(()=>r(false),3000);v.onerror=()=>{clearTimeout(t);r(false)};const go=()=>v.play().then(()=>{clearTimeout(t);r(true)});go().catch(()=>{v.muted=true;dbg("sound blocked");go().catch(()=>{clearTimeout(t);r(false)})})});
  if(ok&&calm){v.pause();ok=false}
  if(!ok){v.pause();i.className="now";still();await sleep(5);i.className="";$("a").className="";return}   // still picture if video can't play
  v.className="now";const o=v.currentTime,D=s=>Math.max(0,(s-o)*1000),run=(el,k,ms,at,e)=>an.push(el.animate(k,{duration:ms,delay:D(at),fill:"both",easing:e}));
  B.forEach((s,n)=>run(s,[{opacity:0,transform:"translateY(45%) scale(1.25)",filter:"blur(6px) brightness(2.4)"},{opacity:1,transform:"none",filter:"blur(0) brightness(1.8)",offset:.6},{opacity:1,transform:"none",filter:"blur(0) brightness(1)"}],520,SHOW+Math.min(.028,.4/B.length)*n,"cubic-bezier(.2,.8,.2,1)"));
  run(L,[{opacity:0,transform:"translateY(40%)"},{opacity:1,transform:"none"}],380,SHOW+.42,"cubic-bezier(.2,.8,.2,1)");
  await sleep(HIDE-.04-o);
  const out=[$("big"),L].map(e=>e.animate([{opacity:1,transform:"none"},{opacity:0,transform:"scaleX(.72)"}],{duration:170,fill:"both",easing:"ease-in"}));
  await sleep(END-HIDE);v.className="";$("a").className="";v.pause();[...an,...out].forEach(x=>x.cancel());await sleep(.25)}
const q=[];let busy=false;const seen=new Map,gifted=new Map;
async function add(type,d){const k=type+"|"+(d.name||d.count)+"|"+(d.what||"")+(d.n||d.months||"");if(Date.now()-(seen.get(k)||0)<8000)return;seen.set(k,Date.now());   // Kick can send the same thing twice
  if(type==="follow"&&q.length>5)return;q.push([type,d]);if(busy)return;busy=true;while(q.length){const j=q.shift();if(parent!==self)parent.postMessage({alert:true},location.origin);try{await play(...j)}catch(e){console.error(e)}if(parent!==self)parent.postMessage({alert:false},location.origin)}busy=false}
let lastCount=+mem.get("count")||0;
function event(name,d){
  if(name==="FollowersUpdated"){const c=+(d.followersCount??d.followers_count)||0,up=d.followed===true||(d.followed===undefined||d.followed===null)&&(!lastCount||c>lastCount);if(c){lastCount=c;mem.set("count",c)}if(up&&d.followed!==false)add("follow",{name:d.username||"",count:c})}
  else if(name==="SubscriptionEvent"){const u=d.username||"Someone";setTimeout(()=>{if(Date.now()-(gifted.get(u.toLowerCase())||0)>6e4)add("sub",{name:u,months:+d.months||1})},1500)}      // waits, so gifted subs don't show twice
  else if(name==="GiftedSubscriptionsEvent"){const to=d.gifted_usernames||[];to.forEach(u=>gifted.set(String(u).toLowerCase(),Date.now()));add("gift",{name:d.gifter_username||"Anonymous",n:to.length||1,to:to[0]})}
  else if(name==="StreamHostEvent")add("raid",{name:d.host_username||"A raid",n:+d.number_viewers||0});
  else if(name==="KicksGifted"){const n=+((d.gift||{}).amount)||0;if(n>=A.minKicks)add("kicks",{name:(d.sender||{}).username||"Someone",n})}
  else if(name==="ChatMessageEvent"){const s=d.sender||{},b=((s.identity||{}).badges||[]).map(x=>x.type),m=/^!test\s+(follow|sub|gift|raid|kicks)\b/i.exec(d.content||"");if(m&&(b.includes("broadcaster")||b.includes("moderator")||s.slug===SETTINGS.channel)){seen.clear();add(m[1].toLowerCase(),SAMPLE[m[1].toLowerCase()])}}}
const SAMPLE=TT?{follow:{name:"somchai.runs"},sub:{name:"nok_cycling",months:3},kicks:{name:"mek_bkk",what:"ส่ง Rose x5"},gift:{name:"TriDad42",what:"ส่ง Galaxy x1"},raid:{name:"fastfeet"}}
 :YT?{follow:{count:1280},sub:{name:"Somchai Runs",months:4},gift:{name:"Nok Cycling",n:5},kicks:{name:"TriDad42",what:"Super Chat ฿100"}}
 :{follow:{count:291},sub:{name:"RunnerJay",months:4},gift:{name:"mek_bkk",n:5},raid:{name:"TriDad42",n:120},kicks:{name:"NokIRL",n:500}};
const ALIAS={member:"sub",superchat:"kicks",share:"raid"},B=YT?YOUTUBE.bosses:TT?TIKTOK.bosses:[],norm=s=>String(s).toLowerCase().replace(/^@/,"").trim(),strip=h=>new DOMParser().parseFromString(String(h??""),"text/html").body.textContent.trim(),num=x=>+((String(x??"").replace(/,/g,"").match(/\d+(\.\d+)?/)||[0])[0]);
function command(text){const m=/^!test\s+(\w+)/i.exec(text||"");if(!m)return;const k=ALIAS[m[1].toLowerCase()]||m[1].toLowerCase();if(SAMPLE[k]){seen.clear();add(k,SAMPLE[k])}}
function total(c){const key="count-"+SRC,p=+mem.get(key)||0;if(c)mem.set(key,c);if(p&&c>p&&!named)add("follow",{count:c})}
let named=false;const gifts=new Map,shares=new Map;
// TikTok sends one gift several times while it is being tapped: wait for the end, then show it once
function tiktokGift(name,what,n,coins){const k=name+"|"+what,g=gifts.get(k)||{n:0,coins:0};g.n=Math.max(g.n,n||1);g.coins=Math.max(g.coins,coins||0);clearTimeout(g.t);g.t=setTimeout(()=>{gifts.delete(k);if(g.coins&&g.coins<A.minCoins)return;add(g.coins>=A.bigGiftCoins?"gift":"kicks",{name,what:"ส่ง "+(what||"ของขวัญ")+(g.n>1?" x"+n0(g.n):""),n:g.n})},2500);gifts.set(k,g)}
function ninjaEvent(d){const src=(TT?TIKTOK:YOUTUBE).sources;if(!d||(d.type&&!src.includes(d.type)))return;const ev=String(d.event&&d.event!==true?d.event:"").toLowerCase(),name=strip(d.chatname).replace(/^@/,""),msg=strip(d.chatmessage),sub=strip(d.subtitle),m=d.meta&&typeof d.meta==="object"?d.meta:{};
  if(ev==="subscriber_update")return total(num(typeof d.meta==="object"?d.meta&&(d.meta.total??d.meta.count):d.meta));
  if(!name)return;
  if(!ev&&!d.hasDonation){if(d.mod||B.some(b=>norm(b)===norm(name)))command(msg);return}
  if(/^(new_follower|followed|follow)$/.test(ev)){named=true;return add("follow",{name})}
  if(TT&&(ev==="gift"||d.hasDonation)){const n=+m.tiktokGiftCount||num((msg.match(/x\s*(\d+)/i)||[])[1])||1,what=String(m.giftName||(msg.match(/(?:sent|ส่ง)\s+(?:a\s+)?([^\dx][^x×]{1,24}?)(?:\s*[x×]\s*\d+|[.!]|$)/i)||[])[1]||"").trim();return tiktokGift(name,what,n,num(d.hasDonation)||(+m.coinsPerGift||0)*n)}
  if(TT&&/^shared?$/.test(ev)){if(Date.now()-(shares.get(name)||0)>6e5){shares.set(name,Date.now());add("raid",{name})}return}
  if(/^(giftpurchase|subscription_gift)$/.test(ev))return add("gift",{name,n:num(msg)||num(sub)||1});
  if(/^(sponsorship|new_subscriber|subscribe|resub|membermilestone)$/.test(ev))return add("sub",{name,months:ev==="membermilestone"||ev==="resub"?num(sub)||1:1});
  if(/^(superchat|supersticker|jeweldonation|donation)$/.test(ev)||(YT&&d.hasDonation))return add("kicks",{name,what:(ev==="supersticker"?"Super Sticker ":ev==="jeweldonation"?"":"Super Chat ")+strip(d.hasDonation)})}
function ninja(){const id=new URLSearchParams(location.hash.slice(1)).get("session");if(!id)return dbg("no session in the link");const w=new WebSocket("wss://io.socialstream.ninja/join/"+encodeURIComponent(id)+"/4");w.onopen=()=>{ok=true;back=1;dbg()};w.onclose=()=>{ok=false;dbg("reconnecting");setTimeout(ninja,back*1000);back=Math.min(back*2,30)};
  w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}if(m&&m.contents)m=m.contents;for(const d of Array.isArray(m)?m:[m]){if(d&&d.event)dbg("last event "+d.event);ninjaEvent(d)}}}
function google(){const c=new BroadcastChannel("tn-google");c.onmessage=e=>{const x=e.data||{};ok=true;if(x.subs)return total(x.subs);if(!x.g)return;const s=x.g.snippet||{},a=x.g.authorDetails||{},name=(a.displayName||"").replace(/^@/,"");dbg(s.type);
  if(s.type==="textMessageEvent"){if(a.isChatOwner||a.isChatModerator)command(s.displayMessage)}
  else if(s.type==="newSponsorEvent")add("sub",{name,months:1});
  else if(s.type==="memberMilestoneChatEvent")add("sub",{name,months:+(s.memberMilestoneChatDetails||{}).memberMonth||1});
  else if(s.type==="membershipGiftingEvent")add("gift",{name,n:+(s.membershipGiftingDetails||{}).giftMembershipsCount||1});
  else if(s.type==="superChatEvent")add("kicks",{name,what:"Super Chat "+((s.superChatDetails||{}).amountDisplayString||"")});
  else if(s.type==="superStickerEvent")add("kicks",{name,what:"Super Sticker "+((s.superStickerDetails||{}).amountDisplayString||"")})}}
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
if(P.has("sizing")){document.body.classList.add("sizing");document.fonts.ready.then(()=>{fill("sub",{name:"Sizing mode",months:1});$("line").textContent="Resize this box, then swap the link";squeeze($("line"));V.sub.i.className="now";still()})}
else if(P.has("demo"))(async()=>{document.body.style.background="linear-gradient(#26303a,#0f1216)";addEventListener("pointerdown",()=>KINDS.forEach(k=>V[k].v.muted=false));await document.fonts.ready;for(;;)for(const k in SAMPLE){parent.postMessage({alert:true},location.origin);await play(k,SAMPLE[k]);parent.postMessage({alert:false},location.origin);await sleep(1)}})();
else P.has("hub")?google():YT||TT?ninja():connect();
