// Killer vs Detective: the shared rules engine.
// The same file runs in the browser (one-device "hot-seat" play) and on the server
// (netlify/functions/versus.mjs imports it for online games), so both modes play by identical rules.
// Pure JavaScript, no DOM, no network. The whole game is one JSON-safe object.
//
//   newGame({seed, weeks, bodies})  → state
//   act(state, role, action)        → { ok:true } or { ok:false, error }   (mutates state)
//   view(state, role)               → what that player is allowed to see (never the other side's secrets)
//   whoseTurn(state)                → 'killer' | 'detective' | null (game over)

/* ---------- town data (names and details borrowed from Murder & Motive and Nice Quiet Neighbor) ---------- */
const FIRST = ["Alma","Boyd","Carla","Dennis","Edith","Floyd","Greta","Harlan","Imogen","Jasper","Kendra","Lyle","Marta","Nolan","Opal","Percy","Quinn","Rhea","Silas","Tessa","Ulric","Vera","Wade","Xenia","Yusuf","Zelda","Anton","Bianca","Curtis","Dalia","Emmett","Freya","Gideon","Hattie","Ivan","Joan","Karl","Lena","Milo","Nadia","Otis","Petra","Reuben","Sonja","Tobias","Una","Victor","Willa"];
const LAST = ["Abbott","Brandt","Calloway","Drummond","Easley","Fenwick","Garrity","Holloway","Ibarra","Jessup","Kowalski","Lindqvist","Marchetti","Novak","Oyelaran","Pruitt","Quaid","Rasmussen","Sandoval","Thackeray","Underhill","Vance","Whitlock","Yarrow","Zamora","Ashby","Bellweather","Crane","Dufresne","Eckhart","Falk","Grieve","Hask","Ingram","Jarvis","Keene","Lowry","Moss","Nash","Orr","Pell","Rook","Stroud","Tully","Voss","Wren"];
const TOWNS = ["Millbrook","Fairview","Elm Grove","Brookside","Pine Haven","Willow Creek","Cedar Ridge","Maple Hollow"];
const PAPER = ["Courier","Gazette","Ledger","Herald","Sentinel","Register"];
const DISTRICTS = ["Canal Row","Tannery Flats","Saint Brigid","Northgate","Orchard Hill","Dockside","Foundry Park","Lantern Quarter","Pike's End","Ropewalk","Old Rectory","Marlowe Heights"];
const OCC = [["surgical technician","medical"],["veterinary assistant","medical"],["hospice nurse","medical"],
 ["butcher","butchery"],["slaughterhouse line worker","butchery"],["fishmonger","butchery"],
 ["auto mechanic","mechanical"],["machinist","mechanical"],["elevator repair tech","mechanical"],
 ["tugboat deckhand","maritime"],["rigger","maritime"],["sailmaker","maritime"],
 ["pharmacist","chemical"],["lab technician","chemical"],["pest control operator","chemical"],
 ["hunting guide","outdoors"],["taxidermist","outdoors"],["game warden","outdoors"],
 ["tailor","textile"],["upholsterer","textile"],["costume maker","textile"],
 ["electrician","electrical"],["lineman","electrical"],["alarm installer","electrical"]];
export const FIELD = {medical:"clinical or medical training",butchery:"butchery or meat-cutting work",mechanical:"a mechanical trade",maritime:"rope and rigging work",chemical:"chemistry or pharmacy access",outdoors:"hunting or field-dressing experience",textile:"sewing or upholstery work",electrical:"an electrical trade"};
const FIELD_HINT = {medical:"The cuts were placed with anatomical confidence. Whoever did this has had clinical or medical training.",butchery:"The body was handled the way a carcass is broken down. This is someone used to butchery or meat-cutting work.",mechanical:"Machine grease in the wounds and tool marks from a torque wrench. The killer works a mechanical trade.",maritime:"The bindings use a rolling hitch and a perfect bowline. This is someone who does rope and rigging work for a living.",chemical:"The tox screen shows a compound you can't buy over a counter. The killer has chemistry or pharmacy access.",outdoors:"The technique mirrors field dressing. The killer has hunting or field-dressing experience.",textile:"A wound was closed with a neat locked blanket stitch in waxed thread. The killer does sewing or upholstery work.",electrical:"Burn marks from a modified transformer, wired by someone who knew exactly what they were doing. The killer works an electrical trade."};
export const HEIGHT = ["short","average","tall"], BUILD = ["slight","medium","heavyset"];
export const HAIR = ["black","dark brown","light brown","blond","red","gray"];
export const BLOOD = ["O+","A+","B+","AB+","O-","A-"];
export const HABITS = [["smokes unfiltered cigarettes","Three unfiltered cigarette butts ground into the dirt a few yards from the body."],["smokes menthols","A menthol cigarette butt, smoked down to the filter, left at the scene."],["chews cinnamon gum","A wad of cinnamon gum pressed onto a nearby railing, still fresh."],["chews toothpicks","Splintered, chewed toothpicks scattered where the killer stood waiting."],["uses chewing tobacco","Dark spit stains from chewing tobacco beside the body."],["eats sunflower seeds","A small pile of sunflower seed shells where someone stood watching."]];
const VCOL = ["white","black","rust-red","navy","green","silver"], VTYPE = ["panel van","pickup","station wagon","sedan"];
export const ALLVEH = VCOL.flatMap(c => VTYPE.map(v => c + " " + v));
export const METHODS = [["strangle","ligature strangulation"],["knife","a single stab wound under the ribs"],["blunt","blunt force to the back of the skull"],["needle","an injected overdose"],["smother","suffocation"]];
const PREY = [["night nurse","bakery worker","security guard","dispatcher"],["retired teacher","bookkeeper","piano tuner","librarian"],["bartender","dockworker","cab driver","musician"],["dental hygienist","law clerk","postal carrier","florist"],["typist","insurance adjuster","student","waitress"],["meter reader","census taker","charity collector","encyclopedia salesman"]];
const LOCS = ["under a railway arch","in a drained canal lock","behind a shuttered cinema","in a church vestibule","on an allotment garden path","in a parking garage stairwell","beside a storm drain","in an abandoned greenhouse","at a bus shelter","in a laundromat after closing","on a footbridge","in a freight yard"];
const FLAGS = ["Flagged by an anonymous call to the tip line.","Stopped by a patrol car two blocks from where the trouble started.","Prior complaint for following a stranger home.","Works within sight of the old quarry.","Named by a neighbor who never liked the look of them.","Called the station asking a few too many questions.","Vehicle ticketed downtown late on a weeknight.","Lives alone and keeps odd hours, according to the landlord.","Recently fired, and said some ugly things on the way out.","Bought a new set of locks the week the first notice went up."];
const SOLID = ["Clocked in on the night shift. The time cards and the foreman agree.","In the emergency room with a sprained wrist. The hospital has the paperwork.","At a bowling league banquet with forty people and a photographer.","Working a double at the diner. The cook and the regulars confirm it.","On a Greyhound to the city. The ticket stub and the driver back it up.","Booked overnight in the county lockup for a bar fight. Airtight."];
const FRIEND = ["A friend says they were together all night watching the late movie.","Their sister says they stayed over and never left.","A neighbor says the porch light was on and they saw them through the window.","A coworker says they shared a few drinks at the house until late."];
const ALONE = ["Says they were home alone. No one can confirm it.","Says they went for a long drive to clear their head. Nobody saw them.","Says they were asleep by ten. Lives alone."];
const CALM = ["Answered plainly and offered coffee.","Looked confused, then a little sick.","Asked if they needed a lawyer, mostly out of curiosity.","Shook their head and said nothing for a long moment.","Wanted to know why you were asking them of all people."];
const NERVES = ["Fidgeted with a cuff the whole time.","Talked too fast and kept glancing at the door.","Laughed at the wrong moment.","Got angry, then apologized."];
const TELLS = ["Asked, too quickly, how many that makes now.","Smiled at the mention of the victim, then covered it with a cough.","Knew the victim's street before you said it.","Went very still when you described the scene. Not even curious."];

export const CARE = {
  impulsive: { label: "Impulsive", prep: 0, items: 4, wit: .85, x: "No plan. Fast and messy." },
  careful: { label: "Careful", prep: 2, items: 3, wit: .65, x: "Gloves, a plan, a different route home." },
  meticulous: { label: "Meticulous", prep: 4, items: 2, wit: .4, x: "Weeks of scouting. Very little left behind." },
};
export const COST = { lielow: 0, cleanup: 2, alibi: 2, plant: 3, process: 1, canvass: 1, autopsy: 1, interview: 1, background: 2, alibicheck: 1, stakeout: 2 };
export const HIDDEN = ["shoe", "blood", "hand", "habit"];       // traits only an interview or records can tell you
export const VISIBLE = ["age", "occ", "district", "height", "build", "hair", "vehicle"];
export const TL = { shoe: "Shoe size", blood: "Blood type", hair: "Hair", habit: "Habit", hand: "Handedness", field: "Background", build: "Build", height: "Height", vehicle: "Vehicle", age: "Age", district: "Lives in" };
const FOR = ["shoe", "blood", "hair", "habit", "hand"];
const AP = 4, PREP0 = 3, PREPMAX = 8, NEED0 = 30, NEEDUP = 25;

/* ---------- seeded random numbers (state lives in s.r so the game can be saved and resumed) ---------- */
function rnd(s) { let a = s.r | 0; a = a + 0x6D2B79F5 | 0; s.r = a; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
const pick = (s, a) => a[Math.floor(rnd(s) * a.length)];
const int = (s, a, b) => a + Math.floor(rnd(s) * (b - a + 1));
const shuf = (s, a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(s) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ucf = t => t ? t[0].toUpperCase() + t.slice(1) : t;
export const decade = a => Math.floor(a / 10) * 10 + "s";
const NUMW = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const ORD = ["", "first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"];

/** The value of a trait as a clue would state it. */
export function traitVal(p, t) { return t === "age" ? decade(p.age) : p[t]; }

export function clueText(src, trait, val) {
  if (src === "forensic") return { shoe: `Partial shoe impression lifted near the body. Size ${val}.`, blood: `Foreign blood under the victim's fingernails. Type ${val}.`, hair: `A single ${val} hair on the victim's collar that isn't theirs.`, habit: (HABITS.find(h => h[0] === val) || [])[1], hand: `The angle of the injuries points to a ${val}-handed attacker.` }[trait];
  if (src === "autopsy") return { field: FIELD_HINT[val], build: `Bruise spacing and the force involved point to an attacker of ${val} build.`, height: `Wound trajectory indicates an attacker of ${val} height.` }[trait];
  return { vehicle: `"There was a ${val} parked with its lights off. I remember thinking it was odd."`, age: `"Somebody in their ${val}, I'd say. Walked off fast."`, height: `"Whoever it was looked ${val === "average" ? "about average height" : val} to me."`, build: `"${ucf(val)} build, I think. Had a hood up."`, hair: `"I caught a glimpse of ${val} hair under the cap."` }[trait];
}

/* ---------- new game ---------- */
export function newGame(o = {}) {
  const seed = (o.seed >>> 0) || (Math.floor(Math.random() * 2 ** 31) + 1);
  const s = { v: 1, seed, r: seed, weeks: clampInt(o.weeks, 6, 14, 10), bodies: clampInt(o.bodies, 3, 7, 4) };
  s.town = pick(s, TOWNS); s.paper = `The ${s.town} ${pick(s, PAPER)}`;
  s.districts = shuf(s, DISTRICTS).slice(0, 6);
  const used = new Set();
  s.name = () => { let n; do n = pick(s, FIRST) + " " + pick(s, LAST); while (used.has(n)); used.add(n); return n; };
  const person = id => { const oc = pick(s, OCC); return { id, name: s.name(), age: int(s, 24, 63), occ: oc[0], field: oc[1], height: pick(s, HEIGHT), build: pick(s, BUILD), hair: pick(s, HAIR), district: pick(s, s.districts), shoe: int(s, 7, 13), blood: pick(s, BLOOD), hand: rnd(s) < .25 ? "left" : "right", habit: pick(s, HABITS)[0], vehicle: pick(s, ALLVEH) }; };
  // Twelve townsfolk. Any one of three of them could be the killer; the killer player picks which.
  // The rest are built to look a lot like them, so no single clue gives the game away.
  const people = [person(0)];
  while (people.length < 3) { const p = person(people.length); if (FOR.filter(t => p[t] !== people[0][t]).length >= 2) people.push(p); }
  while (people.length < 12) {
    const p = person(people.length), like = people[people.length % 3];
    p.hair = like.hair; p.field = like.field; p.occ = pick(s, OCC.filter(o => o[1] === like.field))[0];
    shuf(s, ["height", "build", "district", "vehicle"]).slice(0, 2).forEach(t => { p[t] = like[t]; });
    shuf(s, HIDDEN).slice(0, 1).forEach(t => { p[t] = like[t]; });
    if (people.slice(0, 3).every(q => FOR.filter(t => p[t] !== q[t]).length >= 2)) people.push(p);
  }
  const order = shuf(s, people.map((_, i) => i));
  s.people = order.map((i, n) => ({ ...people[i], id: n, flag: pick(s, FLAGS) }));
  s.offers = [0, 1, 2].map(i => order.indexOf(i));   // where the first three generated people ended up
  s.usedNames = [...used]; delete s.name;
  s.killer = null; s.method = null;
  s.week = 1; s.phase = "setup"; s.turn = "killer";
  s.k = { prep: PREP0, need: NEED0, prey: [], notes: [] };
  s.d = { ap: AP, marks: {}, clues: [], interviews: [], checks: [], records: [], stakeout: null, stakeoutReport: [], notes: [] };
  s.scenes = []; s.papers = []; s.events = []; s.result = null; s.pass = 0;
  return s;
}
function clampInt(v, a, b, d) { v = Math.round(Number(v)); return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : d; }
function newName(s) { let n; do n = pick(s, FIRST) + " " + pick(s, LAST); while (s.usedNames.includes(n)); s.usedNames.push(n); return n; }

export function whoseTurn(s) { return s.result ? null : s.turn; }
const K = s => s.people[s.killer];
const bodies = s => s.scenes.length;
const ev = (s, who, t) => s.events.push({ w: s.week, who, t });   // who: 'k' (killer only), 'd' (detective only), 'all'

/* ---------- night (killer) ---------- */
function makePrey(s) {
  const n = 3, out = [];
  for (let i = 0; i < n; i++) {
    const g = pick(s, PREY);
    out.push({ i, name: newName(s), age: int(s, 19, 71), occ: pick(s, g), district: pick(s, s.districts), loc: pick(s, LOCS) });
  }
  s.k.prey = out;
}
function startNight(s) {
  s.phase = "night"; s.turn = "killer";
  if (s.week > 1) { s.k.need = Math.min(100, s.k.need + NEEDUP); s.k.prep = Math.min(PREPMAX, s.k.prep + 1); }
  makePrey(s);
  s.k.watched = s.d.stakeout === s.killer;
  s.k.forced = s.k.need >= 100;
}
function startDay(s, night) {
  s.phase = "day"; s.turn = "detective"; s.d.ap = AP;
  // stakeout report from last night
  if (s.d.stakeout != null) {
    const p = s.people[s.d.stakeout], struck = night && night.type === "strike";
    let t;
    if (!struck) t = `Stakeout on ${p.name}: a quiet night. Nobody went anywhere worth writing down.`;
    else if (s.d.stakeout === s.killer) { t = `Stakeout on ${p.name}: left the house at 1:40 a.m. and came back at 4:15 a.m. with the headlights off. That was the night of ${night.victim}'s murder.`; }
    else t = `Stakeout on ${p.name}: never left the house the night ${night.victim} was killed.`;
    const sid = struck ? night.scene : null;
    s.d.stakeoutReport.push({ w: s.week, pid: s.d.stakeout, t, scene: sid, cleared: struck && s.d.stakeout !== s.killer, caught: struck && s.d.stakeout === s.killer });
    if (struck) s.d.clues.push({ w: s.week, src: "stakeout", scene: sid, pid: s.d.stakeout, text: t, sure: true });
    ev(s, "d", t);
    s.d.stakeout = null;
  }
  // records requested yesterday arrive
  for (const r of s.d.records) if (r.val == null && r.due <= s.week) { r.val = r._v; delete r._v; ev(s, "d", `Records came back: ${s.people[r.pid].name}, ${TL[r.trait].toLowerCase()} ${fmtVal(r.trait, r.val)}.`); }
  // rain and traffic spoil evidence nobody has collected yet
  for (const sc of s.scenes) {
    if (sc.week >= s.week) continue;
    for (const it of sc.items) if (!it.found && !it.gone && rnd(s) < .15) { it.gone = "weather"; ev(s, "d", `Rain overnight. Something that might have been evidence near ${sc.victim.name}'s body has washed away.`); ev(s, "k", `Rain overnight. The ${traceName(it)} you left at the ${sc.victim.name} scene washed away before anyone bagged it.`); }
  }
}

export function traceName(it) {
  if (it.kind === "planted") return `planted ${TL[it.trait].toLowerCase()} evidence`;
  return { shoe: "shoe impression", blood: "blood under the fingernails", hair: "stray hair", habit: "habit you left behind", hand: "telltale angle of the wounds" }[it.trait] || "trace";
}

function strike(s, a) {
  const c = CARE[a.care]; if (!c) return "Choose how careful to be.";
  if (s.k.forced && a.care === "meticulous") return "The need is too strong for weeks of planning. Choose Impulsive or Careful.";
  if (s.k.prep < c.prep) return "Not enough preparation for that.";
  const prey = s.k.prey.find(p => p.i === Number(a.prey)); if (!prey) return "Choose who.";
  const k = K(s), n = bodies(s) + 1;
  s.k.prep -= c.prep; s.k.need = 0;
  const id = "s" + n;
  // forensic traces: the true trait values of the killer, fewer when careful
  const traits = shuf(s, FOR).slice(0, c.items);
  const items = traits.map((t, j) => ({ id: id + "f" + j, kind: "forensic", trait: t, val: k[t], found: false }));
  // a witness (sometimes wrong), and the autopsy (always right)
  const wt = pick(s, ["vehicle", "age", "height", "build", "hair"]);
  const ok = rnd(s) < c.wit;
  const wrongs = { vehicle: ALLVEH, age: ["20s", "30s", "40s", "50s", "60s"], height: HEIGHT, build: BUILD, hair: HAIR }[wt].filter(v => v !== traitVal(k, wt));
  const wval = ok ? traitVal(k, wt) : pick(s, wrongs);
  const at = pick(s, ["field", "build", "height"]);
  // where was everyone else? set now, so the answer never changes
  const alibis = {};
  for (const p of s.people) {
    if (p.id === s.killer) { alibis[p.id] = { kind: "alone", t: pick(s, ALONE) }; continue; }
    const r = rnd(s);
    alibis[p.id] = r < .45 ? { kind: "solid", t: pick(s, SOLID) } : r < .7 ? { kind: "friend", t: pick(s, FRIEND) } : { kind: "alone", t: pick(s, ALONE) };
  }
  const sc = { id, n, week: s.week, care: a.care, victim: { name: prey.name, age: prey.age, occ: prey.occ }, district: prey.district, loc: prey.loc,
    items, witness: { trait: wt, val: wval, right: ok, who: newName(s), done: false }, autopsy: { trait: at, val: k[at], done: false }, alibis, canvassed: false, staked: s.k.watched };
  s.scenes.push(sc);
  const P = paperFor(s, sc); s.papers.push(P);
  ev(s, "k", `You took ${prey.name}, ${an(prey.occ)}, ${prey.loc} in ${prey.district}. ${c.label}.${s.k.watched ? " The unmarked car was still outside when you came home." : ""}`);
  return { type: "strike", scene: id, victim: prey.name };
}
const an = w => (/^[aeiou]/i.test(w) ? "an " : "a ") + w;

function paperFor(s, sc) {
  const n = sc.n, D = sc.district.toUpperCase();
  const HEADS = n === 1 ? [`BODY FOUND IN ${D}`, `${D} WOMAN FINDS BODY ON WAY TO WORK`, `DEATH IN ${D}: POLICE SILENT`]
    : n === 2 ? [`SECOND KILLING ROCKS ${s.town.toUpperCase()}`, `ANOTHER BODY, ANOTHER QUIET STREET`, `${D}: IT HAPPENED AGAIN`]
    : [`${(NUMW[n] || n).toString().toUpperCase()} DEAD. WHO IS NEXT?`, `FEAR GRIPS ${s.town.toUpperCase()}`, `${ORD[n] ? ORD[n].toUpperCase() : n + "TH"} VICTIM. POLICE ASK FOR PATIENCE`];
  const head = pick(s, HEADS);
  const deck = sc.care === "impulsive" ? "Investigators describe a chaotic scene" : sc.care === "careful" ? "Police say the killer took precautions" : "Detectives admit there is little to go on";
  const v = sc.victim;
  const body = `${v.name}, ${v.age}, ${an(v.occ)}, was found ${sc.loc} in ${sc.district} early ${pick(s, ["Tuesday", "Wednesday", "Thursday", "Saturday", "Sunday"])} morning. ${n > 1 ? `Police have not said whether the death is connected to the ${n === 2 ? "earlier killing" : `${NUMW[n - 1]} before it`}, but no one on ${sc.district}'s porches is pretending otherwise. ` : ""}A neighbor who asked not to be named said the street "used to be the kind of place you didn't lock up." ${sc.care === "impulsive" ? "One officer at the scene called it \"a mess, like whoever did it was in a hurry.\"" : sc.care === "meticulous" ? "One investigator said privately that the scene was \"too clean. Somebody planned this.\"" : "Police asked anyone who was out late that night to come forward."} Hardware stores report a run on deadbolts.`;
  return { w: s.week, scene: sc.id, head, deck, body, kind: "murder" };
}
function quietPaper(s, extra) {
  const items = [`${s.town} council postpones the vote on the new streetlights.`, `Church bake sale raises record sum for the roof.`, `High school team wins in overtime.`, `Water main break closes Main Street for a day.`, `Library extends its evening hours.`];
  return { w: s.week, kind: "quiet", head: bodies(s) ? "A QUIET WEEK, AND NOBODY BELIEVES IT" : "ALL QUIET IN " + s.town.toUpperCase(), deck: bodies(s) ? "Residents keep their porch lights on" : "Nothing to report but the weather", body: (extra ? extra + " " : "") + pick(s, items) + (bodies(s) ? " Police say the investigation into the killings is \"active and ongoing.\"" : "") };
}

/* ---------- actions ---------- */
export function act(s, role, a) {
  if (s.result) return { ok: false, error: "The game is over." };
  if (role !== s.turn) return { ok: false, error: "It isn't your turn." };
  a = a || {};
  const err = role === "killer" ? killerAct(s, a) : detectiveAct(s, a);
  if (typeof err === "string") return { ok: false, error: err };
  return { ok: true };
}

function killerAct(s, a) {
  if (s.phase === "setup") {
    if (a.type !== "choose") return "Choose who you are first.";
    if (!s.offers.includes(Number(a.pid))) return "Pick one of the three.";
    if (!METHODS.some(m => m[0] === a.method)) return "Pick a method.";
    s.killer = Number(a.pid); s.method = a.method;
    ev(s, "k", `You are ${K(s).name}, ${an(K(s).occ)} from ${K(s).district}. Nobody suspects a thing.`);
    s.papers.push(quietPaper(s, `${s.town} welcomes a new police detective, transferred in from the city.`));
    startNight(s); return { type: "setup" };
  }
  if (s.phase !== "night") return "Wait for night.";
  if (s.k.forced && a.type !== "strike") return "The need is too strong. You have to go out tonight.";
  let night;
  const cost = COST[a.type];
  if (a.type === "strike") { night = strike(s, a); if (typeof night === "string") return night; }
  else if (a.type === "lielow") {
    s.k.prep = Math.min(PREPMAX, s.k.prep + 2);
    ev(s, "k", "You keep your head down: work, dinner, early nights. You spend the evenings planning.");
    s.papers.push(quietPaper(s)); night = { type: "lielow" };
  } else if (a.type === "cleanup" || a.type === "alibi" || a.type === "plant") {
    if (s.k.prep < cost) return "Not enough preparation for that.";
    const sc = s.scenes.find(x => x.id === a.scene); if (!sc) return "Choose a scene.";
    if (a.type === "cleanup") {
      const left = sc.items.filter(i => !i.found && !i.gone && i.kind === "forensic");
      if (!left.length) return "There's nothing left there that you can reach.";
      s.k.prep -= cost;
      shuf(s, left).slice(0, 2).forEach(i => { i.gone = "cleaned"; });
      let t = `You went back to the ${sc.victim.name} scene in the dark and cleaned up what you could.`;
      if (rnd(s) < .3) {
        const k = K(s);
        sc.items.push({ id: sc.id + "w" + sc.items.length, kind: "seen", trait: "vehicle", val: k.vehicle, found: false });
        t += " A dog started barking two houses down. A light came on. You don't know if anyone saw the car.";
      }
      ev(s, "k", t);
      s.papers.push(quietPaper(s, `Residents near ${sc.loc.replace(/^(in|on|at|under|behind|beside) (a |an |the )?/, "the ")} in ${sc.district} report a prowler late at night.`));
    } else if (a.type === "alibi") {
      if (sc.alibis[s.killer].kind !== "alone") return "You already have a story for that night.";
      s.k.prep -= cost;
      sc.alibis[s.killer] = { kind: "friend", t: pick(s, FRIEND), bought: true };
      ev(s, "k", `You call in a favor. If anyone asks, you weren't anywhere near ${sc.district} the night ${sc.victim.name} died.`);
      s.papers.push(quietPaper(s));
    } else {
      const tgt = s.people[Number(a.target)];
      if (!tgt || tgt.id === s.killer) return "Choose someone to frame.";
      const k = K(s), diff = shuf(s, FOR).filter(t => tgt[t] !== k[t]);
      if (!diff.length) return `${tgt.name} is too much like you. Nothing you plant would point away from you.`;
      s.k.prep -= cost;
      const t = diff[0];
      sc.items.push({ id: sc.id + "p" + sc.items.length, kind: "planted", trait: t, val: tgt[t], target: tgt.id, found: false });
      ev(s, "k", `You went back to the ${sc.victim.name} scene with something of ${tgt.name}'s: their ${TL[t].toLowerCase()} is going to turn up there.`);
      s.papers.push(quietPaper(s));
    }
    night = { type: a.type };
  } else return "Pick something to do tonight.";
  s.k.lastNight = night;
  if (bodies(s) >= s.bodies) { endGame(s, "killer", "bodies"); return night; }
  startDay(s, night); return night;
}

function detectiveAct(s, a) {
  const d = s.d;
  if (a.type === "mark") { const v = a.mark; if (s.people[a.pid] && ["", "sus", "clr"].includes(v)) { if (v) d.marks[a.pid] = v; else delete d.marks[a.pid]; } return { type: "mark" }; }
  if (a.type === "accuse") {
    const p = s.people[Number(a.pid)]; if (!p) return "Choose who to arrest.";
    d.accused = p.id; endGame(s, p.id === s.killer ? "detective" : "killer", p.id === s.killer ? "caught" : "wrong"); return { type: "accuse" };
  }
  if (a.type === "endday") {
    if (s.week >= s.weeks) return "This is the last day. You have to make an arrest.";
    s.week++; startNight(s); return { type: "endday" };
  }
  const cost = COST[a.type]; if (cost == null) return "Unknown action.";
  if (d.ap < cost) return `That takes ${cost} hour${cost > 1 ? "s" : ""}. You have ${d.ap} left today.`;
  const sc = a.scene ? s.scenes.find(x => x.id === a.scene) : null;
  const p = a.pid != null ? s.people[Number(a.pid)] : null;
  let out;
  if (a.type === "process") {
    if (!sc) return "Choose a scene.";
    if (sc.exhausted) return "There's nothing more to find there.";
    const left = sc.items.filter(i => !i.found && !i.gone);
    const got = left.slice(0, 1);
    got.forEach(i => {
      i.found = true;
      let text, sure = true;
      if (i.kind === "seen") text = `A neighbor saw a ${i.val} creep past the scene with its lights off, days after the murder.`;
      else text = clueText("forensic", i.trait, i.val);
      const c = { w: s.week, src: i.kind === "seen" ? "witness" : "forensic", scene: sc.id, trait: i.trait, val: i.val, text, sure: i.kind !== "seen" };
      if (i.kind === "planted" && rnd(s) < .35) { c.staged = true; c.text += " Lab note: it looks like it was put there after the fact."; }
      d.clues.push(c);
    });
    if (left.length <= 1) sc.exhausted = true;
    out = got.length ? `Processed the ${sc.victim.name} scene and logged a new piece of evidence.` : `Processed the ${sc.victim.name} scene. Nothing useful left.`;
  } else if (a.type === "canvass") {
    if (!sc) return "Choose a scene."; if (sc.witness.done) return "You've already knocked on every door there.";
    sc.witness.done = true; const w = sc.witness;
    d.clues.push({ w: s.week, src: "witness", scene: sc.id, trait: w.trait, val: w.val, who: w.who, text: clueText("witness", w.trait, w.val), sure: false });
    out = `Canvassed ${sc.district}. ${w.who} saw something.`;
  } else if (a.type === "autopsy") {
    if (!sc) return "Choose a scene."; if (sc.autopsy.done) return "The autopsy is already done.";
    sc.autopsy.done = true;
    d.clues.push({ w: s.week, src: "autopsy", scene: sc.id, trait: sc.autopsy.trait, val: sc.autopsy.val, text: clueText("autopsy", sc.autopsy.trait, sc.autopsy.val), sure: true });
    out = `Autopsy on ${sc.victim.name} is back.`;
  } else if (a.type === "interview" || a.type === "background") {
    if (!p) return "Choose who."; if (!HIDDEN.includes(a.trait)) return "Choose what to ask about.";
    const isK = p.id === s.killer, t = a.trait;
    if (a.type === "interview") {
      const nth = d.interviews.filter(x => x.pid === p.id).length;
      const pool = { shoe: [7, 8, 9, 10, 11, 12, 13], blood: BLOOD, hand: ["left", "right"], habit: HABITS.map(h => h[0]) }[t].filter(v => v !== p[t]);
      const lie = isK || rnd(s) < .08;
      const claim = lie ? pick(s, pool) : p[t];
      const tellP = isK ? Math.min(.75, .2 + .15 * nth + .05 * bodies(s)) : .06;
      const react = rnd(s) < tellP ? pick(s, TELLS) : rnd(s) < (isK ? .3 : .2) ? pick(s, NERVES) : pick(s, CALM);
      d.interviews.push({ w: s.week, pid: p.id, trait: t, claim, react });
      out = `Interviewed ${p.name}.`;
      if (isK) ev(s, "k", `A detective came by and asked about your ${TL[t].toLowerCase()}. You told them ${fmtVal(t, claim)}.`);
    } else {
      if (d.records.some(r => r.pid === p.id && r.trait === t)) return "You already asked for that record.";
      d.records.push({ w: s.week, pid: p.id, trait: t, val: null, due: s.week + 1, _v: p[t] });
      out = `Requested ${p.name}'s records (${TL[t].toLowerCase()}). The clerk says they'll be on your desk tomorrow.`;
      if (isK) ev(s, "k", `Someone at the records office says a detective pulled your file. They were looking at your ${TL[t].toLowerCase()}.`);
    }
  } else if (a.type === "alibicheck") {
    if (!p || !sc) return "Choose who, and which night.";
    if (d.checks.some(c => c.pid === p.id && c.scene === sc.id)) return "You've already checked that.";
    const al = sc.alibis[p.id];
    d.checks.push({ w: s.week, pid: p.id, scene: sc.id, kind: al.kind === "solid" ? "solid" : al.kind === "friend" ? "friend" : "none", t: al.t });
    out = `Checked where ${p.name} was the night ${sc.victim.name} died.`;
    if (p.id === s.killer) ev(s, "k", `A detective asked around about where you were the night ${sc.victim.name} died.${al.bought ? " Your friend stuck to the story." : ""}`);
  } else if (a.type === "stakeout") {
    if (!p) return "Choose who to watch."; if (d.stakeout != null) return "You already have a car on someone tonight.";
    if (s.week >= s.weeks) return "There's no tonight left. This is the last day.";
    d.stakeout = p.id; out = `An unmarked car will sit outside ${p.name}'s house tonight.`;
  }
  d.ap -= cost;
  d.notes.push({ w: s.week, t: out });
  return { type: a.type };
}
export function fmtVal(t, v) { return t === "shoe" ? "size " + v : t === "blood" ? "type " + v : t === "hand" ? v + "-handed" : String(v); }

function endGame(s, winner, why) {
  s.result = { winner, why, killer: s.killer, accused: s.d.accused ?? null, week: s.week, bodies: bodies(s) };
  s.turn = null; s.phase = "over";
  const k = K(s), acc = s.d.accused != null ? s.people[s.d.accused] : null;
  const P = winner === "detective"
    ? { head: `${k.name.split(" ")[1].toUpperCase()} ARRESTED`, deck: `${ucf(k.occ)} charged in ${NUMW[bodies(s)] || bodies(s)} ${bodies(s) === 1 ? "killing" : "killings"}`, body: `Police arrested ${k.name}, ${k.age}, of ${k.district}, late last night. Neighbors described ${k.name.split(" ")[0]} as "quiet, polite, the kind who'd help you carry in groceries." Detectives say the case broke on the evidence: ${s.d.clues.filter(c => c.sure).length} pieces of it, collected over ${s.week} week${s.week > 1 ? "s" : ""}. ${s.town} sleeps with the porch lights off tonight for the first time in a long while.` }
    : why === "wrong"
      ? { head: `WRONG MAN? ${acc.name.split(" ")[1].toUpperCase()} RELEASED`, deck: "The killings continue", body: `Charges against ${acc.name} were dropped after another body turned up in ${pick(s, s.districts)}. The real killer is still out there, and still, by every account, a nice quiet neighbor. Police have no further comment.` }
      : { head: `${(NUMW[bodies(s)] || bodies(s)).toString().toUpperCase()} DEAD. KILLER STILL FREE`, deck: "Families leave town as police come up empty", body: `With ${NUMW[bodies(s)]} victims and no arrest, the ${s.town} police department has asked for state help. Moving vans line ${pick(s, s.districts)}. Somewhere in town, the killer is mowing a lawn and waving at the neighbors.` };
  s.papers.push({ w: s.week, kind: "final", ...P });
}

/* ---------- what each player may see ---------- */
export function view(s, role) {
  const base = { v: s.v, town: s.town, paper: s.paper, districts: s.districts, weeks: s.weeks, bodiesGoal: s.bodies, week: s.week, phase: s.phase, turn: s.turn,
    bodies: bodies(s), papers: s.papers, result: s.result, role };
  const pub = p => { const o = { id: p.id, name: p.name, age: p.age, occ: p.occ, field: p.field, district: p.district, height: p.height, build: p.build, hair: p.hair, vehicle: p.vehicle, flag: p.flag }; return o; };
  if (s.result) {
    // game over: everyone sees everything
    return { ...base, people: s.people, killer: s.killer, method: s.method, scenes: s.scenes, k: s.k, d: s.d, events: s.events, full: true };
  }
  if (role === "killer") {
    return { ...base, people: s.people.map(p => p.id === s.killer || s.phase === "setup" && s.offers.includes(p.id) ? p : pub(p)), offers: s.phase === "setup" ? s.offers : null,
      killer: s.killer, method: s.method, k: s.k,
      scenes: s.scenes.map(sc => ({ id: sc.id, n: sc.n, week: sc.week, care: sc.care, victim: sc.victim, district: sc.district, loc: sc.loc,
        traces: sc.items.filter(i => i.kind !== "seen").map(i => ({ name: traceName(i), kind: i.kind, trait: i.trait, val: i.val, found: i.found, gone: i.gone || null })),
        processed: sc.items.some(i => i.found), released: !!sc.exhausted, alibi: sc.alibis[s.killer].kind, canvassed: sc.witness.done, autopsy: sc.autopsy.done })),
      events: s.events.filter(e => e.who === "k" || e.who === "all") };
  }
  // detective
  return { ...base, people: s.people.map(pub), d: { ap: s.d.ap, marks: s.d.marks, clues: s.d.clues, interviews: s.d.interviews, checks: s.d.checks, records: s.d.records.map(r => ({ w: r.w, pid: r.pid, trait: r.trait, val: r.val, due: r.due })), stakeout: s.d.stakeout, stakeoutReport: s.d.stakeoutReport, notes: s.d.notes },
    scenes: s.scenes.map(sc => ({ id: sc.id, n: sc.n, week: sc.week, victim: sc.victim, district: sc.district, loc: sc.loc, method: METHODS.find(m => m[0] === s.method)[1], exhausted: !!sc.exhausted, canvassed: sc.witness.done, autopsy: sc.autopsy.done, found: sc.items.filter(i => i.found).length })),
    events: s.events.filter(e => e.who === "d" || e.who === "all") };
}

/** One-line status for lists and notifications. */
export function summary(s) {
  if (s.result) return s.result.winner === "detective" ? "Detective made the arrest" : s.result.why === "wrong" ? "Detective arrested the wrong person" : "Killer reached the body count";
  return s.phase === "setup" ? "Killer is choosing who they are" : s.turn === "killer" ? `Week ${s.week}: killer's night` : `Week ${s.week}: detective's day`;
}
