const P=new URLSearchParams(location.search),H=new URLSearchParams(location.hash.slice(1)),SRC=P.get("chat"),C=SETTINGS.chat,$=i=>document.getElementById(i),box=$("c");
const HOLD=+(P.get("hold")??C.holdSeconds),MAX=14;document.body.style.setProperty("--z",+P.get("size")||1);if(P.get("pos")==="top")document.body.classList.add("top");
if(P.get("look")?P.get("look")==="clear":!SRC)document.body.classList.add("clear");      // Kick is see-through unless the link says look=box
const bosses=SRC==="youtube"?YOUTUBE.bosses:SRC==="tiktok"?TIKTOK.bosses:[],norm=s=>String(s).toLowerCase().replace(/^@/,"").trim();
const rows=[];
// keep names readable on black: lift dark colours
function lift(c){const m=/^#([0-9a-f]{6})$/i.exec(c||"");let r,g,b;if(!m)return null;[r,g,b]=[0,2,4].map(i=>parseInt(m[1].slice(i,i+2),16));for(let i=0;i<12&&.3*r+.59*g+.11*b<150;i++)[r,g,b]=[r,g,b].map(x=>x+(255-x)*.16);return `rgb(${r|0},${g|0},${b|0})`}
const PAL=["#ff8d80","#ffd98f","#c9b8ff","#8fe3c0","#9fd0ff","#ffb3d9"],hue=n=>PAL[[...n].reduce((a,c)=>(a*31+c.codePointAt(0))>>>0,7)%PAL.length];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
// text with Kick emotes; web links are hidden so nobody can advertise on your stream
function body(parent,text){text=text.replace(/https?:\/\/\S+|www\.\S+|\b[\w-]+\.(com|net|org|gg|me|co|ly|tv|xyz|io)(\/\S*)?\b/gi,"[link]");let i=0;for(const m of text.matchAll(/\[emote:(\d+):([^\]]*)\]/g)){parent.append(text.slice(i,m.index));const g=new Image;g.className="e";g.alt=m[2];g.src="https://files.kick.com/emotes/"+m[1]+"/fullsize";g.onerror=()=>g.replaceWith(m[2]);parent.append(g);i=m.index+m[0].length}parent.append(text.slice(i))}
function say(d){const plainText=d.text.replace(/\[emote:\d+:([^\]]*)\]/g,"$1").trim();
  if(!plainText&&!d.text)return;if(BOTS.test(d.name))return;if(BAD.test(plainText)||BAD.test(d.name))return;
  if(!P.has("all")&&(plainText[0]==="!"||/^[1-4][.)!]*$/.test(plainText)))return;      // commands and quiz answers stay off screen
  const role=d.role||"",w=el("div","w "+role),o=el("div"),m=el("div","m"),b=el("div","b"),im=new Image;
  if(!role&&/samthailand|coach sam|trinirvana/i.test(plainText))w.classList.add("at");
  im.className="i";im.src=d.img||"coin-"+({host:"gold",mod:"lilac",sub:"gold"}[role]||"silver")+".webp";im.onerror=()=>{im.onerror=null;im.src="coin-silver.webp"};
  if(d.reply)b.append(el("span","r","Replying to "+d.reply));
  const n=el("span","n");const tag=role==="sub"&&d.tag?d.tag:{host:"Host",mod:"Mod",sub:d.months>1?"Sub "+d.months:"Sub",vip:"VIP",og:"OG"}[role];if(tag)n.append(el("em","",tag));const nm=el("span","",d.name);nm.style.color=role==="host"?"#ffe9bf":lift(d.color)||hue(d.name);n.append(nm);b.append(n);
  let t=d.text.length>260&&!d.text.includes("[emote:")?d.text.slice(0,260)+"…":d.text;body(b,t);m.append(im,b);o.append(m);w.append(o);box.append(w);
  const row={id:d.id,uid:d.uid,w,t:Date.now()};rows.push(row);requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add("on")));
  while(rows.length>MAX)rows.shift().w.remove();trim()}
function drop(f){for(let i=rows.length-1;i>=0;i--)if(f(rows[i])){rows[i].w.remove();rows.splice(i,1)}}
function leave(r){if(r.out)return;r.out=true;r.w.classList.add("bye");setTimeout(()=>drop(x=>x===r),1200)}
function trim(){setTimeout(()=>{const lim=innerHeight;while(rows.length>1&&box.scrollHeight>lim){rows.shift().w.remove()}},360)}   // oldest go first when the box is full
if(HOLD>0)setInterval(()=>{const n=Date.now()-HOLD*1000;rows.forEach(r=>r.t<n&&leave(r))},1000);
let ok=false,back=1,ki=0,last=0;
function dbg(x){if(!P.has("debug"))return;$("dbg").style.display="block";$("dbg").textContent="Chat: "+(ok?"connected":"not connected")+(last?" | last message "+new Date(last).toLocaleTimeString():"")+(x?" | "+x:"")}
function again(f){ok=false;dbg("reconnecting");setTimeout(f,back*1000);back=Math.min(back*2,30)}
function kick(){const w=new WebSocket("wss://ws-us2.pusher.com/app/"+SETTINGS.chatKeys[ki%SETTINGS.chatKeys.length]+"?protocol=7&client=js&version=8.4.0&flash=false");let at=Date.now();
  w.onmessage=e=>{at=Date.now();let m,d;try{m=JSON.parse(e.data);d=typeof m.data==="string"?JSON.parse(m.data):m.data}catch{return}const n=String(m.event).split("\\").pop();
    if(m.event==="pusher:connection_established")w.send(JSON.stringify({event:"pusher:subscribe",data:{auth:"",channel:"chatrooms."+(+P.get("room")||SETTINGS.chatroomId)+".v2"}}));
    else if(m.event==="pusher_internal:subscription_succeeded"){ok=true;back=1;dbg()}
    else if(m.event==="pusher:ping")w.send('{"event":"pusher:pong","data":{}}');
    else if(m.event==="pusher:error"){ki++;dbg(e.data)}
    else if(n==="ChatMessageEvent"){last=Date.now();dbg();const s=d.sender||{},id=s.identity||{},B=id.badges||[],has=t=>B.some(b=>b.type===t),sb=B.find(b=>b.type==="subscriber");
      const role=has("broadcaster")||s.slug===SETTINGS.channel?"host":has("moderator")?"mod":has("vip")?"vip":has("og")?"og":sb||has("founder")?"sub":"";let meta=d.metadata;try{if(typeof meta==="string")meta=JSON.parse(meta)}catch{}
      say({id:d.id,uid:s.id,name:s.username||"Someone",text:String(d.content||""),color:id.color,role,months:sb&&+sb.count,reply:meta&&meta.original_sender&&meta.original_sender.username})}
    else if(n==="MessageDeletedEvent")drop(r=>r.id===((d.message||{}).id||d.id));
    else if(n==="UserBannedEvent")drop(r=>r.uid===(d.user||{}).id);
    else if(n==="ChatroomClearEvent")drop(()=>true)};
  const p=setInterval(()=>{if(Date.now()-at>75e3)w.close();else if(w.readyState===1)w.send('{"event":"pusher:ping","data":{}}')},3e4);w.onclose=()=>{clearInterval(p);again(kick)}}
const strip=h=>new DOMParser().parseFromString(String(h).replace(/<img[^>]*alt="([^"]*)"[^>]*>/gi,"$1"),"text/html").body.textContent;
function ninja(){const id=H.get("session");if(!id)return dbg("no session in the link");const src=(SRC==="tiktok"?TIKTOK:YOUTUBE).sources,w=new WebSocket("wss://io.socialstream.ninja/join/"+encodeURIComponent(id)+"/4");
  w.onopen=()=>{ok=true;back=1;dbg()};w.onclose=()=>again(ninja);
  w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}if(m&&m.contents)m=m.contents;for(const d of Array.isArray(m)?m:[m]){if(!d||!d.chatname||!d.chatmessage||(d.event&&!/^super(chat|sticker)$/.test(d.event))||(d.type&&!src.includes(d.type)))continue;last=Date.now();dbg();
    const name=strip(d.chatname).replace(/^@/,"");say({id:d.id,uid:d.userid||name,name,text:d.textonly?String(d.chatmessage):strip(d.chatmessage),color:d.nameColor,img:/^https:/.test(d.chatimg||"")?d.chatimg:"",role:bosses.some(b=>norm(b)===norm(name))?"host":d.mod?"mod":d.membership||d.hasMembership||d.hasDonation?"sub":"",tag:d.hasDonation?strip(d.hasDonation):SRC==="youtube"?"Member":""})}}}
const hubOn=()=>{const b=new BroadcastChannel("tn-google");b.onmessage=e=>{const i=e.data&&e.data.g;if(!i)return;ok=true;last=Date.now();dbg();const s=i.snippet||{},a=i.authorDetails||{},sc=s.type==="superChatEvent"?s.superChatDetails||{}:null;if(s.type==="messageDeletedEvent")return drop(r=>r.id===(s.messageDeletedDetails||{}).deletedMessageId);if(s.type!=="textMessageEvent"&&!sc)return;
  say({id:i.id,uid:a.channelId,name:(a.displayName||"").replace(/^@/,""),text:sc?sc.userComment||"Super Chat":s.displayMessage||"",img:a.profileImageUrl,role:a.isChatOwner?"host":sc?"sub":a.isChatModerator?"mod":a.isChatSponsor?"sub":"",tag:sc?sc.amountDisplayString:""})}};
const DEMO=[{name:"RunnerJay",text:"morning from Leeds! how far today?"},{name:"mek_bkk",text:"สวัสดีครับโค้ช วันนี้วิ่งกี่โล",role:"sub",months:4},{name:"samthailand",text:"15 km easy, then coffee",role:"host"},{name:"TriDad42",text:"what's your FTP these days",role:"mod"},{name:"fastfeet",text:"Coach Sam that sunrise is unreal"},{name:"NokIRL",text:"haha same",reply:"RunnerJay"}];
if(P.has("sizing")||P.has("demo")){const s=P.has("sizing");if(s)document.body.classList.add("sizing");if(!s&&!P.has("bg"))document.body.style.background="linear-gradient(#26303a,#0f1216)";let i=0;const go=()=>say({...DEMO[i%DEMO.length],id:i,uid:i++});for(let k=0;k<(s?6:2);k++)setTimeout(go,k*(s?60:500));if(!s)setInterval(go,1700)}
else P.has("hub")?hubOn():SRC==="youtube"||SRC==="tiktok"?ninja():kick();
dbg();
