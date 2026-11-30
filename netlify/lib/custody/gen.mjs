// GENERATED from public/index.html (between the @@GEN markers). Do not edit by hand:
// the server must build cases exactly the way the game does.
/* @@GEN-START */
/* ---------- scene library ---------- */
const SC={
 apartment:{label:'Apartment',place:'2nd-floor apartment, 418 Harlow St',discover:'the landlord',hide:'under the couch',outsideKind:'shoe',timerLog:false,
  w:{blunt:'brass bookend',knife:'kitchen knife',lig:'lamp cord',poison:'spiked wine',gun:'handgun'},cams:['Corner store camera','Doorbell camera across the alley'],
  walls:'M40 40H380M480 40H900V200M900 260V600H320M240 600H40V40M560 40V170M560 240V600M560 330H640M710 330H900',
  rooms:[['LIVING ROOM',60,575],['KITCHEN',580,310],['BATHROOM',580,375]],
  t:{contact:'Two wine glasses: one drained, one half full. A bottle opened last night. The victim did not drink alone.',contactCareful:'Two wine glasses, rinsed and set upside down to dry. Strange thing to find at a crime scene.',cup:'half-full wine glass',
   stageB:'Broken pane, but almost all the glass is outside on the fire escape. It was broken from inside. The desk drawers are dumped, yet the laptop and cash sit right there.',stageN:'Window intact and latched.',
   other:'Chain still on from the inside. Whoever left used another door.',entry:'Unlocked. Deadbolt opened from the inside.',outside:'A clear shoeprint in the mud on the back step.',personal:'Long hair in a brush and a second toothbrush. Someone stays here, or used to.'},
  objs:[{id:'shelf',role:'struggle',name:'Bookshelf',room:'Living room',r:[60,52,170,30]},{id:'clock',role:'timer',name:'Wall clock',room:'Living room',r:[250,58,36,36]},
   {id:'table',role:'contact',name:'Coffee table',room:'Living room',r:[240,200,120,60]},{id:'couch',role:'weaponHide',name:'Couch',room:'Living room',r:[390,240,140,60]},
   {id:'body',role:'body',name:'Victim',room:'Living room',r:[110,330,150,90]},{id:'phone',role:'phone',name:'Cell phone',room:'Living room',r:[300,410,26,40]},
   {id:'window',role:'stage',name:'Window',room:'Living room',r:[380,34,100,14]},{id:'desk',role:'filler',name:'Desk',room:'Living room',r:[390,500,150,60],f:'Bills, a laptop, a coffee ring. Nothing else of note.'},
   {id:'front',role:'otherExit',name:'Front door',room:'Living room',r:[240,594,80,14]},{id:'counter',role:'docs',name:'Kitchen counter',room:'Kitchen',r:[580,52,170,44]},
   {id:'sink',role:'cleanup',name:'Kitchen sink',room:'Kitchen',r:[770,52,110,44]},{id:'back',role:'entry',name:'Back door',room:'Kitchen',r:[886,200,14,60]},
   {id:'bsink',role:'personal',name:'Bathroom sink',room:'Bathroom',r:[780,540,100,44]},{id:'tub',role:'filler',name:'Bathtub',room:'Bathroom',r:[580,450,70,130],f:'Dry tub, shampoo bottles. Nothing here.'},
   {id:'step',role:'outside',name:'Back step',room:'Outside',r:[915,190,70,80]}]},
 motel:{label:'Motel room',place:'Room 14, Sunset Motor Inn, Hwy 3',discover:'a housekeeper',hide:'under the bed',outsideKind:'tire',timerLog:true,
  w:{blunt:'table lamp',knife:'pocketknife',lig:'phone charger cable',poison:'spiked bourbon',gun:'handgun'},cams:['Motel office camera','Gas station camera next door'],
  walls:'M40 40H300M420 40H900V600H470M370 600H40V40M640 40V200M640 270V300H900',
  rooms:[['ROOM 14',60,470],['BATHROOM',660,290],['VANITY',660,330]],
  t:{contact:'Two plastic cups and a half-empty bottle of bourbon. Both cups used.',contactCareful:'Two plastic cups, rinsed in the bathroom and slid back into their paper sleeves.',cup:'plastic cup',
   stageB:'Suitcase dumped and pawed through. But the wallet with $300 is still in the jacket on the armchair.',stageN:'Suitcase zipped and undisturbed.',
   other:'Painted shut years ago. Nobody used this.',entry:'Closed but not latched. The security bar was never set.',outside:'Fresh tire tracks in the wet gravel of the parking space beside the victim’s car.',personal:'A hair tie on the counter and a smudged handprint on the mirror.'},
  objs:[{id:'dresser',role:'struggle',name:'Dresser & TV',room:'Room',r:[60,52,200,40]},{id:'bed',role:'weaponHide',name:'Bed',room:'Room',r:[330,140,230,150]},
   {id:'night',role:'contact',name:'Nightstand',room:'Room',r:[570,150,60,60]},{id:'body',role:'body',name:'Victim',room:'Room',r:[90,300,150,90]},
   {id:'phone',role:'phone',name:'Cell phone',room:'Room',r:[270,400,26,40]},{id:'suit',role:'stage',name:'Suitcase',room:'Room',r:[420,360,120,70]},
   {id:'desk',role:'docs',name:'Desk',room:'Room',r:[60,500,170,60]},{id:'window',role:'otherExit',name:'Window',room:'Room',r:[300,34,120,14]},
   {id:'door',role:'entry',name:'Room door',room:'Room',r:[370,594,100,14]},{id:'lock',role:'timer',name:'Keycard lock',room:'Room',r:[490,530,50,40]},
   {id:'sink',role:'cleanup',name:'Bathroom sink',room:'Bathroom',r:[760,52,120,44]},{id:'shower',role:'filler',name:'Shower',room:'Bathroom',r:[790,150,90,110],f:'Towels still folded. The shower hasn’t been used.'},
   {id:'vanity',role:'personal',name:'Vanity mirror',room:'Vanity',r:[680,530,200,50]},{id:'chair',role:'filler',name:'Armchair',room:'Vanity',r:[700,360,90,80],f:'A jacket over the arm, wallet still in the pocket.'},
   {id:'lot',role:'outside',name:'Parking space',room:'Outside',r:[915,250,70,120]}]},
 office:{label:'Office',place:'9th floor, Kessler & Vine, 200 Commerce St',discover:'the night cleaner',hide:'in the supply closet',outsideKind:'shoe',timerLog:true,
  w:{blunt:'glass award',knife:'letter opener',lig:'computer cable',poison:'spiked coffee',gun:'handgun'},cams:['Lobby camera','Bank ATM camera across the street'],
  walls:'M40 40H900V200M900 260V600H40V330M40 260V40M560 40V170M560 240V420M560 490V600M560 330H900',
  rooms:[['OPEN OFFICE',70,75],['BREAK ROOM',580,310],['PRIVATE OFFICE',580,585]],
  t:{contact:'Two coffee mugs on the table, one still half full. A late meeting.',contactCareful:'Two mugs, washed and put back in the rack. Nobody here ever does that.',cup:'half-full mug',
   stageB:'The glass is shattered and sprayed outward into the open office: broken from inside. The petty cash box sits untouched on the desk.',stageN:'Glass door intact.',
   other:'Locked out at 7 PM by building rules. Nobody rode it after hours.',entry:'Propped open with a folded flyer so it wouldn’t lock.',outside:'A shoeprint in the wet grit of the loading dock below the stairwell.',personal:'A labeled lunch container, fresh prints on the handle.'},
  objs:[{id:'conf',role:'contact',name:'Conference table',room:'Open office',r:[180,100,220,100]},{id:'cubes',role:'filler',name:'Cubicles',room:'Open office',r:[200,330,240,140],f:'Monitors dark, chairs pushed in. Everyone left by six.'},
   {id:'closet',role:'weaponHide',name:'Supply closet',room:'Open office',r:[60,500,140,80]},{id:'badge',role:'timer',name:'Badge reader',room:'Open office',r:[70,170,50,40]},
   {id:'elev',role:'otherExit',name:'Elevator',room:'Open office',r:[44,262,16,66]},{id:'glass',role:'stage',name:'Glass door',room:'Private office',r:[552,420,16,70]},
   {id:'desk',role:'docs',name:'Executive desk',room:'Private office',r:[600,350,190,50]},{id:'cab',role:'struggle',name:'Filing cabinet',room:'Private office',r:[830,410,55,120]},
   {id:'body',role:'body',name:'Victim',room:'Private office',r:[620,430,150,90]},{id:'phone',role:'phone',name:'Cell phone',room:'Private office',r:[790,545,26,40]},
   {id:'fridge',role:'personal',name:'Fridge',room:'Break room',r:[600,52,70,80]},{id:'bsink',role:'cleanup',name:'Break room sink',room:'Break room',r:[760,52,120,44]},
   {id:'stair',role:'entry',name:'Stairwell door',room:'Break room',r:[886,200,14,60]},{id:'dock',role:'outside',name:'Loading dock',room:'Outside',r:[915,250,70,120]}]},
 garage:{label:'Parking garage',place:'Level P2, Meridian Tower garage',discover:'a parking attendant',hide:'in the dumpster',outsideKind:'tire',timerLog:true,
  w:{blunt:'tire iron',knife:'box cutter',lig:'tow strap',poison:'spiked coffee',gun:'handgun'},cams:['Entry gate camera','Street camera on 4th'],
  walls:'M40 40H900V250M900 370V600H40V40M200 40V120M200 190V200H40',
  rooms:[['STAIRS',60,80],['LEVEL P2',260,585]],
  t:{contact:'Driver door open. Two takeout coffees in the cup holders, one barely touched.',contactCareful:'Driver door open. The cabin smells of cleaning wipes. Handles and dash wiped spotless.',cup:'barely touched coffee cup',
   stageB:'Smashed, but the glass fell outward onto the concrete: broken from inside the car. The laptop bag is still on the seat.',stageN:'Window intact.',
   other:'',entry:'Its closer is broken, so it never latches.',outside:'Fresh tire tracks through an oily puddle on the exit ramp.',personal:'Prints all over the call-button panel.'},
  objs:[{id:'stair',role:'entry',name:'Stairwell door',room:'Level P2',r:[192,120,16,70]},{id:'pay',role:'timer',name:'Pay station',room:'Level P2',r:[260,60,60,50]},
   {id:'pwin',role:'stage',name:'Passenger window',room:'Level P2',r:[410,196,120,14]},{id:'car',role:'contact',name:'Victim’s car',room:'Level P2',r:[380,222,220,96]},
   {id:'pillar',role:'struggle',name:'Concrete pillar',room:'Level P2',r:[690,240,50,50]},{id:'body',role:'body',name:'Victim',room:'Level P2',r:[440,380,150,90]},
   {id:'phone',role:'phone',name:'Cell phone',room:'Level P2',r:[620,420,26,40]},{id:'brief',role:'docs',name:'Briefcase',room:'Level P2',r:[300,420,70,40]},
   {id:'dump',role:'weaponHide',name:'Dumpster',room:'Level P2',r:[740,520,140,60]},{id:'jsink',role:'cleanup',name:'Janitor sink',room:'Stairs',r:[60,240,90,44]},
   {id:'elev',role:'personal',name:'Elevator',room:'Level P2',r:[60,510,90,70]},{id:'cam',role:'filler',name:'Security camera',room:'Level P2',r:[820,60,50,30],f:'Points at the exit lane only. Too far to read plates.'},
   {id:'ramp',role:'outside',name:'Exit ramp',room:'Outside',r:[915,250,70,120]}]},
 townhouse:{label:'Townhouse',place:'Two-story townhouse, 27 Linden Ct',discover:'a coworker who came to check',hide:'in the coat closet',outsideKind:'tire',timerLog:true,fall:' Lying at the foot of the stairs, as if they fell.',
  w:{blunt:'cast-iron doorstop',knife:'chef’s knife',lig:'curtain tieback',poison:'spiked wine',gun:'handgun'},cams:['Neighbor’s doorbell camera','Subdivision gate camera'],
  walls:'M40 40H250M340 40H900V120M900 180V600H220M120 600H40V40M520 40V220M520 290V400M520 470V600M520 300H600M680 300H900',
  rooms:[['LIVING ROOM',60,560],['KITCHEN',540,280],['STAIR HALL',540,590]],
  t:{contact:'Two wine glasses on the dining table, one still half full. Dinner for two that never got served.',contactCareful:'Two wine glasses, washed and back in the cabinet. The table wiped down.',cup:'half-full wine glass',
   stageB:'Patio door glass shattered, but the shards are out on the patio: broken from inside. A jewelry box sits untouched on the shelf.',stageN:'Patio door closed and locked.',
   other:'Deadbolted from inside. Nobody left this way.',entry:'Garage entry door unlocked. The garage door opener was used last night.',outside:'Fresh tire tracks across the wet lawn edge of the driveway.',personal:'A spare toothbrush and a hairbrush on the hall shelf.'},
  objs:[{id:'alarm',role:'timer',name:'Alarm panel',room:'Living room',r:[60,60,50,40]},{id:'front',role:'otherExit',name:'Front door',room:'Living room',r:[250,34,90,14]},
   {id:'sofa',role:'filler',name:'Sofa',room:'Living room',r:[150,200,200,70],f:'Cushions straight. Nobody sat here last night.'},{id:'phone',role:'phone',name:'Cell phone',room:'Living room',r:[300,380,26,40]},
   {id:'desk',role:'docs',name:'Home office desk',room:'Living room',r:[60,470,170,60]},{id:'closet',role:'weaponHide',name:'Coat closet',room:'Living room',r:[400,510,110,60]},
   {id:'patio',role:'stage',name:'Patio door',room:'Living room',r:[120,594,100,14]},{id:'table',role:'contact',name:'Dining table',room:'Kitchen',r:[560,140,160,90]},
   {id:'sink',role:'cleanup',name:'Kitchen sink',room:'Kitchen',r:[760,52,120,44]},{id:'garage',role:'entry',name:'Garage door',room:'Kitchen',r:[886,120,14,60]},
   {id:'landing',role:'struggle',name:'Stair landing',room:'Stair hall',r:[740,318,140,46]},{id:'stairs',role:'filler',name:'Staircase',room:'Stair hall',r:[770,380,110,200],f:'Carpeted stairs. A loose rail bracket near the top, old and painted over.'},
   {id:'body',role:'body',name:'Victim',room:'Stair hall',r:[580,440,150,90]},{id:'mirror',role:'personal',name:'Hall shelf',room:'Stair hall',r:[540,320,150,40]},
   {id:'drive',role:'outside',name:'Driveway',room:'Outside',r:[915,100,70,120]}]},
 cabin:{label:'Lake cabin',place:'Lakeside cabin, 12 Heron Point Rd',discover:'a neighbor from across the lake',hide:'in the woodpile',outsideKind:'shoe',timerLog:true,
  w:{blunt:'fireplace poker',knife:'fillet knife',lig:'boat rope',poison:'spiked whiskey',gun:'handgun'},cams:['Marina camera','Bait shop camera on the main road'],
  walls:'M40 40H700M800 40H900V440M900 500V600H340M250 600H40V40M600 40V200M600 260V400M600 460V600M600 320H900',
  rooms:[['MAIN ROOM',60,575],['BEDROOM',620,300],['MUDROOM',620,590]],
  t:{contact:'Two glasses and a bottle of whiskey on the table. Both glasses used.',contactCareful:'Two glasses, washed and upside down on a dish towel.',cup:'second whiskey glass',
   stageB:'Bedroom window broken, but the glass lies outside in the pine needles: broken from inside. The victim’s watch is still on the nightstand.',stageN:'Bedroom window latched.',
   other:'Swollen in its frame. It hasn’t opened all season.',entry:'Porch door unlatched, wet boot marks on the threshold.',outside:'A muddy bootprint on the dock boards.',personal:'A woman’s rain jacket on the hooks and a hair clip on the bench.'},
  objs:[{id:'table',role:'contact',name:'Kitchen table',room:'Main room',r:[80,80,160,90]},{id:'sink',role:'cleanup',name:'Kitchen sink',room:'Main room',r:[270,52,110,44]},
   {id:'stove',role:'struggle',name:'Woodstove',room:'Main room',r:[420,60,80,70]},{id:'body',role:'body',name:'Victim',room:'Main room',r:[180,300,150,90]},
   {id:'phone',role:'phone',name:'Cell phone',room:'Main room',r:[380,330,26,40]},{id:'wood',role:'weaponHide',name:'Woodpile',room:'Main room',r:[420,500,140,60]},
   {id:'front',role:'otherExit',name:'Front door',room:'Main room',r:[250,594,90,14]},{id:'desk',role:'docs',name:'Writing desk',room:'Bedroom',r:[620,60,160,50]},
   {id:'win',role:'stage',name:'Bedroom window',room:'Bedroom',r:[700,34,100,14]},{id:'bed',role:'filler',name:'Bed',room:'Bedroom',r:[660,140,200,130],f:'Made. Nobody slept in it.'},
   {id:'hooks',role:'personal',name:'Mudroom hooks',room:'Mudroom',r:[620,520,120,50]},{id:'lock',role:'timer',name:'Smart lock',room:'Mudroom',r:[830,380,50,40]},
   {id:'gear',role:'filler',name:'Fishing gear',room:'Mudroom',r:[680,340,120,40],f:'Rods, a tackle box, waders. Dry. Nobody went fishing.'},
   {id:'porch',role:'entry',name:'Porch door',room:'Mudroom',r:[886,440,14,60]},{id:'dock',role:'outside',name:'Dock',room:'Outside',r:[915,400,70,140]}]}
};
const REL=[
 {k:'partner',label:'business partner',doc:'Letter from the firm’s auditor: “$182,000 unaccounted for. Findings on {K}’s accounts go to the district attorney Monday.”',docShort:'the auditor’s letter about $182,000',short:'money missing from the business',kSays:'“We had disagreements about the books. Every business does.”',iSays:'“They wanted to buy me out. I said no. That’s it.”',text:'“We settle this tonight. I’m coming over.”',visit:'dropping off paperwork'},
 {k:'ex',label:'ex-spouse',doc:'Court filing: “{V} v. {K}”, a motion to force the sale of the house. Hearing Friday.',docShort:'the court filing to force the sale of the house',short:'the divorce settlement',kSays:'“The divorce was ugly. But I didn’t hate them.”',iSays:'“We split up last year. It was mutual. Mostly.”',text:'“You don’t get to take everything. I’m on my way.”',visit:'picking up the last of my things'},
 {k:'sibling',label:'sibling',doc:'Draft will on attorney letterhead leaving everything to charity. A sticky note: “Cut {K} out. Sign Monday.”',docShort:'the draft will cutting them out',short:'the will',kSays:'“Family stuff. We’d been fighting about Mom’s house.”',iSays:'“We weren’t close. Holidays, that’s about it.”',text:'“Is it true about the will? I’m coming over.”',visit:'dropping off food'},
 {k:'coworker',label:'coworker',doc:'HR memo: termination meeting for {K} set for Friday, “based on the complaint filed by {V}.”',docShort:'the HR memo about their firing',short:'the HR complaint',kSays:'“There was a complaint. It was a misunderstanding.”',iSays:'“We were up for the same promotion. Professional rivalry.”',text:'“You’re ending my career over this? Meet me tonight.”',visit:'meeting about a project'},
 {k:'friend',label:'old friend',doc:'Handwritten IOU: “{K} owes $22,000. Due the 1st.” In the margin: “or I go to the police.”',docShort:'the $22,000 IOU',short:'the unpaid loan',kSays:'“I owed some money. I was going to pay it back.”',iSays:'“We drifted apart. Our last real talk was months ago.”',text:'“I need more time on the money. Let me come talk.”',visit:'returning a drill I borrowed'},
 {k:'neighbor',label:'neighbor',doc:'Lawsuit papers: “{V} v. {K}” over property damage, $40,000 claimed.',docShort:'the $40,000 lawsuit papers',short:'the lawsuit',kSays:'“The lawsuit was ridiculous. I wasn’t worried.”',iSays:'“We argued about my dog. Neighbor stuff.”',text:'“Drop the lawsuit. I’m coming to talk.”',visit:'borrowing a ladder'}
];
const FIRST=['Gavin','Lena','Marcus','Ruth','Dana','Elliot','Priya','Tomas','Celeste','Wade','Nora','Desmond','Ingrid','Rafael','Joelle','Curtis','Mae','Victor','Sloane','Arturo','Beatriz','Owen'];
const LAST=['Price','Ortiz','Doyle','Kemp','Hartley','Vance','Okafor','Lindqvist','Barrera','Whitlock','Sato','Mercer','Quinn','Abernathy','Delacroix','Fenn','Galloway','Ruiz','Thorne','Bishop','Reyes','Navarro'];
const ALI_K=[{c:'“I was home alone all night.”',f:A=>`Doesn’t hold up. Phone records put their phone on a tower two blocks from the scene at ${clk(A)}.`},
 {c:'“I was at the Rusty Anchor until close.”',f:A=>`Doesn’t hold up. The bartender says they left around ${clk(A-35)} and never came back.`},
 {c:'“Gym, then straight home to bed.”',f:A=>`Doesn’t hold up. A neighbor saw their car pull out at ${clk(A-20)}.`}];
const ALI_S=[{c:'“I was working the night shift at St. Mary’s.”',f:()=>'Confirmed: badge log and two coworkers put them at the hospital all night.'},
 {c:'“Family dinner across town. We stayed past midnight.”',f:()=>'Confirmed: four relatives and a restaurant receipt stamped 11:48 PM.'},
 {c:'“I was in Austin for a conference.”',f:()=>'Confirmed: hotel check-in and badge scans in Austin all evening.'}];
const ALI_W=[{c:'“Home, watching TV.”',f:t=>`Partly confirmed: their streaming account was active until ${clk(t-40)}, nothing after. Doesn’t clear them or implicate them.`},
 {c:'“Driving around to clear my head.”',f:t=>`Partly confirmed: a toll camera caught their car 30 miles out at ${clk(t+15)}. Not airtight.`}];
const COATS=['navy wool overcoat','gray fleece jacket','black leather jacket','tan canvas jacket','green parka'];
const SHOES=['leather dress shoes','work boots','running sneakers','hiking boots','loafers'];
const CARS=['silver midsize SUV','black pickup truck','white compact sedan','red hatchback','gray minivan'];
const FILE=['a 2019 bar-fight arrest','a 2021 DUI','a security-guard license','a nursing license','a teaching certificate','a concealed-carry permit'];
const TYPES={tox:{n:'Toxicology',c:1,h:48},ballistics:{n:'Ballistics',c:2,h:24},rx:{n:'Pharmacy trace',c:1,h:12},print:{n:'Fingerprint comparison',c:1,h:24},dna:{n:'DNA profile',c:2,h:48},trace:{n:'Trace and fiber',c:1,h:24},cast:{n:'Impression comparison',c:1,h:24},digital:{n:'Phone extraction',c:1,h:24},records:{n:'Records pull',c:1,h:12},blood:{n:'Blood typing',c:1,h:24}};
const TOOLS=[['examine','Examine',5],['photo','Photograph',5],['prints','Dust for prints',10],['uv','UV light',10],['collect','Collect / swab',10]];
const START=510,SCENE_END=840,DL=3*1440+18*60,BUDGET=8;
const NONE={examine:'Nothing stands out.',prints:'No usable prints here.',uv:'Nothing reacts under UV.',collect:'Nothing worth bagging here.',bodyexam:'',spatter:'No spatter here to analyze.'};
function clk(m){m=((Math.round(m)%1440)+1440)%1440;let h=Math.floor(m/60),mi=m%60,ap=h<12?'AM':'PM';h=h%12||12;return `${h}:${String(mi).padStart(2,'0')} ${ap}`}
const when=t=>`Day ${Math.floor(t/1440)+1}, ${clk(t)}`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cap=s=>s[0].toUpperCase()+s.slice(1);
const C5=m=>Math.round(m/5)*5;
function rng(seed){let a=Math.imul((seed>>>0)^0x9e3779b9,0x85ebca6b);a^=a>>>13;a=Math.imul(a,0xc2b2ae35);a^=a>>>16;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ---------- case generator ---------- */
function gen(seed,o={}){
 const r=rng(seed),P=a=>a[Math.floor(r()*a.length)],I=(a,b)=>a+Math.floor(r()*(b-a+1));
 const SH=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const scene=P(Object.keys(SC)),sc=SC[scene],wk=P(['blunt','knife','lig','poison','gun']);
 const alt=wk==='blunt'?'accident':'suicide';
 const pool=wk==='poison'?['none','careful','suicide','suicide']:['none','careful','burglary','burglary',alt,alt];
 for(let q=2;q<=(o.rank||0);q++)pool.push('careful');
 const nemCase=!!o.nem&&r()<.5;
 const staging=nemCase||o.careful?'careful':P(pool);
 const fn=SH(FIRST),ln=SH(LAST),rels=SH(REL).slice(0,4),coats=SH(COATS),shoes=SH(SHOES),sizes=SH([7,8,9,10,11,12,13]),cars=SH(CARS);
 const k=I(0,3),inn=SH([0,1,2,3].filter(i=>i!==k)),ri=inn[0],sh=inn[1];
 const tod=I(21*60,23*60+15),A=tod-I(40,75),E=tod+I(20,40);
 const aK=P(ALI_K),aS=SH(ALI_S),aW=P(ALI_W);let si=0;
 const victim=fn[4]+' '+ln[4];
 const sus=[0,1,2,3].map(i=>{
  const al=i===k?{claim:aK.c,res:aK.f(A),kind:'broken'}:i===sh?{claim:aW.c,res:aW.f(tod),kind:'partial'}:(x=>({claim:x.c,res:x.f(),kind:'confirmed'}))(aS[si++]);
  return{name:fn[i]+' '+ln[i],first:fn[i],last:ln[i],age:I(26,64),rel:rels[i],shoe:`size ${sizes[i]} ${shoes[i]}`,coat:coats[i],car:cars[i],
   plate:Array.from({length:3},()=>'ABCDEFGHJKLMNPRSTUVWXYZ0123456789'[I(0,32)]).join(''),onFile:i===ri?true:i===k?r()<.5:r()<.35,file:P(FILE),alibi:al,
   gun:i===k?'registered 9mm handgun':i===sh?'registered .38 revolver':null,rx:(i===k||i===sh)&&wk==='poison'?'prescribed a sleep sedative':null}});
 const pers=SH(['nervous','arrogant','charming','hostile']);
 sus.forEach((s,i)=>{s.pers=pers[i];s.fp={type:I(0,2),pts:Array.from({length:6},()=>({x:I(-42,42),y:I(-52,52),k:I(0,2)}))};s.dna=Array.from({length:6},()=>r());s.rifl=Array.from({length:7},()=>r())});
 if(nemCase){const N=o.nem,s=sus[k];
  for(const[f,list]of[['coat',COATS],['car',CARS]]){const oth=sus.find((x,i)=>i!==k&&x[f]===N[f]);if(oth)oth[f]=list.find(v=>v!==N[f]&&!sus.some(y=>y[f]===v))||oth[f]}
  sus.forEach((x,i)=>{if(i!==k&&x.shoe===N.shoe)x.shoe=x.shoe.replace(/^size (\d+)/,(m,n)=>'size '+((+n-6)%7+7))});
  Object.assign(s,{name:N.name,first:N.first,last:N.last,age:N.age,plate:N.plate,shoe:N.shoe,coat:N.coat,car:N.car,pers:N.pers,fp:N.fp,dna:N.dna,rifl:N.rifl})}
 const K=sus[k],nm=role=>{const o=sc.objs.find(x=>x.role===role);return o?(o.name.startsWith('Victim')?'victim’s car':o.name.toLowerCase()):''};
 const w={kind:wk,name:sc.w[wk]};
 const T=[staging==='careful'?'A visitor arrives, having called ahead from a prepaid phone':'A visitor texts ahead, then arrives',
  `They sit together at the ${nm('contact')}`,`An argument breaks out over ${K.rel.short}`,
  wk==='poison'?'The killer slips a sedative into the victim’s drink':wk==='gun'?`The victim is shot near the ${nm('struggle')}`:`The victim is attacked with the ${w.name} by the ${nm('struggle')}`];
 const wHide=wk==='poison'?'pill bottle':w.name;
 if(staging==='none')T.push(`The killer drops the ${wHide} ${sc.hide} and flees`);
 else if(staging==='suicide'||(wk==='poison'&&staging==='careful'))T.push(`The killer washes up at the ${nm('cleanup')}`);
 else T.push(`The killer washes up at the ${nm('cleanup')} and hides the ${wHide} ${sc.hide}`);
 if(staging==='burglary')T.push(`The ${nm('stage')} is broken from inside to fake a break-in`);
 if(staging==='suicide')T.push(wk==='knife'?`The ${w.name} is pressed into the victim’s hand and a typed note left`:wk==='poison'?'An empty pill bottle and a typed note are left beside the victim':wk==='gun'?'The handgun is placed by the victim’s hand and a typed note left':`The ${w.name} is arranged to look self-inflicted and a typed note left`);
 if(staging==='accident')T.push('The body is moved to look like a fall');
 if(staging==='careful')T.push('The killer wipes down every surface they touched');
 if(staging!=='none')T.push(`The killer leaves through the ${nm('entry')}`);
 const D=SH([`An intruder breaks in through the ${nm('otherExit')||nm('stage')}`,`${sus[ri].first} visits and argues with the victim`,'The victim is attacked where the body was found',
  staging==='accident'?'The victim slips and hits their head':staging==='suicide'?'The victim takes their own life':`${sus[sh].first} waits outside for the victim`]).slice(0,3);
 const tl=SH([...T.map((t,i)=>({id:'t'+i,t,ok:true,o:i})),...D.map((t,i)=>({id:'f'+i,t,ok:false}))]);
 const wn=SH(['Next-door neighbor','Dog walker','Delivery driver','Night-shift nurse','Jogger','Man in the car across the street','Teenager on a bike']),careful=staging==='careful',S2=sus[sh];
 const leads=[
  {kind:'wit',who:wn[0],text:`“I heard ${wk==='gun'?'a sharp bang':wk==='poison'?'raised voices, then nothing':'a crash and raised voices'} around ${clk(Math.round(C5(tod)))}. Then it went quiet.”`,src:null,w:0},
  {kind:'wit',who:wn[1],text:careful?`“Someone in a dark coat came out the ${nm('entry')} side around ${clk(E)}. Never saw a face.”`:`“Someone in a ${K.coat} came out the ${nm('entry')} side around ${clk(E)}, walking fast.”`,src:k,w:careful?0:1},
  {kind:'wit',who:wn[2],text:`“I saw ${S2.name}’s ${S2.car} out there that night. I’m sure of it. Well, I’d had a few. But I’m sure.”`,src:sh,w:0,shaky:true},
  {kind:'cam',who:sc.cams[0],text:`${clk(A)}: a figure in a ${K.coat} heads toward the ${nm('entry')}. Face hidden by a hood.`,src:k,w:1},
  {kind:'cam',who:sc.cams[1],text:`${clk(E+3)}: a ${K.car} pulls away fast. Plate ${careful?'unreadable in the glare':'partly visible, ends '+K.plate}.`,src:k,w:careful?1:2}];
 return{seed,scene,sc,weapon:w,staging,sus,k,ri,sh,victim,tod,A,E,rain:START+I(50,120),tl,nTrue:T.length,leads,nem:nemCase?o.nem:null,vdna:Array.from({length:6},()=>r()),
  stageAns:(staging==='none'||staging==='careful')?'none':staging,spat:(()=>{const a=P([30,35,40,45,50,55]);return{a,d:+(5/Math.tan(a*Math.PI/180)).toFixed(1),s:[0,1,2].map(()=>+(Math.sin(a*Math.PI/180)+(r()-.5)*.04).toFixed(2))}})()};
}


/* ---------- career rules (shared with the server) ---------- */
const RANKS=[['Rookie Tech',-1e9],['Field Tech',150],['Senior CSI',400],['Lead Investigator',800],['Lab Director',1400]];
const NICKS=['The Housekeeper','The Ghost','The Guest','The Gentleman','The Tidy One'],CARDS=['single white chess pawn','folded paper crane','queen of spades playing card','pressed white lily'];
function rankOf(rep){let r=0;RANKS.forEach(([n,m],i)=>{if(rep>=m)r=i});return r}
const MUTS={storm:{name:'Early Storm',blurb:'Rain rolls in 40 minutes after you arrive.'},solo:{name:'Lone Wolf',blurb:'No partner. You read the scene yourself.'},
 budget:{name:'Budget Cuts',blurb:'Half the usual lab budget.'},backlog:{name:'Lab Backlog',blurb:'Every lab test takes a day longer.'},
 tough:{name:'Tough Jury',blurb:'The jury needs 75% to convict.'},clean:{name:'Clean Freak',blurb:'The killer wiped everything down.'},
 short:{name:'Short Leash',blurb:'The chief pulls you off the scene at noon.'}};
const SCORE_PARTS={sus:[0,25],ver:[0,20],st:[0,10],tl:[0,15],ded:[0,5,10,15],sp:[0,15]};
/** Apply one finished case to a career. Same rules in the game and on the server. */
function careerStep(car,tot,win,guilty,C){car={rep:0,streak:0,cases:0,wins:0,nem:null,...car};const before=car.rep,rb=rankOf(before);let d=tot-50;
 if(win){car.streak++;car.wins++;d+=Math.min(30,(car.streak-1)*5)}else{car.streak=0;d=Math.min(d,guilty?-60:-30)}
 let nemNote='';if(C.nem){if(win){d+=60;nemNote='caught';car.nem=null}else{car.nem={...car.nem,esc:(car.nem.esc||1)+1};nemNote='again'}}
 else if(!win&&C.staging==='careful'){const K=C.sus[C.k];car.nem={name:K.name,first:K.first,last:K.last,age:K.age,plate:K.plate,shoe:K.shoe,coat:K.coat,car:K.car,pers:K.pers,fp:K.fp,dna:K.dna,rifl:K.rifl,nick:NICKS[C.seed%NICKS.length],card:CARDS[C.seed%CARDS.length],esc:1};nemNote='new'}
 car.rep=Math.max(-100,before+d);car.cases++;return{car,d,rb,ra:rankOf(car.rep),nemNote,before}}
/** Options a case is built with: a weekly case ignores career rank and nemesis. */
const genOpts=(week,muts,car)=>week?{rank:0,nem:null,careful:(muts||[]).includes('clean')}:{rank:rankOf((car||{}).rep||0),nem:(car||{}).nem||null};
/* @@GEN-END */
export { gen, genOpts, careerStep, rankOf, RANKS, MUTS, SCORE_PARTS, NICKS, CARDS, START };
