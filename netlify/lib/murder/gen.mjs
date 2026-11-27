// GENERATED from public/index.html by the build script. Do not edit by hand:
// the server must build cases exactly the way the game does.
/* @@GEN-START */
/* ---------- word banks ---------- */
const FIRST=["Alma","Boyd","Carla","Dennis","Edith","Floyd","Greta","Harlan","Imogen","Jasper","Kendra","Lyle","Marta","Nolan","Opal","Percy","Quinn","Rhea","Silas","Tessa","Ulric","Vera","Wade","Xenia","Yusuf","Zelda","Anton","Bianca","Curtis","Dalia","Emmett","Freya","Gideon","Hattie","Ivan","Joan","Karl","Lena","Milo","Nadia","Otis","Petra","Reuben","Sonja","Tobias","Una","Victor","Willa"];
const LAST=["Abbott","Brandt","Calloway","Drummond","Easley","Fenwick","Garrity","Holloway","Ibarra","Jessup","Kowalski","Lindqvist","Marchetti","Novak","Oyelaran","Pruitt","Quaid","Rasmussen","Sandoval","Thackeray","Underhill","Vance","Whitlock","Yarrow","Zamora","Ashby","Bellweather","Crane","Dufresne","Eckhart","Falk","Grieve","Hask","Ingram","Jarvis","Keene","Lowry","Moss","Nash","Orr","Pell","Rook","Stroud","Tully","Voss","Wren"];
const CITY_A=["Harrow","Black","Ash","Mill","Grey","Cold","Stone","Marrow","Fenn","Lark","Dun","Wolf","Salt","Iron","Briar","Hollow"];
const CITY_B=["gate","water","ford","haven","field"," Point"," Falls"," Crossing","mouth","bridge","wick"," Harbor"];
const DISTRICTS=["Canal Row","Tannery Flats","Saint Brigid","Northgate","The Shambles","Orchard Hill","Dockside","Foundry Park","Lantern Quarter","Pike's End","Ropewalk","Old Rectory","Cinder Yard","Marlowe Heights"];
const OCC=[["surgical technician","medical"],["veterinary assistant","medical"],["hospice nurse","medical"],
["butcher","butchery"],["slaughterhouse line worker","butchery"],["fishmonger","butchery"],
["auto mechanic","mechanical"],["machinist","mechanical"],["elevator repair tech","mechanical"],
["tugboat deckhand","maritime"],["rigger","maritime"],["sailmaker","maritime"],
["pharmacist","chemical"],["lab technician","chemical"],["pest control operator","chemical"],
["hunting guide","outdoors"],["taxidermist","outdoors"],["game warden","outdoors"],
["tailor","textile"],["upholsterer","textile"],["costume maker","textile"],
["electrician","electrical"],["lineman","electrical"],["alarm installer","electrical"]];
const FIELD={medical:"clinical or medical training",butchery:"butchery or meat-cutting work",mechanical:"a mechanical trade",maritime:"rope and rigging work",chemical:"chemistry or pharmacy access",outdoors:"hunting or field-dressing experience",textile:"sewing or upholstery work",electrical:"an electrical trade"};
const FIELD_HINT={medical:"The cuts were placed with anatomical confidence. Whoever did this has had clinical or medical training.",butchery:"The body was handled the way a carcass is broken down. This is someone used to butchery or meat-cutting work.",mechanical:"Machine grease in the wounds and tool marks from a torque wrench. The killer works a mechanical trade.",maritime:"The bindings use a rolling hitch and a perfect bowline. This is someone who does rope and rigging work for a living.",chemical:"Tox screen shows a compound you can't buy over a counter. The killer has chemistry or pharmacy access.",outdoors:"The technique mirrors field dressing. The killer has hunting or field-dressing experience.",textile:"Wounds were closed with a neat locked blanket stitch in waxed thread. The killer does sewing or upholstery work.",electrical:"Burn marks from a modified transformer and expertly stripped wire. The killer works an electrical trade."};
const HEIGHT=["short","average","tall"],BUILD=["slight","medium","heavyset"];
const HAIR=["black","dark brown","light brown","blond","red","gray","white"];
const BLOOD=["O+","A+","B+","AB+","O-","A-"];
const HABITS=[["smokes unfiltered cigarettes","Three unfiltered cigarette butts ground into the dirt a few yards from the body."],["smokes menthols","A menthol cigarette butt, smoked down to the filter, left at the scene."],["chews cinnamon gum","A wad of cinnamon gum pressed onto a nearby railing, still fresh."],["chews toothpicks","Splintered, chewed toothpicks scattered where the killer stood waiting."],["uses chewing tobacco","Dark spit stains from chewing tobacco beside the body."],["smokes clove cigarettes","The stub of a clove cigarette. The smell still hangs around the scene."],["eats sunflower seeds","A small pile of sunflower seed shells where someone stood watching."]];
const VCOL=["white","black","rust-red","navy","green","silver"],VTYPE=["panel van","pickup","station wagon","sedan","hatchback","box truck"];
const ALLVEH=VCOL.flatMap(c=>VTYPE.map(v=>c+" "+v));
const METHODS=["ligature strangulation","a single stab wound under the ribs","blunt force trauma to the back of the skull","an injected overdose","a deep incision across the throat","suffocation"];
const SIGS=["A playing card was tucked into the victim's left shoe.","The victim's watch was stopped and set to 3:15.","Both eyes were covered with antique coins.","A pressed flower was placed in the victim's mouth.","The victim's hands were bound and folded as if in prayer.","A page torn from a hymnal was pinned to the coat.","The victim's shoes were removed and placed neatly side by side.","A chalk circle was drawn around the body.","A lock of the victim's hair was cut and taken.","The victim's face was washed clean and the hair combed.","A paper boat was left on the chest.","The victim's pockets were filled with river stones.","A single key, fitting no known lock, was tied around the wrist.","A strip of red thread was wound around the ring finger.","A child's marble was left in each palm.","The victim was wrapped in a clean white sheet.","A candle stub was burned down beside the head.","A bus transfer dated the day before was folded into the collar."];
const VTYPES=[["night-shift workers",["night nurse","security guard","bakery worker","janitor","dispatcher"]],["people who lived alone",["retired teacher","bookkeeper","piano tuner","librarian","widowed pensioner"]],["hitchhikers and drifters",["seasonal picker","drifter","runaway","traveling salesman","busker"]],["late-night bar regulars",["bartender","dockworker","cab driver","musician","short-order cook"]],["joggers and dog walkers",["dental hygienist","law clerk","postal carrier","schoolteacher","florist"]],["people who had recently been in the newspaper",["lottery winner","local councilman","prize-winning gardener","acquitted defendant","spelling bee judge"]],["commuters on the last train",["typist","insurance adjuster","student","waitress","usher"]],["door-to-door callers",["census taker","meter reader","missionary","encyclopedia salesman","charity collector"]]];
const LOCS=["under a railway arch","in a drained canal lock","behind a shuttered cinema","in a church vestibule","on an allotment garden path","in a parking structure stairwell","beside a storm drain outfall","in an abandoned greenhouse","at a bus shelter","in a laundromat after closing","on a footbridge","in a freight yard"];
const MOTIVES=["believed each victim had been 'chosen' by a pattern only they could see in the classified ads","was re-enacting, over and over, the night a parent walked out","kept a ledger of people who had slighted strangers in public and worked through it","was convinced the city was 'overdue' and that each death postponed a flood","wanted a detective, any detective, to finally notice their work","had been rehearsing since childhood on animals and simply ran out of patience","believed the signature was a gift, and could not understand why no one thanked them","killed whenever a letter to an estranged sibling came back unopened","was collecting what they called 'quiet faces'","had convinced themselves the victims asked for it in dreams"];
const MON_B=["Lamplighter","Tailor","Collector","Shepherd","Choirmaster","Watchmaker","Ferryman","Gardener","Archivist","Sandman","Cartographer","Undertaker","Locksmith","Chaplain","Night Clerk","Beekeeper","Bellringer","Tallyman"];
const MON_A=["Quiet","Patient","Midnight","Sunday","Hollow","Gentle","Pale","Polite"];
const FLAGS=["Flagged by an anonymous tip line call.","Stopped by patrol two blocks from the first scene.","Prior complaint for following a stranger home.","Works within sight of one of the dump sites.","Named by a neighbor who 'never liked the look of them'.","Seen arguing with the first victim a week before.","Called in asking a few too many questions about the case.","Vehicle ticketed near a scene on the night in question."];
const TYPES={
 planner:{label:"Methodical planner",desc:"Kills on a fixed schedule and rotates through the same districts in order. Leaves very little at a scene and gives nothing away under questioning."},
 impulsive:{label:"Impulsive",desc:"No schedule at all. Usually follows a district rotation but breaks it on a whim. Sloppy, and likely to crack in an interview room."},
 showman:{label:"Attention seeker",desc:"Wants an audience. Writes to you the day before a strike and names the district. The hard part is telling the real letters from the cranks."},
 escalator:{label:"Escalating",desc:"The gap between murders gets shorter every time. The district rotation holds, but the clock is running down."}};
const TELL={planner:"No reaction at all. Not even curiosity.",impulsive:"Went rigid. A knee started bouncing under the table.",showman:"Smiled, then covered it with a cough.",escalator:"Asked, too quickly, how many that makes now."};
const NEUTRAL=["Looked confused, then a little sick.","Asked if that was really true.","Shook their head and said nothing.","Wanted to know why you were telling them this."];
const SLIP={planner:.1,impulsive:.55,showman:.5,escalator:.3};
const LETTERS=[
 s=>`Detective. Twelve names on your wall and you keep looking past mine. Here is what you kept from the papers: ${s} Now you know this is really me.`,
 s=>`I read about myself every morning and they get it wrong every time. They do not know this, but you do: ${s}`,
 s=>`You are tired. I can tell from the photographs. Check your own files if you doubt who is writing: ${s}`,
 s=>`People are locking their doors because of me. I want credit for the details. ${s} That part is mine.`];
const RANKS=[["Detective",0,"No perks yet."],["Detective Sergeant",150,"One extra hour each day."],["Lieutenant",400,"Background checks take 2 hours instead of 3."],["Captain",800,"Judges grant your warrants on less evidence."],["Chief Inspector",1400,"A second extra hour each day."]];

/* ---------- seeded generation ---------- */
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const FOR=["shoe","blood","hair","habit","hand"];
const decade=a=>Math.floor(a/10)*10+"s";
const cap=s=>s[0].toUpperCase()+s.slice(1);
function clueText(kind,trait,val){
  if(kind==="Forensics")return{shoe:`Partial shoe impression lifted near the body. Size ${val}.`,blood:`Foreign blood under the victim's fingernails. Type ${val}.`,hair:`A single ${val} hair on the victim's collar that isn't theirs.`,habit:(HABITS.find(h=>h[0]===val)||[])[1],hand:`The direction of the injuries points to a ${val}-handed attacker.`}[trait];
  if(kind==="Autopsy")return{field:FIELD_HINT[val],build:`Bruise spacing and the force involved point to an attacker of ${val} build.`,height:`Wound trajectory indicates an attacker of ${val} height.`}[trait];
  if(kind==="Letter")return{hand:`Lab note on a letter: ink drag shows the writer is ${val}-handed.`,field:`Lab note on a letter: the paper carries traces consistent with ${FIELD[val]}.`,habit:`Lab note on a letter: residue on the page shows the writer ${val}.`}[trait];
  if(kind==="Survivor")return{height:`The survivor is certain the attacker was of ${val} height.`,hair:`The survivor saw ${val} hair when the attacker's hood slipped.`,vehicle:`The attacker fled in a ${val}. A patrol officer saw it too.`}[trait];
  return{vehicle:`"There was a ${val} parked with its lights off. I remember thinking it was odd."`,age:`"Somebody in their ${val}, I'd say. Walked off fast."`,height:`"Whoever it was looked ${val==="average"?"about average height":val} to me."`,build:`"${cap(val)} build, I think. Had a hood up."`,hair:`"I caught a glimpse of ${val} hair under the cap."`}[trait];
}
function generate(seed){
  const r=rng(seed),pick=a=>a[Math.floor(r()*a.length)],int=(a,b)=>a+Math.floor(r()*(b-a+1));
  const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const city=pick(CITY_A)+pick(CITY_B),districts=shuf(DISTRICTS).slice(0,6),used=new Set();
  const name=()=>{let n;do{n=pick(FIRST)+" "+pick(LAST)}while(used.has(n));used.add(n);return n};
  const person=()=>{const o=pick(OCC);return{name:name(),age:int(24,63),occ:o[0],field:o[1],height:pick(HEIGHT),build:pick(BUILD),hair:pick(HAIR),district:pick(districts),shoe:int(7,13),blood:pick(BLOOD),hand:r()<.25?"left":"right",habit:pick(HABITS)[0],vehicle:pick(ALLVEH),flag:pick(FLAGS)}};
  const type=pick(Object.keys(TYPES));
  const killer=person();killer.killer=true;killer.alibi=[0,0,0,0,0,0,0,0,0];
  const others=[];
  while(others.length<11){const p=person();if(FOR.filter(t=>p[t]!==killer[t]).length>=2){p.alibi=killer.alibi.map(()=>r()<.3?1:0);others.push(p)}}
  const suspects=shuf([killer,...others]);
  suspects.forEach(s=>{const tr=pick(["shoe","habit","hand","vehicle"]);
    const pool={shoe:[7,8,9,10,11,12,13],habit:HABITS.map(h=>h[0]),hand:["left","right"],vehicle:ALLVEH}[tr].filter(v=>v!==s[tr]);
    const lie=s.killer?true:r()<.12,alt=pick(pool),nerv=r()<.2,tell=pick(Object.values(TELL)),neu=pick(NEUTRAL),sl=r();
    s.talk={trait:tr,claim:lie?alt:s[tr],react:s.killer?TELL[type]:nerv?tell:neu,slip:!!s.killer&&sl<SLIP[type]}});
  const vt=pick(VTYPES),sig=pick(SIGS);
  const mo={type,method:pick(METHODS),sig,vtype:vt[0],motive:pick(MOTIVES),moniker:("The "+(r()<.5?pick(districts):pick(MON_A))+" "+pick(MON_B)).replace("The The ","The ")};
  const fo=shuf(FOR),ao=shuf(["field","build","height"]),wo=shuf(["vehicle","age","height","build","hair"]);
  const kv=t=>t==="age"?decade(killer.age):killer[t];
  const wrong=t=>pick({vehicle:ALLVEH,age:["20s","30s","40s","50s","60s"],height:HEIGHT,build:BUILD,hair:HAIR}[t].filter(v=>v!==kv(t)));
  const mk=(src,trait,val,sure)=>({src,trait,val,sure,text:clueText(src,trait,val)});
  const cyc=shuf(districts).slice(0,int(2,4)),victims=[];
  for(let i=0;i<9;i++){
    const wt=wo[i%5],ok=r()<.75,stray=r()<.3,rd=pick(districts);
    const scene=type==="planner"?[mk("Forensics",fo[i%5],killer[fo[i%5]],true)]:[mk("Forensics",fo[(2*i)%5],killer[fo[(2*i)%5]],true),mk("Forensics",fo[(2*i+1)%5],killer[fo[(2*i+1)%5]],true)];
    victims.push({name:name(),age:int(19,71),occ:pick(vt[1]),district:type==="impulsive"&&stray?rd:cyc[i%cyc.length],loc:pick(LOCS),scene,
      autopsy:mk("Autopsy",ao[i%3],killer[ao[i%3]],true),
      witness:Object.assign(mk("Witness",wt,ok?kv(wt):wrong(wt),false),{who:name()})});
  }
  const K=int(4,5),iv=[];
  for(let j=0;j<8;j++){const a=int(2,6),b=int(4,6),c=int(3,5);iv.push(type==="planner"?K:type==="escalator"?Math.max(2,6-j):type==="impulsive"?(j===1?b:a):c)}
  const strike=[0,-int(0,1)];strike[0]=strike[1]-iv[0];for(let j=1;j<8;j++)strike[j+1]=strike[j]+iv[j];
  const letters=[];
  const letter=(day,genuine,next,kk)=>{const tr=pick(["hand","field","habit"]);
    const fake={hand:pick(["left","right"]),field:pick(Object.keys(FIELD)),habit:pick(HABITS)[0]}[tr],fsig=pick(SIGS.filter(x=>x!==sig)),fd=pick(districts),tpl=pick(LETTERS);
    letters.push({day,genuine,trait:tr,val:genuine?killer[tr]:fake,postmark:genuine?killer.district:fd,body:tpl(genuine?sig:fsig)+(next?` Tomorrow night, ${next}.`:""),fsig:genuine?null:fsig,k:kk==null?null:kk})};
  if(type==="showman"){for(let k=2;k<9;k++)if(strike[k]-1>=2)letter(strike[k]-1,true,victims[k].district,k)}
  else for(let n=type==="planner"?1:2;n>0;n--)letter(int(2,12),true,"");
  for(let n=2;n>0;n--){const d=int(2,14),nx=r()<.5?pick(districts):"";letter(d,false,nx)}
  const decoy=pick(districts.filter(x=>x!==killer.district));
  return{seed,city,districts,suspects,mo,victims,strike,letters,geo:shuf([killer.district,decoy])};
}


/* ---------- mutators and scoring (this block is shared with the server) ---------- */
const MUTS={
 nightshift:{name:"Night Shift",blurb:"One less hour every day on a case.",scope:"case"},
 backlog:{name:"Lab Backlog",blurb:"Scene and autopsy results come back the next morning.",scope:"case"},
 shaky:{name:"Shaky Witnesses",blurb:"Witnesses are right only half the time.",scope:"case"},
 leak:{name:"Press Leak",blurb:"The held-back detail leaked, so crank letters quote it correctly too.",scope:"case"},
 rookie:{name:"Rookie",blurb:"No rank perks on cases.",scope:"case"},
 quiet:{name:"Quiet City",blurb:"Public panic rises half as fast.",scope:"case"},
 fuse:{name:"Short Fuse",blurb:"The killer strikes a day sooner each time.",scope:"case"},
 oldguard:{name:"Old Guard",blurb:"You make detective at 40, so the career is shorter.",scope:"career"},
 brass:{name:"Hostile Brass",blurb:"Standing starts at 30, and promotion boards want 55.",scope:"career"},
 golden:{name:"Golden Child",blurb:"Standing starts at 70, and promotions need a quarter fewer points.",scope:"career"},
 rocky:{name:"Rocky Marriage",blurb:"You start married, and it's already in trouble.",scope:"career"},
 lonewolf:{name:"Lone Wolf",blurb:"No partner for your first ten years.",scope:"career"},
 dreamteam:{name:"Dream Team",blurb:"Every killer can afford the best defense attorney in the state. Only an airtight case gets a guilty verdict.",scope:"case"},
 speedy:{name:"Speedy Trial",blurb:"Make an arrest by the end of day 4 or the DA drops the case. The rushed defense is one step weaker.",scope:"case"},
 copycat:{name:"Copycat",blurb:"From the fourth attack on, someone copies the killings. Copycat scenes are missing the held-back detail, and their evidence points the wrong way.",scope:"case"},
 nowarrants:{name:"No Warrants",blurb:"No judge will sign a search warrant. Build the case from scenes, interviews and stakeouts.",scope:"case"},
 penpal:{name:"Pen Pal",blurb:"A letter arrives almost every morning. Half of them are cranks.",scope:"case"},
 blackout:{name:"Blackout",blurb:"The city is dark. On the night the killer strikes, stakeouts and patrols miss half the time.",scope:"case"},
 famous:{name:"Famous Lawyer",blurb:"The defense is one step stronger. An acquittal scores nothing, and a lesser charge scores half.",scope:"case"},
 tipline:{name:"Tip Line",blurb:"A free tip about the killer every morning. One in three is wrong.",scope:"case"},
 nemyear:{name:"Nemesis Year",blurb:"Two years before you made detective, a killer took six lives and was never caught. They'll be back.",scope:"career"},
 coldsquad:{name:"Cold Case Squad",blurb:"Five unsolved files are waiting in the box on day one, and every cold case you close is worth 1,200 instead of 800.",scope:"career"},
 softcrime:{name:"Soft on Crime",blurb:"Appeals and parole succeed twice as often, and more convictions get appealed.",scope:"career"},
 media:{name:"Media Darling",blurb:"Every case swings your standing twice as far, good or bad.",scope:"career"},
 family:{name:"Family First",blurb:"Every day on a case costs you at home. Long cases wear the marriage down fast.",scope:"career"},
 earlytech:{name:"Early Tech",blurb:"Every new police tool and lab breakthrough reaches your department ten years early.",scope:"career"}
};
const DMAX=[6,5,4],DXP=[1,1.5,2],ERA_YEARS=[1950,1966,1982];
const caseCode=s=>(s>>>0).toString(36).toUpperCase();
const careerCaseSeed=(seed,n)=>(seed^Math.imul(n,0x85EBCA6B))>>>0;
const caseMuts=m=>(m||[]).filter(id=>MUTS[id]&&MUTS[id].scope==="case");
/* Short Fuse pulls each strike forward one more day than the last, keeping at least two days between attacks */
function applyCaseMuts(C,muts){
 if(!muts||!muts.length)return C;
 if(muts.includes("fuse")){for(let k=2;k<C.strike.length;k++)C.strike[k]=Math.max(C.strike[k-1]+2,2,C.strike[k]-(k-1));
  C.letters.forEach(l=>{if(l.k!=null)l.day=C.strike[l.k]-1})}
 const ki=C.suspects.findIndex(s=>s.killer),K0=C.suspects[ki];
 /* Copycat: the 4th and 6th victims belong to someone copying the killings. Their evidence describes the copycat. */
 if(muts.includes("copycat")&&!C.copycat){const r=rng((C.seed^0xC0B1CA7)>>>0),others=C.suspects.map((s,i)=>i).filter(i=>i!==ki),cp=others[Math.floor(r()*others.length)],S=C.suspects[cp];
  C.copycat=cp;const fix=c=>{const v=c.trait==="age"?Math.floor(S.age/10)*10+"s":S[c.trait];if(v==null)return c;return Object.assign({},c,{val:v,text:clueText(c.src,c.trait,v)})};
  [3,5].forEach(i=>{const v=C.victims[i];if(!v)return;v.copy=1;v.scene=v.scene.map(fix);v.autopsy=fix(v.autopsy);v.witness=Object.assign(fix(v.witness),{who:v.witness.who})})}
 /* Pen Pal: a letter on almost every morning without one. Half are genuine (no warning of the next strike), half cranks. */
 if(muts.includes("penpal")&&!C.penpal){C.penpal=1;const r=rng((C.seed^0x9E7A1)>>>0),pk=a=>a[Math.floor(r()*a.length)];
  for(let d=2;d<=14;d++){if(C.letters.some(l=>l.day===d)){r();continue}const g=r()<.5,tr=pk(["hand","field","habit"]),fs=pk(SIGS.filter(x=>x!==C.mo.sig)),tpl=pk(LETTERS);
   const fake={hand:pk(["left","right"]),field:pk(Object.keys(FIELD)),habit:pk(HABITS)[0]}[tr];
   C.letters.push({day:d,genuine:g,trait:tr,val:g?K0[tr]:fake,postmark:g?K0.district:pk(C.districts),body:tpl(g?C.mo.sig:fs),fsig:g?null:fs,k:null})}}
 return C;
}
function ptsFor(how,d,sv,di){const act=how==="act";return how==="win"||act?Math.round((1000+200*(DMAX[di]-d)+300*sv+(act?500:0))*DXP[di]):how==="wrong"?-600:how==="panic"?-250:0}
/* The trial. ev is how strong the case is against the person you arrested (matching evidence, the search,
   DNA, a slip in interview, a night stakeout, minus whatever points away from them). Every case has its own
   defense attorney, from 3 (overworked) to 6 (the best in the state). Difficulty already makes warrants harder, so it doesn't strengthen the defense too. */
function defenseFor(seed,di,m){m=m||[];let d=3+Math.floor(rng((seed^0x5EED7A1)>>>0)()*4);if(m.includes("dreamteam"))d=6;if(m.includes("famous"))d++;if(m.includes("speedy"))d--;return Math.max(2,d)}
function trialVerdict(how,ev,seed,di,m){if(how==="act")return"g";if(how!=="win"||!Number.isInteger(ev))return null;const d=defenseFor(seed,di,m);return ev>=d+3?"g":ev>=d?"p":"n"}
function trialScore(base,v,di,m){const f=(m||[]).includes("famous");return v==="g"?base+Math.round(200*DXP[di]):v==="p"?Math.round(base*(f?.5:.7)):v==="n"?(f?0:Math.round(base*.35)):base}
const trialRep=(v,di,m)=>v==="g"?Math.round(300*DXP[di]):v==="n"?((m||[]).includes("famous")?-800:-400):0;
function caseScore(how,d,sv,di,day,v,m){return how==="win"||how==="act"?trialScore(Math.max(0,ptsFor(how,d,sv,di)-15*(day-1)),v,di,m):0}
/* attacks (deaths plus rescues) that have happened by a given day; nights are only processed from day 2 on */
function attacksBy(C,day){let a=2;if(day<2)return a;for(let k=2;k<C.strike.length;k++)if(C.strike[k]<=day)a++;return a}


/* ---------- achievements (shared with the server, which awards the ones it can check) ---------- */
const BADGES=[
 ["firstcollar","First Collar","Convict your first killer","c","Casework"],
 ["searchseizure","Search and Seizure","Find keepsakes with a search warrant","c","Casework"],
 ["nightwatch","Night Watch","Spot your suspect prowling on a stakeout","c","Casework"],
 ["saved","Saved","Stop an attack with extra patrols","c","Casework"],
 ["slip","Slip of the Tongue","Get the killer to mention the held-back detail in interview","c","Casework"],
 ["redhanded","Red-Handed","Catch a killer in the act","u","Casework"],
 ["papertrail","Paper Trail","Run a background check on all 12 suspects in one case","u","Casework"],
 ["quickstudy","Quick Study","Convict a killer by day 2","r","Casework"],
 ["nobodyelse","Nobody Else Dies","Convict a killer without a single new victim","r","Casework"],
 ["wrongman","Wrong Man","Arrest an innocent person","c","Bad days"],
 ["offcase","Off the Case","Get taken off a case","c","Bad days"],
 ["toolate","Too Late","Let the killer reach the final victim","c","Bad days"],
 ["guilty","Guilty","Win a guilty verdict","c","The trial"],
 ["lesser","Lesser Charge","Get a conviction on a lesser charge","c","The trial"],
 ["walked","Walked","Arrest the right person and lose at trial","c","The trial"],
 ["airtight","Airtight","Win a guilty verdict against the best defense attorney in the state","u","The trial"],
 ["famouslast","Famous Last Words","Win a guilty verdict under the Famous Lawyer mutator","r","The trial"],
 ["hardcase","Hard Case","Convict a killer on Hard","u","Difficulty and mutators"],
 ["copycathunter","Copycat Hunter","Set aside every copycat scene and still convict","u","Difficulty and mutators",1],
 ["nightmare","Nightmare Detective","Convict a killer on Nightmare","r","Difficulty and mutators"],
 ["stacked","Stacked Deck","Convict a killer with 3 or more mutators on","r","Difficulty and mutators"],
 ["inthedark","In the Dark","Catch a killer in the act during a Blackout","r","Difficulty and mutators",1],
 ["madedetective","Made Detective","Start a career","c","Career"],
 ["promoted","Promoted","Make your first promotion","c","Career"],
 ["survivedboard","Survived the Board","Keep your badge through a board of inquiry","u","Career"],
 ["homefordinner","Home for Dinner","Retire still married","u","Career"],
 ["fullpension","Full Pension","Retire at the top rank","r","Career"],
 ["theyreback","They're Back","Have a nemesis return","u","Nemesis"],
 ["unfinished","Unfinished Business","Convict your nemesis","r","Nemesis"],
 ["itwasntthem","It Wasn't Them","Convict a copycat instead of arresting your nemesis","r","Nemesis",1],
 ["deardetective","Dear Detective","Get a letter from a killer you convicted","c","Letters from prison"],
 ["visitingroom","Visiting Room B","Hear a confession in prison","u","Letters from prison",1],
 ["heldline","Held the Line","Testify at an appeal or parole hearing and keep the killer inside","u","Letters from prison"],
 ["overturned","Overturned","Have one of your convictions overturned","u","Letters from prison"],
 ["closure","Closure","Attend the burial of a killer who died in prison","u","Letters from prison",1],
 ["thebox","The Box","Have a case go cold","c","Cold cases"],
 ["neverforget","Never Forget","Close a cold case with new lab tech","u","Cold cases"],
 ["dna","DNA Doesn't Lie","Close a cold case with DNA","u","Cold cases"],
 ["fortyyears","Twenty Years On","Close a cold case that's 20 or more years old","r","Cold cases"],
 ["familytree","Family Tree","Close a cold case with genetic genealogy","r","Cold cases",1],
 ["weekcase","Case of the Week","Finish a weekly challenge","c","Weekly challenges"],
 ["podium","Podium","Finish top 3 in a weekly challenge three times","u","Weekly challenges"],
 ["weeklywinner","Weekly Winner","Finish first in a weekly challenge","r","Weekly challenges"],
 ["tencollars","Ten Collars","Convict 10 killers","u","Collector"],
 ["completionist","Completionist","Earn 30 badges","r","Collector"],
 ["perfectrecord","Perfect Record","A career of 8 or more cases where every case ends in a conviction","l","Legendary"],
 ["spotless","Spotless Nightmare","On Nightmare, convict with a guilty verdict and no new victims","l","Legendary"],
 ["endofline","End of the Line","Convict a nemesis on their second return","l","Legendary"],
 ["dynasty","Dynasty","Win the weekly challenge three weeks in a row","l","Legendary"],
 ["grandslam","Grand Slam","Earn every other badge in the game","l","Legendary"]
].map(([id,name,how,tier,cat,hidden])=>({id,name,how,tier,cat,hidden:!!hidden}));
const BTIER={c:"Common",u:"Uncommon",r:"Rare",l:"Legendary"};
/* story badges only the game itself can see; the server accepts these as claims */
const BCLAIM=["searchseizure","nightwatch","slip","papertrail","copycathunter","madedetective","promoted","survivedboard","theyreback","deardetective","visitingroom","heldline","overturned","closure","thebox","weekcase"];
const isConv=c=>c.how==="act"||(c.how==="win"&&(c.v==="g"||c.v==="p"));
/* badges one finished case earns. c needs how, v, day, dead, saved */
function caseBadges(c,di,m,seed){const b=[],cv=isConv(c);m=m||[];
 if(cv)b.push("firstcollar");if(c.how==="act")b.push("redhanded");if(c.saved>0)b.push("saved");
 if(cv&&c.day<=2)b.push("quickstudy");if(cv&&c.dead<=2)b.push("nobodyelse");
 if(c.how==="wrong")b.push("wrongman");if(c.how==="panic")b.push("offcase");if(c.how==="six")b.push("toolate");
 if(c.how==="act"||c.v==="g")b.push("guilty");if(c.v==="p")b.push("lesser");if(c.v==="n")b.push("walked");
 if(c.v==="g"&&defenseFor(seed,di,m)>=6)b.push("airtight");if(c.v==="g"&&m.includes("famous"))b.push("famouslast");
 if(cv&&di>=1)b.push("hardcase");if(cv&&di>=2)b.push("nightmare");if(cv&&m.length>=3)b.push("stacked");
 if(c.how==="act"&&m.includes("blackout"))b.push("inthedark");if(di>=2&&(c.how==="act"||c.v==="g")&&c.dead<=2)b.push("spotless");
 return b}
/* badges a finished career earns, from its case record */
function careerBadges(e){const b=["madedetective"],cs=e.cases||[],m=caseMuts(e.muts||[]);
 if(e.rank>=1)b.push("promoted");if(e.kind==="retire"&&e.rank>=RANKS.length-1)b.push("fullpension");if((e.kind==="retire"||e.kind==="quit")&&e.married)b.push("homefordinner");
 const cold=c=>{if(c.late&&c.lateHow&&c.lateHow!=="nemesis"){b.push("neverforget");if(c.lateHow==="dna"||c.lateHow==="touch")b.push("dna");if(c.lateHow==="gen")b.push("familytree");if(c.lateYear-c.year>=20)b.push("fortyyears")}};
 cs.forEach((c,i)=>{caseBadges(c,e.diff,m,parseInt(c.code,36)).forEach(x=>b.push(x));if(["six","panic","wrong"].includes(c.how))b.push("thebox");cold(c);
  if(c.nemOf){b.push("theyreback");if(isConv(c)){if(c.copy)b.push("itwasntthem");else{b.push("unfinished");if(cs.some((x,j)=>j<i&&x.nemOf===c.nemOf&&!x.copy))b.push("endofline")}}}});
 (e.olds||[]).forEach(cold);
 if(cs.length>=8&&cs.every(isConv))b.push("perfectrecord");
 return [...new Set(b)]}
/* the two collector badges, from everything earned so far */
function collectorBadges(have){const b=[],n=Object.keys(have).filter(id=>id!=="completionist"&&id!=="grandslam").length;
 if(n+(have.completionist?1:0)>=30||n>=30)b.push("completionist");
 if(BADGES.every(x=>x.id==="grandslam"||have[x.id]||(x.id==="completionist"&&b.includes("completionist"))))b.push("grandslam");return b}



export { BADGES, BTIER, BCLAIM, isConv, caseBadges, careerBadges, collectorBadges, generate, applyCaseMuts, caseMuts, caseScore, ptsFor, trialVerdict, trialScore, trialRep, defenseFor, attacksBy, caseCode, careerCaseSeed, MUTS, DMAX, ERA_YEARS, RANKS };
