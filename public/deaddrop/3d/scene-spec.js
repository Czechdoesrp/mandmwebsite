// The scene language: what the case writer may put in a room, and the clean-up that makes any reply safe to save and build.
// Used by the 3D game (bundled into game.js) and by the Dead Drop admin (loaded from /deaddrop/3d/scene-spec.js).
// type: [width, depth, height, kind, what it is]. kind: floor | wall | top (stands on another prop) | flat (on the floor, walk over it) | ceiling
export const PROPS = {
  desk: [1.9, .9, .78, 'floor', 'writing desk with drawers, 5 evidence spots'], table: [1.6, .9, .77, 'floor', 'plain table, 4 spots'], long_table: [3, 1.1, .8, 'floor', 'dining, sorting or conference table, 8 spots'], round_table: [1.1, 1.1, .76, 'floor', '3 spots'], side_table: [.6, .55, .6, 'floor', '1 spot'], coffee_table: [1.25, .65, .45, 'floor', '3 spots'], picnic_table: [1.7, 1.5, .76, 'floor', 'outdoor table with benches, 4 spots'],
  counter: [2.6, .75, .95, 'floor', 'shop, kitchen or reception counter, 5 spots'], bar: [3.2, .8, 1.1, 'floor', 'bar top with bottles on shelves behind when it is against a wall, 5 spots'], workbench: [2.4, .8, .92, 'floor', '5 spots'], display_case: [1.6, .65, 1.05, 'floor', 'glass-topped case, 3 spots'], altar: [1.8, .8, 1, 'floor', 'altar or ceremonial table with cloth, 4 spots'], podium: [.65, .5, 1.15, 'floor', 'lectern, 1 spot'], monitor_desk: [2.4, .85, .8, 'floor', 'desk with a bank of live screens on the wall behind, 4 spots'],
  bookcase: [1.6, .4, 2.4, 'floor', 'full of books'], shelves: [1.6, .45, 2.1, 'floor', 'open shelves of boxes and jars, 2 spots'], filing_cabinet: [.55, .65, 1.32, 'floor', '1 spot on top'], lockers: [1.6, .55, 1.9, 'floor', 'row of metal lockers'], wardrobe: [1.3, .65, 2.1, 'floor', ''], dresser: [1.4, .52, .88, 'floor', '3 spots'], safe: [.8, .7, 1, 'floor', 'heavy safe with dial, 1 spot'], body_drawers: [2.1, .5, 2.2, 'floor', 'mortuary cold drawers'],
  bed: [1.7, 2.2, .62, 'floor', '1 spot'], sofa: [2.2, .95, .85, 'floor', '1 spot'], armchair: [.95, .95, .9, 'floor', ''], chair: [.5, .5, 1, 'floor', ''], stool: [.42, .42, .78, 'floor', ''], bench: [1.7, .5, .48, 'floor', '2 spots'], pew: [2.4, .7, 1, 'floor', 'church pew'],
  piano: [1.5, .75, 1.25, 'floor', 'upright piano, 1 spot'], fireplace: [2.6, 1, 3, 'floor', 'stone hearth with a live fire, 2 spots on the mantel'], stove: [.8, .75, .97, 'floor', 'kitchen range'], fridge: [.8, .72, 1.85, 'floor', ''], sink: [1.1, .6, .9, 'floor', '1 spot'], bathtub: [1.7, .8, .62, 'floor', ''], tall_clock: [.55, .42, 2.25, 'floor', 'long-case clock; text sets the time it shows, such as 9:40'],
  vending_machine: [1, .8, 1.9, 'floor', ''], arcade_cabinet: [.75, .85, 1.8, 'floor', ''], jukebox: [.95, .65, 1.55, 'floor', ''], mannequin: [.5, .5, 1.75, 'floor', 'dressmaker or shop dummy'], statue: [.8, .8, 2.2, 'floor', 'stone figure on a plinth'], coat_rack: [.6, .6, 1.8, 'floor', 'stand with a coat'], easel: [.8, .7, 1.7, 'floor', 'painting on an easel'], camera_tripod: [.7, .7, 1.6, 'floor', ''], studio_light: [.6, .6, 2.1, 'floor', ''], floor_lamp: [.42, .42, 1.6, 'floor', 'lit'], candle_stand: [.4, .4, 1.4, 'floor', 'lit candles'], plant: [.6, .6, 1.3, 'floor', 'potted plant'],
  crate: [.8, .8, .8, 'floor', 'wooden crate, 1 spot'], crate_stack: [1.5, .9, 1.5, 'floor', '1 spot'], barrel: [.64, .64, .87, 'floor', '1 spot'], cardboard_boxes: [1.2, .9, 1.1, 'floor', '1 spot'], sacks: [1.1, .7, .8, 'floor', ''], machine: [1.6, 1, 1.5, 'floor', 'industrial machine with a panel and pipes'], exam_table: [.9, 2.1, .9, 'floor', 'steel table with a sheeted figure'], gurney: [.75, 2, .9, 'floor', 'empty wheeled stretcher, 1 spot'], coffin: [2.1, .75, 1.05, 'floor', 'closed coffin on a bier, 1 spot'], stage: [3.6, 2, .35, 'floor', 'low stage with a microphone and curtain'],
  car: [1.9, 4.2, 1.45, 'floor', ''], boat: [1.5, 3.6, 1.15, 'floor', 'rowing boat on trestles'], tree: [1, 1, 4.4, 'floor', 'outdoors'], pine_tree: [1.7, 1.7, 3.8, 'floor', 'outdoors'], bush: [1.1, .9, .9, 'floor', 'outdoors'], rock: [1.2, 1, .8, 'floor', 'outdoors'], tombstone: [.75, .35, 1, 'floor', 'text is carved on it'], lamp_post: [.35, .35, 3, 'floor', 'lit street lamp'], fountain: [2.2, 2.2, 1.3, 'floor', ''], well: [1.4, 1.4, 2.1, 'floor', ''], tent: [2.4, 2.2, 1.75, 'floor', ''], campfire: [1, 1, .5, 'floor', 'lit'], hay_bale: [1.2, .7, .65, 'floor', '1 spot'], fence: [2.2, .15, 1.1, 'floor', ''], christmas_tree: [1.5, 1.5, 2.7, 'floor', 'lit and decorated'], gifts: [1.2, .8, .6, 'floor', ''],
  painting: [1.2, .06, .85, 'wall', 'framed picture'], mirror: [.8, .06, 1.1, 'wall', ''], wall_clock: [.55, .06, .55, 'wall', 'text sets the time'], tool_board: [1.9, .1, 1, 'wall', 'pegboard with tools'], wall_shelf: [1.4, .28, .5, 'wall', 'bottles, jars or books'], banner: [1.1, .04, 1.4, 'wall', 'hanging cloth, text'], sign: [1.9, .06, .5, 'wall', 'painted sign, text'], neon_sign: [1.8, .06, .5, 'wall', 'glowing sign, text'], blackboard: [2.1, .06, 1.15, 'wall', 'chalk writing, text'], map: [1.6, .04, 1.1, 'wall', ''], curtain: [1.9, .14, 2.6, 'wall', 'full-length drape'], coat_pegs: [1.7, .2, 1.3, 'wall', 'row of hung coats'], key_rack: [1, .06, .6, 'wall', ''],
  lamp: [.2, .2, .4, 'top', 'lit table lamp'], candles: [.3, .2, .3, 'top', 'lit'], typewriter: [.42, .38, .25, 'top', ''], telephone: [.24, .24, .16, 'top', ''], computer: [.46, .4, .45, 'top', ''], radio: [.5, .25, .32, 'top', ''], bottles: [.35, .2, .3, 'top', ''], books: [.4, .22, .24, 'top', ''], vase: [.2, .2, .45, 'top', 'flowers'], dishes: [.4, .3, .12, 'top', ''], mug: [.12, .1, .11, 'top', ''], jars: [.4, .16, .2, 'top', ''], cash_register: [.42, .4, .36, 'top', ''], tools: [.45, .3, .08, 'top', ''], globe: [.32, .32, .42, 'top', ''], photo_frame: [.24, .1, .28, 'top', ''], trophy: [.18, .18, .36, 'top', ''], sewing_machine: [.45, .2, .32, 'top', ''], microscope: [.2, .26, .38, 'top', ''], cake: [.34, .34, .3, 'top', ''],
  rug: [3.2, 2.1, .02, 'flat', ''], body_outline: [1.1, 2, .02, 'flat', 'chalk outline, only in the room where the victim was found'], evidence_markers: [1.4, 1, .25, 'flat', 'numbered yellow tents'], puddle: [1, .9, .02, 'flat', 'set color'], footprints: [.7, 2.2, .02, 'flat', 'set color'], scattered_papers: [1.5, 1.1, .02, 'flat', ''], leaves: [2, 1.6, .02, 'flat', 'fallen leaves or petals, set color'],
  chandelier: [1, 1, .8, 'ceiling', 'lit'], hanging_lamp: [.5, .5, .8, 'ceiling', 'lit'], ceiling_fan: [1.5, 1.5, .4, 'ceiling', 'turns slowly'], string_lights: [4, .2, .4, 'ceiling', 'coloured bulbs across the room']
};
export const PLACES = ['back', 'back-left', 'back-right', 'left', 'left-back', 'left-front', 'right', 'right-back', 'right-front', 'front-left', 'front-right', 'center', 'center-back', 'center-front', 'center-left', 'center-right'];
export const WALLS = ['plaster', 'wallpaper', 'wood', 'log', 'brick', 'stone', 'tile', 'concrete', 'metal'], OPEN_WALLS = ['fence', 'hedge', 'stone', 'railing', 'none'];
export const FLOORS = ['wood', 'tile', 'checker', 'carpet', 'concrete', 'stone', 'metal', 'dirt', 'grass', 'sand', 'snow', 'cobble', 'asphalt'];
export const DOC_LOOKS = ['paper', 'letter', 'folder', 'book', 'card', 'photo', 'clip', 'screen', 'tape', 'phone', 'bag'];
const SHAPES = ['box', 'cylinder', 'cone', 'sphere', 'torus', 'capsule'], FINISH = ['matte', 'wood', 'metal', 'gloss', 'fabric', 'glass', 'glow', 'stone'], WINDOWS = ['back', 'left', 'right'];
export const CUSTOM_LIMIT = 6, PART_LIMIT = 40, PROP_LIMIT = 30;

const num = (v, a, b, d) => { v = typeof v === 'string' ? parseFloat(v) : v; return Number.isFinite(v) ? Math.round(Math.min(b, Math.max(a, v)) * 1000) / 1000 : d; };
const str = (v, n) => typeof v === 'string' || typeof v === 'number' ? String(v).replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n) : '';
const pick = (v, list, d) => { v = str(v, 40).toLowerCase().replace(/[ -]+/g, '_'); return list.find(x => x.replace(/-/g, '_') === v) || d; };
export const hex = (v, d = '') => { v = str(v, 9); const m = /^#?([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(v); if (!m) return d; let h = m[1].toLowerCase(); if (h.length === 3) h = [...h].map(c => c + c).join(''); return '#' + h; };
const list = v => Array.isArray(v) ? v.filter(x => x && typeof x === 'object' && !Array.isArray(x)) : [];
const trio = (v, a, b, d) => { const o = Array.isArray(v) ? v : typeof v === 'number' ? [v] : []; return [0, 1, 2].map(i => num(o[i], a, b, d[i])); };
const put = (o, k, v) => { if (v !== '' && v !== undefined && v !== null) o[k] = v; };

export function cleanLook(l) {
  l = l && typeof l === 'object' ? l : {};
  return { time: pick(l.time, ['night', 'dusk', 'dawn', 'day'], 'night'), weather: pick(l.weather, ['clear', 'rain', 'storm', 'snow', 'fog'], 'clear'), ground: pick(l.ground, ['grass', 'dirt', 'sand', 'snow', 'water', 'street'], 'grass') };
}
// docs: the drop's documents, in order. Evidence is stored against document ids so it survives reordering.
export function cleanRoom(r, docs = []) {
  if (!r || typeof r !== 'object' || Array.isArray(r)) return null;
  const outdoor = r.outdoor === true || r.outdoor === 'true', wall = r.wall || {}, floor = r.floor || {}, light = r.light || {}, size = Array.isArray(r.size) ? r.size : [];
  const out = { name: str(r.name, 60) || 'the next room', about: str(r.about, 400), outdoor, size: [num(size[0], 6, 13, 9), num(size[1], 6, 13, 8), num(size[2], 2.7, 5, 3.4)],
    wall: { style: pick(wall.style, outdoor ? OPEN_WALLS : WALLS, outdoor ? 'fence' : 'plaster'), color: hex(wall.color, outdoor ? '#5a4632' : '#6a6257'), trim: hex(wall.trim, '#3a2618') }, floor: { style: pick(floor.style, FLOORS, outdoor ? 'grass' : 'wood'), color: hex(floor.color, outdoor ? '#3f5532' : '#6b4a2e') }, light: { color: hex(light.color, outdoor ? '#a9c0dc' : '#ffbd78'), level: pick(light.level, ['dim', 'normal', 'bright'], 'normal') },
    windows: outdoor ? [] : [...new Set((Array.isArray(r.windows) ? r.windows : []).map(w => pick(w, WINDOWS, '')).filter(Boolean))], props: [], evidence: [], notes: [] };
  const ids = new Set(); let customs = 0;
  for (const p of list(r.props)) {
    if (out.props.length >= PROP_LIMIT) break;
    let type = pick(p.type, [...Object.keys(PROPS), 'custom'], ''), parts = [];
    if (!type && list(p.parts).length) type = 'custom'; if (!type) continue;
    if (type === 'custom') {
      if (++customs > CUSTOM_LIMIT) continue;
      parts = list(p.parts).slice(0, PART_LIMIT).map(q => ({ shape: pick(q.shape, SHAPES, 'box'), size: trio(q.size, .005, 5, [.3, .3, .3]), at: trio(q.at, -3, 4.5, [0, .15, 0]), rot: trio(q.rot, -360, 360, [0, 0, 0]), color: hex(q.color, '#7a6a58'), finish: pick(q.finish, FINISH, 'matte') }));
      if (!parts.length) continue;
    }
    let id = str(p.id, 40) || type; while (ids.has(id)) id += '-2'; ids.add(id);
    const o = { id, type }; if (type === 'custom') { o.name = str(p.name, 60) || 'object'; o.parts = parts; o.mount = pick(p.mount, ['floor', 'wall', 'top'], 'floor'); const top = num(p.top, .1, 2, null); if (top) o.top = top; }
    put(o, 'place', pick(p.place, PLACES, '')); put(o, 'on', str(p.on, 40)); put(o, 'near', str(p.near, 40)); put(o, 'face', pick(p.face, ['front', 'back', 'left', 'right'], '')); put(o, 'color', hex(p.color)); put(o, 'color2', hex(p.color2)); put(o, 'text', str(p.text, 60)); if (p.scale != null) o.scale = num(p.scale, .6, 1.6, 1);
    out.props.push(o);
  }
  const taken = new Set(), key = x => str(x, 200).toLowerCase().replace(/[^a-z0-9]/g, '');
  list(r.evidence).forEach(e => {
    const want = e.doc ?? e.id, i = docs.findIndex((d, j) => !taken.has(d.id) && (d.id === want || Number(want) === j + 1 || (key(want) && key(want) === key(d.title)))); if (i < 0) return;
    taken.add(docs[i].id); const o = { id: docs[i].id, on: str(e.on, 40) || 'wall' }; put(o, 'as', pick(e.as, DOC_LOOKS, '')); out.evidence.push(o);
  });
  out.notes = list(r.notes).map(n => ({ on: str(n.on, 40), title: str(n.title, 60), text: str(n.text, 280) })).filter(n => n.text && ids.has(n.on)).slice(0, 5);
  out.evidence = out.evidence.map(e => ids.has(e.on) || e.on === 'wall' ? e : { ...e, on: 'wall' });
  return out;
}

/* ---------- instructions for the case writer ---------- */
const catalogue = kind => Object.entries(PROPS).filter(([, p]) => p[3] === kind).map(([k, p]) => p[4] ? `${k} (${p[4]})` : k).join(', ');
export const SCENE_PROMPT = `You are the set designer for "Dead Drop", a murder mystery that can also be walked through in first person in 3D. You receive the secret case plan and the finished documents, and you design the places the player walks through, so that the 3D version could only belong to THIS story.

How the building works:
- Drop 1 is the main scene, where the player starts. Every later drop is one more place, entered through a sealed door off the main scene. Choose real places from the story: where the victim was found, worked, lived, or where a suspect hides something. Never reuse one place for two drops, and avoid generic "offices" unless the story has one.
- Places may be indoors or outdoors (a graveyard, a dock, an orchard, an alley). Outdoor places have ground, a low boundary and open sky.
- The player finds each document as an object lying on furniture or pinned to a wall.

Coordinates: you do not give coordinates for rooms. The player comes in through the door in the middle of the "front" side and looks toward "back". Say where each prop goes with "place", one of: ${PLACES.join(', ')}. Things placed at back, left, right or front stand against that side and face into the room. "center" places stand free. The game moves things apart so they never overlap and paths stay clear.

Props you can use, by "type":
- Furniture and floor objects: ${catalogue('floor')}
- Hung on walls: ${catalogue('wall')}
- Standing on another prop, given by "on": ${catalogue('top')}
- Flat on the floor: ${catalogue('flat')}
- Ceiling: ${catalogue('ceiling')}
Each prop may set "color" and "color2" (hex), "text" where noted, "scale" 0.6-1.6, and "near": id of another prop to stand beside and face (use it for chairs).

Custom objects. Give every place 1 to 3 objects that belong to this story alone and are not in the list, built from simple parts: {"id":"organ","type":"custom","name":"Pump organ","place":"back","parts":[{"shape":"box","size":[1.6,1.1,0.6],"at":[0,0.55,0],"rot":[0,0,0],"color":"#4a2c1a","finish":"wood"}]}
- Units are metres. "at" is the CENTRE of the part: x is left/right, y is height above the floor, z is toward the viewer. The object's middle is at x 0, z 0 and it stands on y 0, so a box 1.1 tall resting on the floor has y 0.55. +z is its front.
- shape: box size [width,height,depth]; cylinder and cone size [diameter,height,diameter]; sphere size [width,height,depth]; torus size [outer diameter, tube thickness, 0], standing upright facing the viewer; capsule size [diameter, total height, diameter]. Cylinders, cones and capsules stand upright. "rot" is degrees around x, y, z.
- finish: ${FINISH.join(', ')}. Use glow only for lights, flames and lit screens.
- Use 8 to 25 parts, so the shape reads at a glance: silhouette first, then trim and detail. At most 3 metres wide and 3 tall. If it has a flat top evidence can lie on, give its height as "top". Set "mount":"wall" for something hung on a wall (y is then height above the floor) or "mount":"top" with "on" for something small that stands on another prop (y 0 is the surface).

Rules:
- 12 to 20 props per place, mixing big pieces along the walls, something in the middle, and small lived-in details on surfaces. Colours should agree with each other and with the mood. Walls and floors are mid to dark tones, not white, unless the place really is.
- Place EVERY document of the drop once in "evidence", by its number, on a prop with a free spot or on "wall". Pick where it would really be found in the story: the coroner's note on the gurney, the threatening letter inside the piano stool. Do not put more documents on a prop than it has spots.
- "as" is how it looks: paper, letter (envelope), folder, book, card, photo, clip (clipboard), screen (computer), tape (recorder), phone (phone log), bag (evidence bag).
- "notes" are 2 to 4 things worth a look that are NOT evidence: one or two short sentences of atmosphere about a prop. FAIR PLAY: a note, a sign or an object must never add a clue, contradict a document, or hint at who did it. Physical facts may only repeat what the documents of this drop or an earlier one already say. If the documents say something is missing or broken, the room should agree.
- Long things (animals, vehicles, boats, sleighs) are easier to recognise from the side: build their length along x, or give them "face":"left" or "right".
- body_outline goes in the one place where the victim was found, if the story allows it. Nothing gory.
- Keep names the player can see in "text" spelled as in the documents.

Return ONLY JSON, no commentary:
{"look":{"time":"night|dusk|dawn|day","weather":"clear|rain|storm|snow|fog","ground":"grass|dirt|sand|snow|water|street"},
 "rooms":[{"drop":1,"name":"the embalming room","about":"one line on the idea behind this place","outdoor":false,"size":[width 7-13, depth 7-13, height 2.8-5],
  "wall":{"style":"${WALLS.join('|')} (outdoors: ${OPEN_WALLS.join('|')})","color":"#hex","trim":"#hex"},"floor":{"style":"${FLOORS.join('|')}","color":"#hex"},"light":{"color":"#hex","level":"dim|normal|bright"},"windows":["back","left","right"],
  "props":[{"id":"short-id","type":"desk","place":"back-left","color":"#hex"}],
  "evidence":[{"doc":1,"on":"prop id or wall","as":"folder"}],
  "notes":[{"on":"prop id","title":"2-4 words","text":""}]}]}
The names of rooms start with "the" or a proper name, in lower case, because the game writes "The door to {name} is opening."`;
export function sceneRequest(c, only, ask) { // c: the saved case. only: drop numbers to design. ask: the admin's own wishes
  const plain = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(), want = d => !only || only.includes(d.n);
  const drops = c.drops.map(d => `DROP ${d.n}${d.final ? ' (final)' : ''}: ${d.title}. ${d.blurb || ''}\n` + (d.docs || []).map((x, i) => `  ${i + 1}. ${x.title} (${x.sub || x.style})${want(d) ? ': ' + plain(x.html).slice(0, 900) : ''}`).join('\n')).join('\n\n');
  const others = only ? c.drops.filter(d => !want(d) && d.room3d).map(d => `Drop ${d.n}: ${d.room3d.name}. ${d.room3d.about || ''}`).join('\n') : '';
  return `CASE: ${c.title}. ${c.location || ''}. ${c.intro || ''}\n\nSECRET CASE PLAN (never let the rooms give this away):\n${JSON.stringify({ victim: (c.bible || {}).victim, truth: (c.bible || {}).truth, theme: (c.bible || {}).theme })}\n\nDOCUMENTS:\n${drops}\n\n${others ? `PLACES THAT ALREADY EXIST (match their style, do not repeat them):\n${others}\n\n` : ''}Design ${only ? `ONLY drop ${only.join(', ')}` : `all ${c.drops.length} places, one per drop`}.${ask ? `\n\nTHE CASE DESIGNER ASKS: ${ask}` : ''}`;
}
// Put the writer's reply into the case. Returns the drops that still have no scene.
export function applyScene(c, reply, only) {
  const rooms = list(reply && reply.rooms), byDrop = n => rooms.find(r => Number(r.drop) === n);
  if (!only || !c.look3d) c.look3d = cleanLook(reply && reply.look);
  c.drops.forEach((d, i) => { if (only && !only.includes(d.n)) return; const r = cleanRoom(byDrop(d.n) || (only ? rooms[0] : rooms.some(x => x.drop) ? null : rooms[i]), d.docs || []); if (r && r.props.length) d.room3d = r; });
  return c.drops.filter(d => (!only || only.includes(d.n)) && !d.room3d).map(d => d.n);
}
