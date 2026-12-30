// ADD YOUR OWN: ["Question", ["right answer","wrong","wrong","wrong"], "Fun fact"],
// The right answer ALWAYS goes first here. The overlay shuffles them on screen.
const QUESTIONS = [
// Triathlon
["How far is the swim in a full-distance triathlon?",["3.8 km","1.9 km","2.5 km","5 km"],"Then 180 km on the bike and a full marathon."],
["How long is the bike leg in a full-distance triathlon?",["180 km","90 km","120 km","200 km"],"That's 112 miles before the marathon starts."],
["What comes after 180 km of cycling in a full-distance triathlon?",["A full marathon","A half marathon","A 10 km run","A 5 km swim"],"All 42.2 km of it."],
["What is the correct order in a triathlon?",["Swim, bike, run","Run, swim, bike","Bike, swim, run","Swim, run, bike"],"The swim goes first while everyone is fresh, which is safer."],
["Where did the first Ironman race take place, in 1978?",["Hawaii","California","Australia","France"],"Only 15 people started it."],
["What does T1 mean in triathlon?",["Swim-to-bike change","First training week","First hour of racing","Bike-to-run change"],"T2 is the change from bike to run."],
["How far is the run in an Olympic-distance triathlon?",["10 km","5 km","15 km","21.1 km"],"It follows a 1.5 km swim and 40 km bike."],
["How far is the swim in an Olympic-distance triathlon?",["1.5 km","750 m","3 km","3.8 km"],"Half that distance is a sprint triathlon swim."],
["At which Olympics did triathlon make its debut?",["Sydney 2000","Atlanta 1996","Athens 2004","Beijing 2008"],"The swim was in Sydney Harbour."],
["What is a 'brick' session?",["Bike then run, back to back","A heavy leg day","Two swims in one day","Running with a weight vest"],"It teaches your legs to run when they feel like jelly."],
["In a non-drafting triathlon, what is banned on the bike?",["Riding close behind someone","Drinking water","Overtaking","Wearing sunglasses"],"Drafting saves a lot of energy, so you can get a time penalty."],
["What was Coach Sam's Thai iron-distance record?",["9:28:49","10:15:30","8:45:10","11:02:22"],"He set it on his first attempt."],
["What total distance is a 70.3 race named after?",["70.3 miles","70.3 km","70.3 laps","70.3 minutes"],"It's half of the full distance, 140.6 miles."],
// Running
["How long is a marathon?",["42.195 km","40 km","41.5 km","45 km"],"That's 26.2 miles."],
["How long is a half marathon, to one decimal place?",["21.1 km","20.0 km","22.5 km","25.0 km"],"Exactly half of 42.195 km."],
["What does 'PB' mean to a runner?",["Personal best","Pace band","Power break","Post-race beer"],"Americans often say PR, personal record."],
["What is a 'negative split'?",["Second half faster than the first","Quitting halfway","Running downhill","Walking every other km"],"It's a smart way to pace a long race."],
["Who was the first man to run a marathon under 2 hours, in a special 2019 event?",["Eliud Kipchoge","Haile Gebrselassie","Mo Farah","Kenenisa Bekele"],"He ran 1:59:40 in Vienna. It didn't count as a record."],
["Who first broke the 4-minute mile in 1954?",["Roger Bannister","Sebastian Coe","Jesse Owens","Emil Zatopek"],"3:59.4, and he was a medical student."],
["What does 'carb loading' help you store?",["Glycogen","Protein","Vitamin C","Calcium"],"Glycogen is your muscles' quick fuel."],
["What do runners call suddenly running out of energy in a marathon?",["Hitting the wall","Dropping the anchor","Breaking the line","Going offside"],"It often happens around 30 km or later."],
["Which city hosts the oldest annual marathon?",["Boston","London","New York","Berlin"],"It started in 1897."],
["How many laps of a standard outdoor track make 5,000 m?",["12.5 laps","10 laps","15 laps","20 laps"],"One lap in lane 1 is 400 m."],
["How many laps of a standard outdoor track make 10,000 m?",["25 laps","20 laps","30 laps","40 laps"],"A bell rings for the last one."],
["What is Usain Bolt's 100 m best?",["9.58 seconds","9.69 seconds","9.79 seconds","9.48 seconds"],"Berlin, 2009."],
["Which country is Usain Bolt from?",["Jamaica","USA","Trinidad and Tobago","Bahamas"],"He won 8 Olympic gold medals."],
["Easy runs should let you do what?",["Hold a conversation","Sprint any time","Hold your breath","Feel sore after"],"If you can't talk, slow down."],
["What does running 'cadence' measure?",["Steps per minute","Heartbeats per minute","Metres climbed","Breaths per km"],"Counting for 30 seconds and doubling works."],
// Hybrid racing
["How many 1 km runs are there in a HYROX race?",["8 runs","5 runs","6 runs","10 runs"],"One before each of the 8 workout stations."],
["What is the first workout station in HYROX?",["SkiErg","Sled push","Rowing","Wall balls"],"1,000 m on it, straight after the first run."],
["What is the last station in HYROX?",["Wall balls","Burpee broad jumps","Farmers carry","Sled pull"],"The finish line is right after them."],
["How far do you row in a HYROX race?",["1,000 m","500 m","2,000 m","1,500 m"],"It's station 5, just past halfway."],
["How far are the burpee broad jumps in HYROX?",["80 m","50 m","100 m","40 m"],"Many racers say it's the one they dread."],
["How far is the farmers carry in HYROX?",["200 m","100 m","400 m","50 m"],"Good grip saves you here."],
["How far are the sandbag lunges in HYROX?",["100 m","50 m","80 m","200 m"],"Then only one run and the wall balls are left."],
["Which country did HYROX start in?",["Germany","USA","UK","Australia"],"The first race was in Hamburg."],
// Football
["How many players does a football team have on the pitch?",["11 players","10 players","9 players","12 players"],"That includes the goalkeeper."],
["Who won the men's football World Cup in 2022?",["Argentina","France","Brazil","Croatia"],"They beat France on penalties after 3-3."],
["Who won the men's football World Cup in 2018?",["France","Croatia","Belgium","Germany"],"4-2 against Croatia in Moscow."],
["Who scored a hat-trick in the 2022 World Cup final?",["Kylian Mbappé","Lionel Messi","Olivier Giroud","Julián Álvarez"],"And his team still lost."],
["Which country hosted the 2022 men's World Cup?",["Qatar","Russia","UAE","South Africa"],"It was played in November and December because of the heat."],
["Which country won the first men's World Cup in 1930?",["Uruguay","Brazil","Argentina","Italy"],"They were the hosts too."],
["Which team was nicknamed 'The Invincibles' in 2003-04?",["Arsenal","Chelsea","Manchester United","Liverpool"],"38 league games, no defeats."],
["Which club shocked everyone by winning the Premier League in 2016?",["Leicester City","West Ham","Everton","Southampton"],"They started at odds of 5,000 to 1."],
["How far is the penalty spot from the goal?",["11 metres","9 metres","13 metres","16 metres"],"12 yards in the original rules."],
["What do you get for a second yellow card in one match?",["A red card","A warning","A penalty","A 10-minute rest"],"Then your team plays a man down."],
["Which club plays home games at Anfield?",["Liverpool","Everton","Leeds United","Newcastle"],"Everton played there first, before Liverpool existed."],
["Which club plays home games at Old Trafford?",["Manchester United","Manchester City","Aston Villa","Tottenham"],"It's called the Theatre of Dreams."],
["Which player is known as 'CR7'?",["Cristiano Ronaldo","Ronaldinho","Carlos Ruiz","Casemiro"],"His initials and shirt number."],
["In which country is the club Boca Juniors?",["Argentina","Brazil","Chile","Spain"],"Their big rivals are River Plate."],
// World sports
["How many rings are on the Olympic flag?",["5 rings","4 rings","6 rings","7 rings"],"They stand for five parts of the world."],
["How often are the Summer Olympics held?",["Every 4 years","Every 2 years","Every 3 years","Every 5 years"],"The Winter Games fall halfway between."],
["Which city hosted the 2024 Summer Olympics?",["Paris","Tokyo","Los Angeles","London"],"Triathletes swam in the Seine."],
["Which city hosts the 2028 Summer Olympics?",["Los Angeles","Brisbane","Paris","Rome"],"It will be the city's third time."],
["Who has won the most Olympic medals ever?",["Michael Phelps","Usain Bolt","Larisa Latynina","Carl Lewis"],"28 medals, 23 of them gold."],
["What colour jersey does the Tour de France leader wear?",["Yellow","Green","White","Red"],"Green is for the points leader."],
["What does the polka-dot jersey mean in the Tour de France?",["Best climber","Best sprinter","Youngest rider","Last place"],"It's red dots on white."],
["Which Grand Slam is played on clay?",["French Open","Wimbledon","US Open","Australian Open"],"Rafael Nadal won it 14 times."],
["Which Grand Slam is played on grass?",["Wimbledon","French Open","US Open","Australian Open"],"Players must wear almost all white."],
["What is a score of zero called in tennis?",["Love","Nil","Duck","Blank"],"In cricket, zero is a duck."],
["How many points is a shot from behind the arc in basketball?",["3 points","2 points","4 points","1 point"],"The NBA added it in 1979."],
["Which team did Michael Jordan win six NBA titles with?",["Chicago Bulls","LA Lakers","Boston Celtics","Miami Heat"],"Two sets of three in a row."],
["How many players per team are on court in basketball?",["5 players","6 players","7 players","4 players"],"Volleyball has 6."],
["What is it called when a bowler knocks down all pins with the first ball?",["A strike","A spare","A turkey","A split"],"Three in a row is a turkey."],
["What is one shot under par on a golf hole called?",["A birdie","An eagle","A bogey","An albatross"],"Two under is an eagle."],
["What do you call three strikes in baseball?",["An out","A walk","A home run","A foul"],"Four balls gives you a walk."],
["How many points is a try worth in rugby union?",["5 points","4 points","6 points","3 points"],"Then you kick for 2 more."],
["What is Muay Thai known as?",["The art of eight limbs","The gentle way","The empty hand","The sweet science"],"Fists, elbows, knees and shins."],
["Which boxer said he'd 'float like a butterfly, sting like a bee'?",["Muhammad Ali","Mike Tyson","Joe Frazier","George Foreman"],"He was born Cassius Clay."],
["In which sport would you do a 'slam dunk'?",["Basketball","Tennis","Volleyball","Badminton"],"The rim is 3.05 m high."],
["What do F1 drivers get waved at them when the race ends?",["Chequered flag","Red flag","Blue flag","Yellow flag"],"A red flag stops the race."],
["Which F1 driver was nicknamed 'The Iceman'?",["Kimi Räikkönen","Mika Häkkinen","Fernando Alonso","Sebastian Vettel"],"'Leave me alone, I know what I'm doing.'"],
["How long is an Olympic swimming pool?",["50 m","25 m","100 m","33 m"],"One length is half a lap."],
["Which swimming stroke is usually the fastest?",["Front crawl","Butterfly","Backstroke","Breaststroke"],"Breaststroke is the slowest."],
["Which country is famous for sumo wrestling?",["Japan","China","Mongolia","South Korea"],"The top rank is yokozuna."]
];
// Endless pace questions, worked out fresh every time, so the quiz never runs dry.
function paceQuestion(){
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), f=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,"0");return h?h+":"+String(m).padStart(2,"0")+":"+x:m+":"+x};
  const pace=r(48,84)*5, t=r(0,2);
  if(t===2){const k=r(5,9)*5, h=r(2,5), a=k*h; return ["You ride at "+k+" km/h for "+h+" hours. How far do you go?",[a+" km",(a-k/5|0)+" km",(a+10)+" km",(a+k)+" km"],k+" x "+h+" = "+a]}
  const d=[5,10][t], total=pace*d, w=[-15,10,20].map(x=>pace+x);
  return Math.random()<.5 ? ["You run "+d+" km in "+f(total)+". What's your pace per km?",[f(pace),...w.map(f)],"Total time divided by "+d+"."]
    : ["You hold "+f(pace)+" per km for "+d+" km. What's your finish time?",[f(total),...w.map(x=>f(x*d))],"Pace times "+d+"."];
}
