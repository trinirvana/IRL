// What the chat voice reads out, shared by the voice page and the phone overlay
const BAD=/\b(fuck\w*|cunt|nigg\w*|fagg?ot\w*|rape\w*|retard\w*|whore|bitch\w*)\b|ควย|เย็ด|หีแม่|สัส|เหี้ย|ไอ้สัตว์/i;
const isThai=t=>/[\u0E00-\u0E7F]/.test(t);
const BOTS=/^@?(botrix|nightbot|streamelements|streamlabs|moobot|kickbot|fossabot)$/i;
function clean(name,text){
  if(BOTS.test(name.trim()))return null;                             // chat bots
  if(/^!?[1-4][.)!]*$/.test(text)||text[0]==="!")return null;          // quiz answers and commands
  if(BAD.test(text)||BAD.test(name))return null;
  text=text.replace(/https?:\/\/\S+|www\.\S+|\b\S+\.(com|net|org|gg|me|co|ly)\/\S*/gi," ").replace(/:[\w-]+:/g," ").replace(/[\p{Extended_Pictographic}\u200d\ufe0f]/gu," ").replace(/(.)\1{3,}/gu,"$1$1$1").replace(/\s+/g," ").trim();
  if(!/[\p{L}\p{N}]/u.test(text))return null;
  if(text.length>180)text=text.slice(0,180);
  name=name.replace(/^@/,"").replace(/-[a-z0-9]{3,6}$/i,"").replace(/[_.\d]+/g," ").trim()||"Someone";
  return isThai(text)?name+" บอกว่า "+text:name+" says "+text}
