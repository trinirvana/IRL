const P=new URLSearchParams(location.search),YT=P.get("chat")==="youtube",S=YT?{...SETTINGS,...YOUTUBE}:SETTINGS,$=i=>document.getElementById(i),sleep=s=>new Promise(r=>setTimeout(r,s*1000));
const DEMO=P.has("demo"),SHOW=P.get("show")||"all",wantQuiz=SHOW!=="links",wantLinks=SHOW!=="quiz";
(P.get("pos")||"").split("-").forEach(c=>c&&document.body.classList.add(c));
const KEY=YT?"tny-":"tnq-";
const store={get(k,d){try{return JSON.parse(localStorage.getItem(KEY+k))??d}catch{return d}},set(k,v){try{localStorage.setItem(KEY+k,JSON.stringify(v))}catch{}}};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9.:]+/g," ").trim();
// scores last for one stream: they clear after 6 hours without a quiz
let scores=store.get("scores",{}),saved=store.get("at",0);if(Date.now()-saved>216e5)scores={};
let deck=store.get("deckN",0)===QUESTIONS.length?store.get("deck",[]):[];store.set("deckN",QUESTIONS.length);let count=0,round=null,skip=false,chatOK=DEMO,lastHeard=0;
function nextQuestion(){count++;if(count%5===0)return paceQuestion();if(!deck.length)deck=shuffle(QUESTIONS.map((_,i)=>i));const q=QUESTIONS[deck.pop()];store.set("deck",deck);return q}
function show(id,on){$(id).classList.toggle("on",on)}
// one thing on screen at a time
const queue=[];let busy=false;
async function pump(){if(busy)return;busy=true;while(queue.length){const j=queue.shift();try{await j.run()}catch(e){console.error(e)}await sleep(DEMO?.4:2)}busy=false}
function add(kind,run,first){if(queue.some(j=>j.kind===kind))return;first?queue.unshift({kind,run}):queue.push({kind,run});pump()}

async function quiz(){
  if(!chatOK)return;                       // no chat connection: don't ask what nobody can answer
  const [text,answers,fact]=nextQuestion(),opts=shuffle(answers.map((t,i)=>({t:String(t),ok:i===0}))),secs=DEMO?+(P.get("secs")||8):S.quizSeconds;
  $("quiz").classList.remove("done");$("q").textContent=text;$("opts").replaceChildren(...opts.map((o,i)=>{const d=document.createElement("div");d.className="o"+(o.ok?" ok":"");d.append(document.createElement("i"),Object.assign(document.createElement("b"),{textContent:i+1}),Object.assign(document.createElement("span"),{textContent:o.t}),document.createElement("em"));return d}));
  $("f1").textContent=S.callToAction;$("f2").textContent="Fastest gets bonus points";
  round={opts,votes:new Map,start:Date.now(),secs};skip=false;show("quiz",true);
  const end=round.start+secs*1000;
  while(Date.now()<end&&!skip){const left=(end-Date.now())/1000;$("time").textContent=Math.ceil(left);$("bar").style.transform="scaleX("+left/secs+")";await sleep(.1)}
  const r=round;round=null;$("time").textContent="";$("bar").style.transform="scaleX(0)";
  const right=opts.findIndex(o=>o.ok),all=[...r.votes.values()],win=all.filter(v=>v.pick===right).sort((a,b)=>a.at-b.at);
  win.forEach((v,i)=>{const s=scores[v.id]||(scores[v.id]={n:v.name,p:0});s.n=v.name;s.p+=100+(i===0?50:i===1?30:i===2?10:0)});
  store.set("scores",scores);store.set("at",Date.now());
  [...$("opts").children].forEach((d,i)=>{const n=all.filter(v=>v.pick===i).length;d.lastChild.textContent=all.length?Math.round(n/all.length*100)+"%":"";d.firstChild.style.transform="scaleX("+(all.length?n/all.length:0)+")"});
  $("quiz").classList.add("done");$("f1").textContent=win.length?"Fastest: "+win[0].name+" +150":all.length?"Nobody got it!":"Too slow! Be quick next time";$("f2").textContent=fact||"";
  await sleep(DEMO?+(P.get("hold")||5):S.answerSeconds);show("quiz",false);await sleep(.5);
  if(count%S.leaderboardEveryQuizzes===0)await board();
}
async function board(){const top=Object.values(scores).sort((a,b)=>b.p-a.p).slice(0,5);if(!top.length)return;
  $("lb").replaceChildren(...top.map((s,i)=>{const d=document.createElement("div");d.append(Object.assign(document.createElement("span"),{textContent:(i+1)+"  "+s.n}),Object.assign(document.createElement("b"),{textContent:s.p}));return d}));
  show("board",true);await sleep(DEMO?5:9);show("board",false);await sleep(.5)}
let li=store.get("li",0);
async function link(l){if(!l){l=S.links[li%S.links.length];store.set("li",++li)}const b=document.createElement("div");b.className="body";
  const el=(t,c,x)=>Object.assign(document.createElement(t),{className:c,textContent:x});b.append(el("h2","",l.title),el("p","",l.text),el("div",l.small?"a sm":"a",l.action));
  const im=new Image;im.src=l.qr||"mark.png";im.className=l.qr?"qr":"mk";$("link").replaceChildren(b,im);
  try{await im.decode()}catch{}
  show("link",true);await sleep(DEMO?5:S.linkSeconds);show("link",false);await sleep(.5)}

const cool={};
function onChat(id,name,text,boss){text=text.trim();
  if(round&&!round.votes.has(id)){const m=text.match(/^!?([1-4])[.)!]*$/);let pick=m?m[1]-1:-1;if(pick<0){const n=norm(text);if(n)pick=round.opts.findIndex(o=>norm(o.t)===n)}
    if(pick>=0){round.votes.set(id,{id,name,pick,at:Date.now()});const n=round.votes.size;$("f2").textContent=n+(n===1?" answer in":" answers in")}}
  if(text[0]!=="!")return;const c=text.slice(1).split(/\s/)[0].toLowerCase();
  if(boss){if(c==="quiz"&&wantQuiz)return add("quiz",quiz,true);if(c==="skip"){skip=true;return}if(c==="resetquiz"){scores={};store.set("scores",scores);return}}
  if(Date.now()-(cool[c]||0)<6e4&&!boss)return;
  if(c==="top"&&wantQuiz){cool[c]=Date.now();return add("board",board)}
  const l=S.links.find(x=>x.cmd===c);if(l&&wantLinks){cool[c]=Date.now();add("link-"+c,()=>link(l))}}

// YouTube chat arrives through the free Social Stream Ninja extension
const plain=h=>{const d=new DOMParser().parseFromString(String(h??""),"text/html");return (d.body.textContent||"").trim()};
function connectYT(){const id=new URLSearchParams(location.hash.slice(1)).get("session")||"";if(!id)return dbg("no session in the link");
  const w=new WebSocket("wss://io.socialstream.ninja/join/"+encodeURIComponent(id)+"/4");
  w.onopen=()=>{chatOK=true;back=1;dbg()};
  w.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch{return}if(m&&m.contents)m=m.contents;for(const d of Array.isArray(m)?m:[m]){if(!d||!d.chatname||!d.chatmessage||d.event||(d.type&&!S.sources.includes(d.type)))continue;
    const name=plain(d.chatname).replace(/^@/,""),text=d.textonly?String(d.chatmessage):plain(d.chatmessage);lastHeard=Date.now();dbg();
    onChat("y"+(d.userid||name),name,text,!!d.mod||S.bosses.some(b=>norm(b)===norm(name)))}};
  w.onclose=()=>{chatOK=false;dbg("reconnecting");setTimeout(connectYT,back*1000);back=Math.min(back*2,30)}}
let ki=0,back=1;
function connect(){const k=S.chatKeys[ki%S.chatKeys.length],w=new WebSocket("wss://ws-us2.pusher.com/app/"+k+"?protocol=7&client=js&version=8.4.0&flash=false");let ping,seen=Date.now();
  w.onmessage=e=>{seen=Date.now();let m;try{m=JSON.parse(e.data)}catch{return}
    if(m.event==="pusher:connection_established")w.send(JSON.stringify({event:"pusher:subscribe",data:{auth:"",channel:"chatrooms."+S.chatroomId+".v2"}}));
    else if(m.event==="pusher_internal:subscription_succeeded"){chatOK=true;back=1;dbg()}
    else if(m.event==="pusher:ping")w.send('{"event":"pusher:pong","data":{}}');
    else if(m.event==="pusher:error"){ki++;dbg("error "+e.data)}
    else if(m.event==="App\\Events\\ChatMessageEvent"){const d=JSON.parse(m.data),bs=((d.sender.identity||{}).badges||[]).map(b=>b.type);lastHeard=Date.now();dbg();onChat(d.sender.id,d.sender.username,d.content||"",bs.includes("broadcaster")||bs.includes("moderator")||d.sender.slug===S.channel)}};
  ping=setInterval(()=>{if(Date.now()-seen>75e3)w.close();else if(w.readyState===1)w.send('{"event":"pusher:ping","data":{}}')},3e4);
  w.onclose=()=>{clearInterval(ping);chatOK=false;dbg("reconnecting");setTimeout(connect,back*1000);back=Math.min(back*2,30)}}
function dbg(x){if(!P.has("debug"))return;$("dbg").style.display="block";$("dbg").textContent="Chat: "+(chatOK?"connected":"not connected")+(lastHeard?" | last message "+new Date(lastHeard).toLocaleTimeString():"")+(x?" | "+x:"")}
if(S.topAction)document.querySelector("#board .foot :last-child").textContent=S.topAction;
if(YT)document.body.classList.add("yt");
dbg();
if(DEMO){const names=["RunnerJay","mek_bkk","TriDad42","fastfeet","NokIRL","SomchaiRuns","gymrat99"];scores={};
  setInterval(()=>{if(round){const i=Math.random()*names.length|0;const ok=round.opts.findIndex(o=>o.ok);onChat("d"+i,names[i],String((Math.random()<.6?ok:Math.random()*4|0)+1),false)}},900);
  (async()=>{for(;;){if(wantQuiz)await quiz();if(wantLinks)await link();}})();
}else{YT?connectYT():connect();
  if(wantQuiz)setTimeout(()=>{add("quiz",quiz);setInterval(()=>add("quiz",quiz),S.quizEveryMinutes*6e4)},S.quizFirstAfterMinutes*6e4);
  if(wantLinks)setTimeout(()=>{add("link",()=>link());setInterval(()=>add("link",()=>link()),S.linkEveryMinutes*6e4)},S.linkFirstAfterMinutes*6e4)}
