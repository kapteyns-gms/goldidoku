document.body.insertAdjacentHTML('afterbegin', DOG_SYMBOLS + EXTRA_SYMBOLS + LOOK_SYMBOLS);
{
const $ = id => document.getElementById(id);
const COL = [['pink','#ff9fb8'],['blue','#8fcbff'],['green','#a5dd86'],['yellow','#ffe985'],['purple','#cdb0ff'],['orange','#ffa773'],['teal','#74d8cc'],['grey','#c3cad6'],['red','#f2736b'],['brown','#bd9478']];
const PT = {cross:10, dog:50, ball:50, hint:100, fetch:250, start:100};
const KEY = 'goldidoku-v1', TAP = 380;
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const use = (id, cls = '') => `<svg class="${cls}" viewBox="0 0 100 100"><use href="#${id}"/></svg>`;
const cross = bad => `<svg class="x${bad ? ' bad' : ''}" viewBox="0 0 100 100"><path class="sh" d="M24 29 76 81M76 29 24 81"/><path d="M24 24 76 76"/><path d="M76 24 24 76"/></svg>`;

// S is everything worth saving. best maps level id to stars.
// cur.m holds one mark per cell: 0 empty, 1 cross (may be wrong, can be taken off), 2 dog, 3 wrong dog, 4 cross from a hint, 5 cross that has paid out
// cur is the board in play; saved keeps one unfinished board for each other kind of play (level, daily, endless).
let S = {pts: PT.start, best: {}, mute: false, music: true, auto: false, tut: false, cur: null, saved: {}, daily: {last: '', streak: 0, top: 0, stars: 0}, endless: 0,
  look: 'fluffy', dog: 'goldi', met: ['goldi'], own: ['pastel', 'sunset', 'meadow', 'tiles', 'none'], bg: 'sunset', theme: 'tiles', band: 'none'};
const DOGS = [
  {id: 'goldi', name: 'No outfit', need: '', ok: () => true},
  {id: 'bow', name: 'Bow', acc: 'bow', need: 'Finish 3 levels', ok: () => done() >= 3},
  {id: 'sleepy', name: 'Sleepy', face: 'sleep', acc: 'nightcap', need: 'Finish 6 levels', ok: () => done() >= 6},
  {id: 'party', name: 'Party', acc: 'party', need: 'Finish 10 levels', ok: () => done() >= 10},
  {id: 'beanie', name: 'Cosy', acc: 'beanie', need: 'Earn 15 stars', ok: () => stars() >= 15},
  {id: 'flower', name: 'Daisy', acc: 'flower', need: 'Finish a daily puzzle', ok: () => S.daily.top >= 1},
  {id: 'cool', name: 'Cool', acc: 'cool', need: 'Earn 30 stars', ok: () => stars() >= 30},
  {id: 'chef', name: 'Chef', acc: 'chef', need: 'Solve 3 endless boards', ok: () => S.endless >= 3},
  {id: 'pirate', name: 'Pirate', acc: 'pirate', need: 'Solve 10 endless boards', ok: () => S.endless >= 10},
  {id: 'space', name: 'Astro', acc: 'space', need: 'Reach a 3-day streak', ok: () => S.daily.top >= 3},
  {id: 'wizard', name: 'Wizard', acc: 'wizard', need: 'Finish 18 levels', ok: () => done() >= 18},
  {id: 'crown', name: 'Royal', acc: 'crown', need: 'Finish 23 levels', ok: () => done() >= 23}];
const SHOP = {
  band: ['Bandanas', [['none', 'No bandana', 0], ['red', 'Dotty red', 300], ['blue', 'Sailor blue', 300], ['daisy', 'Daisy green', 400], ['rainbow', 'Rainbow', 600]]],
  theme: ['Boards', [['tiles', 'Classic', 0], ['wood', 'Wooden', 400], ['bubble', 'Bubbles', 500], ['night', 'Midnight', 600]]],
  bg: ['Backgrounds', [['sunset', 'Sunset', 0], ['pastel', 'Pastel', 0], ['meadow', 'Meadow', 0], ['beach', 'Beach', 500], ['snow', 'Snowy hills', 500], ['stars', 'Starry night', 900]]]};
const done = () => LEVELS.filter(l => S.best[l.id]).length, stars = () => LEVELS.reduce((n, l) => n + (S.best[l.id] || 0), 0);
let tut = null, drag = null, L, N, at0 = 0, kind = 'level', busy = false, tool = 'x', pend = null, hintNow = null, shown = 0;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch {} };
const reg = i => L.regions[i / N | 0].charCodeAt(i % N) - 65;
const near = (a, b) => { const r = Math.abs((a / N | 0) - (b / N | 0)), c = Math.abs(a % N - b % N); return a !== b && (!r || !c || reg(a) === reg(b) || (r < 2 && c < 2)) };
const isDog = i => L.solution[i / N | 0] === i % N;
const cells = () => $('board').children;

const sfx = new Proxy({}, {get: (_, name) => k => Sound.play(name, k)}); // see sound.js
const buzz = p => { try { navigator.vibrate?.(p) } catch {} };

/* ---------- little effects ---------- */
const mid = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] };
const replay = (el, c, ms) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); if (ms) setTimeout(() => el.classList.remove(c), ms) };
const showPts = () => document.querySelectorAll('.pts .n').forEach(e => e.textContent = Math.round(shown));
let ptAnim = 0;
const countPts = () => {
  cancelAnimationFrame(ptAnim);
  if (calm) { shown = S.pts; return showPts() }
  const step = () => { const d = S.pts - shown; shown = Math.abs(d) < 1 ? S.pts : shown + d * .16; showPts(); if (shown !== S.pts) ptAnim = requestAnimationFrame(step) };
  step();
};
const afford = () => { $('hint').classList.toggle('poor', S.pts < PT.hint); $('fetch').classList.toggle('poor', S.pts < PT.fetch) };
const addPts = (n, from) => { S.pts += n; afford(); flyPts(n, from) };
const flyPts = (n, from) => {
  if (!from || calm) return countPts();
  const e = document.createElement('div'); e.className = 'fly'; e.textContent = '+' + n; document.body.append(e);
  const [x, y] = mid(from), [X, Y] = mid($('pts')), at = (a, b, s) => `translate(${a}px,${b}px) translate(-50%,-50%) scale(${s})`;
  e.animate([{transform: at(x, y, .4)}, {transform: at(x, y - 34, 1.25), offset: .35}, {transform: at(x, y - 38, 1.1), offset: .5}, {transform: at(X, Y, .6), opacity: .8}], {duration: 850, easing: 'ease-in-out'})
    .onfinish = () => { e.remove(); countPts(); replay($('pts'), 'bump', 300) };
};
const burst = (x, y, ids, n, far) => {
  if (calm) return;
  for (let k = 0; k < n; k++) {
    const e = document.createElement('div'), s = 16 + Math.random() * 20, a = Math.random() * 6.28, d = far * (.4 + Math.random() * .6);
    e.className = 'bit'; e.style.cssText = `width:${s}px;height:${s}px;color:${COL[k % 7][1]}`; e.innerHTML = use(ids[k % ids.length]); document.body.append(e);
    const dx = Math.cos(a) * d, dy = Math.sin(a) * d - far * .4, spin = Math.random() * 720 - 360;
    e.animate([{transform: `translate(${x}px,${y}px) scale(.2)`}, {transform: `translate(${x + dx}px,${y + dy}px) rotate(${spin / 2}deg)`, offset: .45, easing: 'ease-in'}, {transform: `translate(${x + dx * 1.3}px,${y + dy + far * 1.5}px) rotate(${spin}deg)`, opacity: 0}],
      {duration: 900 + Math.random() * 900, easing: 'ease-out'}).onfinish = () => e.remove();
  }
};
const say = (t, face = 'happy') => { $('msg').textContent = t; $('face').innerHTML = look(face); $('hintrow').hidden = true; replay($('coach'), 'pop', 500) };

/* ---------- drawing ---------- */
const look = (face = 'happy', id = S.dog, band = S.band, breed = S.look) => {
  const d = DOGS.find(d => d.id === id) || DOGS[0], b = LOOKS.find(l => l.k === breed) || LOOKS[0], f = face === 'happy' ? d.face || 'happy' : face;
  // accessories are drawn for the classic head (skull top at 12, eyes at 35/65 and 47); move them to fit this one
  const [ex, ey] = b.eye, sx = (50 - ex) / 15, sy = (ey - b.top) / 35, put = (id, sx, sy, x, y) => `<g transform="translate(${50 - 50 * sx + x} ${y}) scale(${sx} ${sy})"><use href="#${id}" width="100" height="100"/></g>`;
  const a = d.acc, acc = !a ? '' : a === 'space' ? put('acc-space', 1, 1, 0, 0) : a === 'cool' ? put('acc-cool', Math.min(sx, 1.2), Math.min(sx, 1.2), 0, ey - 47 * Math.min(sx, 1.2)) : a === 'pirate' ? put('acc-pirate', sx, sy, 0, b.top - 12 * sy) : put('acc-' + a, b.hat, b.hat, 0, b.top - 12 * b.hat);
  const worn = band === 'none' || a === 'space' ? '' : put('band-' + band, b.wide, 1, 0, b.chin);
  return `<use href="#dog-${b.k === 'classic' ? '' : b.k + '-'}${f}${worn && b.k === 'cream' ? '-bare' : ''}" width="100" height="100"/>` + (b.turn ? `<g transform="rotate(${b.turn} 50 55)">${worn}${acc}</g>` : worn + acc);
};
const pup = (face, cls = '', id, band, breed) => `<svg class="${cls}" viewBox="0 0 100 100">${look(face, id, band, breed)}</svg>`;
const starRow = n => [0, 1, 2].map(i => `<svg class="${i < n ? '' : 'off'}" style="--i:${i}" viewBox="0 0 100 100"><use href="#star"/></svg>`).join('');
const ballRow = n => [0, 1, 2].map(i => `<svg class="${i < n ? '' : 'off'}" style="--i:${i}" viewBox="0 0 100 100"><use href="#ball"/></svg>`).join('');
const lives = () => { $('lives').innerHTML = ballRow(S.cur.balls); $('lives').setAttribute('aria-label', S.cur.balls + ' of 3 tries left') };
const label = i => cells()[i].setAttribute('aria-label', `Row ${(i / N | 0) + 1}, column ${i % N + 1}, ${COL[reg(i)][0]}, ${['empty', 'crossed', 'dog', 'crossed', 'crossed', 'crossed'][S.cur.m[i]]}`);
const paint = i => { const v = S.cur.m[i]; cells()[i].innerHTML = v === 2 ? pup('happy', 'dog') : v ? cross(v === 3) : ''; label(i) };
const setTool = t => { tool = t; $('tx').setAttribute('aria-pressed', t === 'x'); $('td').setAttribute('aria-pressed', t === 'd') };
const swap = id => { for (const s of ['home', 'map', 'game']) $(s).hidden = s !== id; replay($(id), 'enter', 500) };
const sceneName = () => SHOP.bg[1].find(b => b[0] === S.bg)[1];
const wear = () => { $('scene').textContent = sceneName(); document.body.dataset.bg = S.bg; document.body.dataset.theme = S.theme; $('pet').innerHTML = pup('happy'); $('td').firstElementChild.innerHTML = look(); $('face').innerHTML = look() };
const kept = k => S.cur?.kind === k ? S.cur : S.saved[k];
const nextLevel = () => { const k = kept('level'), i = k ? LEVELS.findIndex(l => l.id === k.id) : LEVELS.findIndex(l => !S.best[l.id]); return Math.max(0, i) };
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dayBefore = s => { const [y, m, d] = s.split('-').map(Number); return day(new Date(y, m - 1, d - 1)) };
const streak = () => [day(), dayBefore(day())].includes(S.daily.last) ? S.daily.streak : 0;
const home = () => {
  flush(); clearHint(); shut(); swap('home'); wear();
  $('play').textContent = `${kept('level') ? 'Keep playing' : 'Play'} level ${nextLevel() + 1}`;
  $('dailysub').textContent = S.daily.last === day() ? 'Done for today' : kept('daily')?.id === 'D' + day() ? 'Keep playing' : 'New board is ready';
  $('streak').textContent = streak(); $('endsub').textContent = kept('endless') ? 'Keep playing' : `${S.endless} solved`;
  $('mapsub').textContent = `${stars()}/${LEVELS.length * 3}`; $('dogsub').textContent = 'Pick yours';
  countPts();
};

/* the level map: one winding path per chapter that the dog walks along. The first chapter holds 23 levels, the rest 20 each */
const CHAPTERS = ['Puppy Park', 'Daisy Lane', 'Tennis Meadow', 'Biscuit Hill', 'Muddy Creek', 'Squirrel Woods', 'Stick Forest', 'Bone Valley', 'Windy Ridge', 'Moonlight Trail', 'Golden Peak'];
const chOf = i => i < 23 ? 0 : 1 + ((i - 23) / 20 | 0), chFrom = c => c ? 3 + c * 20 : 0, chTo = c => Math.min(LEVELS.length, 23 + c * 20);
const GAP = 92, mx = t => 180 + 112 * Math.sin(t * .95);
let ch = 0, MH = 0;
const my = t => MH - 96 - t * GAP;
const standAt = t => { const d = $('walker'); d.style.left = mx(t) / 3.6 + '%'; d.style.top = (my(t) - 46) / MH * 100 + '%' };
const drawMap = c => {
  ch = c; const a = chFrom(c), ls = LEVELS.slice(a, chTo(c)), n = ls.length, end = c < CHAPTERS.length - 1; MH = n * GAP + 150;
  $('mname').textContent = CHAPTERS[c]; $('mstars').textContent = `${ls.reduce((t, l) => t + (S.best[l.id] || 0), 0)} of ${n * 3}`; $('mrange').textContent = `Levels ${a + 1} to ${a + n}`;
  $('mprev').disabled = !c; $('mnext').disabled = !end;
  const pts = Array.from({length: (n - 1) * 8 + 1}, (_, k) => `${mx(k / 8).toFixed(1)} ${my(k / 8).toFixed(1)}`).join('L');
  const kinds = [['tree', 'daisy', 'bush', 'tree', 'daisy'], ['daisy', 'daisy', 'bush', 'daisy', 'tree'], ['bush', 'tree', 'daisy', 'bush', 'bush'], ['tree', 'tree', 'bush', 'tree', 'daisy']][c % 4];
  const deco = ls.map((_, i) => { const id = kinds[i % 5], z = {tree: 74, bush: 52, daisy: 30}[id], x = mx(i) > 180 ? 52 - i % 3 * 12 : 306 + i % 3 * 12; return `<use href="#${id}" x="${x - z / 2}" y="${my(i) - z / 2}" width="${z}" height="${z}"/>` }).join('');
  $('trail').innerHTML = `<svg viewBox="0 0 360 ${MH}">${deco}<use href="#doghouse" x="${mx(n - 1) - 45}" y="${my(n - 1) - 128}" width="90" height="90"/><path d="M${pts}" class="road"/><path d="M${pts}" class="dash"/></svg>` +
    ls.map((l, i) => `<button class="lv${S.best[l.id] ? ' done' : ''}${a + i > 98 ? ' long' : ''}" data-go="level:${a + i}" style="left:${mx(i) / 3.6}%;top:${my(i) / MH * 100}%" aria-label="Level ${a + i + 1}, ${l.size} dogs, ${S.best[l.id] || 0} stars">${a + i + 1}<span class="stars">${S.best[l.id] ? starRow(S.best[l.id]) : ''}</span></button>`).join('') + `<div id="walker">${pup('happy')}</div>`;
};
const see = t => { const sc = $('trail').parentElement; sc.scrollTop = $('trail').offsetHeight * my(t) / MH - sc.clientHeight * .55 };
// turn to another chapter; the dog only shows where the player is
const turn = c => { drawMap(c); const at = nextLevel(), here = chOf(at) === c; $('walker').hidden = !here; if (here) standAt(at - chFrom(c)); see(here ? at - chFrom(c) : 0); replay($('trail'), 'enter', 500) };
const toMap = (from, to, then) => {
  flush(); clearHint(); shut(); swap('map'); countPts();
  if (to == null) return turn(chOf(nextLevel()));
  const c = chOf(to), b = to - chFrom(c), a = chOf(from) === c ? from - chFrom(c) : -.8; // a new chapter starts from the foot of its path
  drawMap(c); standAt(a); see(a);
  $('walker').classList.add('walk'); const t0 = performance.now(), ms = calm ? 1 : 1100;
  const step = now => { if ($('map').hidden || ch !== c) return; const k = Math.min(1, Math.max(0, now - t0) / ms), t = a + (b - a) * k; standAt(t); see(t); k < 1 ? requestAnimationFrame(step) : ($('walker').classList.remove('walk'), setTimeout(() => $('map').hidden || ch !== c || then(), 250)) };
  requestAnimationFrame(step);
};

/* k is level, daily or endless; l is the board */
const open = (k, l, fresh) => {
  if (S.cur) S.saved[S.cur.kind] = S.cur;
  kind = k; L = l; N = L.size; busy = false; pend = null; hintNow = null; tut = null; shut();
  if (k === 'level') at0 = LEVELS.indexOf(l);
  const old = S.saved[k]; S.cur = !fresh && old?.id === L.id ? old : {kind: k, id: L.id, m: Array(N * N).fill(0), balls: 3, got: 0, miss: 0, aid: 0, log: [], ...(k === 'level' ? {} : {board: L})};
  delete S.saved[k];
  $('ttl').innerHTML = `${k === 'level' ? 'Level ' + (at0 + 1) : k === 'daily' ? 'Daily' : 'Endless'}<small>${N} dogs to find</small>`;
  const b = $('board'); b.className = 'board'; b.style.gridTemplate = `repeat(${N},minmax(0,1fr))/repeat(${N},minmax(0,1fr))`;
  b.innerHTML = Array.from({length: N * N}, (_, i) => `<button class="cell" data-i="${i}" tabindex="${i ? -1 : 0}" style="--c:${COL[reg(i)][1]};--d:${(i / N | 0) + i % N}"></button>`).join('');
  S.cur.m.forEach((_, i) => paint(i));
  setTool('x'); lives(); afford(); $('game').classList.toggle('large', N > 8); swap('game'); wear(); countPts(); autoCross(); save();
  if (k === 'level' && !at0 && !S.tut && !S.best.L1) { tut = true; return guide() }
  say(k === 'daily' ? 'Today’s board! Come back tomorrow to grow your streak.' : k === 'endless' ? 'A brand new yard. Nobody has sniffed here before!' : at0 % 3 ? 'No mistakes and no hints earns three stars.' : 'Crosses pay out once a dog you find proves them right.');
};
const digging = async (k, make) => {
  sheet(`<div class="card dig">${pup('happy')}<h3>Digging…</h3><p>Goldi is making a new board</p></div>`);
  const token = dig = {}; const l = await make(); if (dig === token && !$('modal').hidden) open(k, l);
};
let dig;
const daily = () => {
  const id = 'D' + day(), k = kept('daily'); if (k?.id === id) return open('daily', k.board);
  if (S.daily.last === day()) return sheet(`<div class="card win">${pup('wink')}<h3>All done today</h3><div class="stars big">${starRow(S.daily.stars)}</div><p>Your streak is ${S.daily.streak} ${S.daily.streak === 1 ? 'day' : 'days'}. A new board arrives tomorrow.</p><div class="row"><button class="btn" data-go="endless">Play endless</button><button class="btn alt" data-go="home">Home</button></div></div>`);
  digging('daily', () => Boards.make(['medium', 'easy', 'easy', 'medium', 'medium', 'hard', 'hard'][new Date().getDay()], id));
};
const endless = lvl => {
  if (!lvl) return sheet(`<div class="card sheet"><h3>Endless mode</h3><p>A fresh board every time. How tricky?</p><div class="row">${kept('endless') ? '<button class="btn" data-go="endless:go">Keep playing</button>' : ''}${[['easy', 'Easy, 6×6'], ['medium', 'Medium, 7×7'], ['hard', 'Hard, 8×8'], ['expert', 'Expert, 9×9']].map(([d, t]) => `<button class="btn alt" data-go="endless:${d}">${t}</button>`).join('')}</div>${X}</div>`);
  if (lvl === 'go') return open('endless', kept('endless').board);
  S.diff = lvl; digging('endless', () => Boards.make(lvl, 'E' + lvl + Date.now()));
};

/* ---------- sheets: dogs, shop, settings ---------- */
const X = '<button class="round x-close" data-go="shut" aria-label="Close"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg></button>';
const sheet = h => { const top = $('modal').querySelector('.scroll')?.scrollTop || 0; $('modal').innerHTML = h; $('modal').hidden = false; const s = $('modal').querySelector('.scroll'); if (s) s.scrollTop = top; $('modal').querySelector('button')?.focus({preventScroll: true}) };
const shut = () => { dig = null; $('modal').hidden = true; $('modal').innerHTML = '' };
const meet = () => { const n = DOGS.filter(d => !S.met.includes(d.id) && d.ok()); n.forEach(d => S.met.push(d.id)); return n };
const dogs = () => sheet(`<div class="card sheet"><h3>Your dog</h3><p>Pick a golden, then dress it up</p><div class="scroll"><div class="grid">${LOOKS.map(l => `<button class="item${S.look === l.k ? ' on' : ''}" data-go="look:${l.k}">${pup('happy', '', 'goldi', 'none', l.k)}<b>${l.n}</b><span>${S.look === l.k ? 'Playing' : 'Pick'}</span></button>`).join('')}</div><h4>Outfits</h4><div class="grid">${DOGS.map(d => { const has = S.met.includes(d.id); return `<button class="item${S.dog === d.id ? ' on' : ''}" ${has ? `data-go="dog:${d.id}"` : 'disabled'}>${pup('happy', has ? '' : 'shade', d.id, 'none')}<b>${has ? d.name : '?'}</b><span>${has ? S.dog === d.id ? 'Wearing' : 'Wear' : d.need}</span></button>` }).join('')}</div></div>${X}</div>`);
const pic = (k, id) => k === 'band' ? pup('happy', '', 'goldi', id) : k === 'theme' ? `<span class="tpic" data-theme="${id}">${[0, 1, 2, 3].map(i => `<i style="--c:${COL[i * 2 % 7][1]}"></i>`).join('')}</span>` : `<svg class="bpic" data-bg="${id}" viewBox="0 0 100 80"><path fill="var(--s1)" d="M0 0h100v80H0z"/><circle cx="74" cy="22" r="11" fill="var(--sun)"/><path fill="var(--h1)" d="M0 48q40-20 100 0v32H0z"/><path fill="var(--h3)" d="M0 62q50-14 100 2v16H0z"/></svg>`;
const shop = msg => sheet(`<div class="card sheet"><h3>Shop</h3><p>${msg || `You have ${S.pts} points`}</p><div class="scroll">${Object.entries(SHOP).map(([k, [t, items]]) => `<h4>${t}</h4><div class="grid">${items.map(([id, name, cost]) => { const own = S.own.includes(id), on = S[k] === id; return `<button class="item${on ? ' on' : ''}${!own && S.pts < cost ? ' dear' : ''}" data-go="buy:${k}:${id}">${pic(k, id)}<b>${name}</b><span>${on ? 'In use' : own ? 'Use' : `${use('bone')}${cost}`}</span></button>` }).join('')}</div>`).join('')}</div>${X}</div>`);
const buy = (k, id) => {
  const [, name, cost] = SHOP[k][1].find(i => i[0] === id); let m;
  if (!S.own.includes(id)) { if (S.pts < cost) { sfx.bad(); return shop(`${name} needs ${cost - S.pts} more points`) } S.pts -= cost; S.own.push(id); m = `${name} is yours!`; sfx.dog(); burst(innerWidth / 2, innerHeight * .3, ['bone', 'paw', 'star'], 18, 200) } else sfx.tap();
  S[k] = id; save(); wear(); repaint(); countPts(); afford(); shop(m);
};
const repaint = () => { if (!$('game').hidden && S.cur) S.cur.m.forEach((v, i) => v === 2 && paint(i)) };
const settings = () => sheet(`<div class="card sheet"><h3>Settings</h3><div class="row"><button class="opt" role="switch" aria-checked="${!S.mute}" data-go="sound"><span><b>Sound</b></span><i></i></button><button class="opt" role="switch" aria-checked="${S.music}" data-go="music"><span><b>Music</b></span><i></i></button><button class="opt" data-go="scene"><span><b>Background</b>Tap to change</span><b>${sceneName()}</b></button><button class="opt" role="switch" aria-checked="${S.auto}" data-go="auto"><span><b>Auto-X</b>Crosses out squares for you when you find a dog. Those crosses earn no points.</span><i></i></button><button class="btn alt" data-go="teach">Show me how to play</button></div>${X}</div>`);

/* ---------- moves ---------- */
const loseBall = () => {
  S.cur.balls--; S.cur.miss++; const b = $('lives').children[S.cur.balls], [x, y] = mid(b); lives(); buzz([40, 40, 80]); sfx.bad();
  if (!calm) {
    const e = document.createElement('div'); e.className = 'bit'; e.style.cssText = 'width:36px;height:36px'; e.innerHTML = use('ball'); document.body.append(e);
    const p = (a, h, r) => `translate(${x - 18 + a}px,${y - 18 + h}px) rotate(${r}deg)`;
    e.animate([{transform: p(0, 0, 0), easing: 'ease-in'}, {transform: p(-40, 200, -200), easing: 'ease-out'}, {transform: p(-80, 100, -360), easing: 'ease-in'}, {transform: p(-150, innerHeight, -700)}], {duration: 1300}).onfinish = () => e.remove();
  }
  if (!S.cur.balls) { busy = true; setTimeout(lost, 1000) }
};
// A cross pays only when a dog already found rules that square out, so points never give away the answer.
const payCrosses = () => {
  const dogs = S.cur.m.flatMap((v, i) => v === 2 ? [i] : []);
  const due = S.cur.m.flatMap((v, i) => v === 1 && dogs.some(d => near(d, i)) ? [i] : []);
  due.forEach((i, k) => { S.cur.m[i] = 5; S.cur.got += PT.cross; const el = cells()[i]; S.pts += PT.cross; setTimeout(() => { flyPts(PT.cross, el); sfx.cross(k) }, calm ? 0 : k * 55) });
  afford(); return due.length;
};
const autoCross = () => {
  if (!S.auto || !S.cur) return; const dogs = S.cur.m.flatMap((v, i) => v === 2 ? [i] : []); let k = 0;
  S.cur.m.forEach((v, i) => { if (!v && dogs.some(d => near(d, i))) { S.cur.m[i] = 4; const el = cells()[i]; setTimeout(() => cells()[i] === el && S.cur && paint(i), calm ? 0 : k++ * 30) } });
};
const jot = (i, was) => { const g = S.cur.log; if (drag?.moved && drag.log) drag.log.push([i, was]); else { const e = [[i, was]]; g.push(e); if (drag?.moved) drag.log = e; if (g.length > 60) g.shift() } };
const doCross = i => {
  if (S.cur.m[i]) return;
  jot(i, 0);
  S.cur.m[i] = 1; const el = cells()[i]; if (!el.querySelector('.x')) el.innerHTML = cross(); label(i);
  if (!payCrosses()) sfx.tap(); buzz(8); save(); guide();
};
const unCross = i => { jot(i, 1); S.cur.m[i] = 0; paint(i); save() };
const clash = i => {
  const r = i / N | 0, c = i % N, d = S.cur.m.findIndex((v, j) => v === 2 && ((j / N | 0) === r || j % N === c || reg(j) === reg(i) || (Math.abs((j / N | 0) - r) < 2 && Math.abs(j % N - c) < 2)));
  if (d < 0) return 'No dog on that square. Look for what else it would block.';
  replay(cells()[d], 'no', 400);
  return (d / N | 0) === r ? 'That row already has its dog.' : d % N === c ? 'That column already has its dog.' : reg(d) === reg(i) ? `The ${COL[reg(i)][0]} yard already has its dog.` : 'Too close! Dogs can’t touch, even at the corners.';
};
const doDog = (i, free) => {
  const el = cells()[i];
  if (S.cur.m[i] && !(free && S.cur.m[i] === 1)) { if (S.cur.m[i] !== 2) replay(el, 'no', 400); return }
  if (!isDog(i)) {
    el.innerHTML = pup('sad'); replay(el, 'no', 400); say(clash(i), 'sad');
    S.cur.m[i] = 3; setTimeout(() => { if (cells()[i] === el) paint(i) }, 750); loseBall(); return save();
  }
  S.cur.m[i] = 2; paint(i); sfx.dog(); buzz(25);
  const r = i / N | 0, c = i % N, [x, y] = mid(el); burst(x, y, ['paw', 'bone'], 9, 90);
  [...cells()].forEach((e, j) => { const R = j / N | 0, C = j % N; if (R === r || C === c || reg(j) === reg(i)) { e.style.setProperty('--w', (Math.abs(R - r) + Math.abs(C - c)) * 45 + 'ms'); replay(e, 'wave', 1300) } });
  if (!free) { S.cur.got += PT.dog; addPts(PT.dog, el) }
  setTimeout(() => { if (S.cur && cells()[i] === el) { payCrosses(); autoCross(); save(); if (!busy) guide() } }, 260);
  const left = N - S.cur.m.filter(v => v === 2).length;
  if (!left) { busy = true; setTimeout(won, 900) } else say([`Woof! ${left} more to find.`, `Good nose! ${left} to go.`][left % 2], left % 2 ? 'wink' : 'happy');
  save();
};
// Takes back your last cross move. Crosses that have already paid out are proven right, so they stay.
const undo = () => {
  if (busy || tut) return; flush(); clearHint(); let e;
  while (e = S.cur.log.pop()) {
    const live = e.filter(([i, was]) => S.cur.m[i] === (was ? 0 : 1)); if (!live.length) continue;
    live.forEach(([i, was]) => { S.cur.m[i] = was; paint(i) }); payCrosses(); save(); sfx.undo(); return say('Took that back.');
  }
  replay($('undo'), 'no', 400); say('No crosses to take back. Dogs and proven crosses stay put.');
};
const flush = () => { if (!pend) return; const p = pend; pend = null; clearTimeout(p.t); p.was ? unCross(p.i) : doCross(p.i) };
const tap = i => {
  if (busy) return;
  if (tut && !allowed(i)) return replay(cells()[i], 'no', 400);
  clearHint();
  const v = S.cur.m[i], el = cells()[i];
  if (pend?.i === i) { clearTimeout(pend.t); pend = null; S.cur.m[i] = 0; el.innerHTML = ''; return doDog(i) }
  flush();
  if (tool === 'd' && !v) return doDog(i);
  if (v > 1) { if (v > 2) replay(el, 'no', 400); return }
  el.innerHTML = v ? '' : cross(); sfx.tap(); pend = {i, was: v, t: setTimeout(flush, TAP)}; // wait to see if it is a double-tap
};

/* ---------- end of level ---------- */
const won = () => {
  payCrosses(); const {balls, got, miss, aid} = S.cur, bonus = balls * PT.ball, id = L.id, st = Math.max(1, 3 - miss - (aid ? 1 : 0)), lv = at0, k0 = kind, chEnd = kind === 'level' && at0 === chTo(chOf(at0)) - 1, last = lv === LEVELS.length - 1;
  let j = 0, extra = 0, line = ''; [...cells()].forEach((e, i) => { if (S.cur.m[i] === 2) { e.style.setProperty('--j', j++); e.classList.add('jump') } });
  if (kind === 'level') S.best[id] = Math.max(S.best[id] || 0, st);
  else if (kind === 'endless') { S.endless++; line = `That makes ${S.endless} endless ${S.endless === 1 ? 'board' : 'boards'}.` }
  else if (S.daily.last !== id.slice(1)) {
    const d = id.slice(1), n = S.daily.last === dayBefore(d) ? S.daily.streak + 1 : 1; S.daily = {last: d, streak: n, top: Math.max(S.daily.top, n), stars: st};
    extra = 50 + 25 * Math.min(n, 6); line = `${n}-day streak! That's ${extra} extra points.`;
  }
  if (!at0 && kind === 'level') S.tut = true;
  S.cur = null; S.pts += bonus + extra; const fresh = meet(); save(); say('We found everyone! Best human ever!', 'wink'); sfx.win(); buzz([30, 50, 30, 50, 60]);
  for (let k = 0; k < 4; k++) setTimeout(() => burst(innerWidth * (.2 + Math.random() * .6), innerHeight * .35, ['bone', 'paw', 'ball', 'star'], 16, 230), k * 260);
  setTimeout(() => {
    countPts(); if ($('game').hidden) return;
    const tip = st === 3 ? '' : miss ? 'No wrong dogs' + (aid ? ' and no hints' : '') + ' gets you three stars.' : 'Skip the hints for three stars.';
    const go = k0 === 'level' ? last ? '' : `<button class="btn" data-go="walk:${lv}">Next level</button>` : k0 === 'endless' ? `<button class="btn" data-go="endless:${S.diff || 'easy'}">Another one</button>` : '';
    sheet(`<div class="card win">${pup('wink')}<h3>${k0 === 'level' && last ? 'Best in show!' : chEnd ? 'Chapter done!' : 'Good human!'}</h3><div class="stars big">${starRow(st)}</div><p>${got} points from the board, plus ${bonus} for balls left. ${line} ${tip}</p>${fresh.map(d => `<button class="friend" data-go="dog:${d.id}">${pup('happy', '', d.id, 'none')}<span><b>New outfit: ${d.name}</b>Tap to put it on</span></button>`).join('')}<div class="row">${go}<button class="btn ${go ? 'alt' : ''}" data-go="${k0 === 'level' ? 'map' : 'home'}">${k0 === 'level' ? 'Level map' : 'Home'}</button></div></div>`);
  }, 1700);
};
const lost = () => {
  S.cur = null; save(); sfx.lose();
  sheet(`<div class="card lose">${pup('sleep')}<h3>Nap time</h3><p>All three balls rolled away. You keep your points, so have another go.</p><div class="row"><button class="btn" data-go="again">Try again</button><button class="btn alt" data-go="${kind === 'level' ? 'map' : 'home'}">${kind === 'level' ? 'Level map' : 'Home'}</button></div></div>`);
};

/* ---------- interactive tutorial, played on level 1 ---------- */
const STEPS = () => {
  const y = i => COL[reg(i)][0];
  return [
    {on: [4], dog: true, t: `The ${y(4)} yard has just one square, so its dog must be there. Double-tap it!`},
    {on: [0, 1, 2, 3], t: 'Each row has only one dog. Drag across the rest of this row to cross it out.'},
    {on: [8, 9, 14, 19, 24], t: 'Each column has one dog too, and dogs never touch. Cross these out as well.'},
    {on: [13], dog: true, t: `Now the ${y(13)} yard has one square left. Double-tap to find its dog!`}];
};
const step = () => STEPS().find(s => s.on.some(i => s.dog ? S.cur.m[i] !== 2 : !S.cur.m[i]));
const allowed = i => { const s = step(); return !s || s.on.includes(i) };
const guide = () => {
  if (!tut || !S.cur) return; const s = step(), b = $('board');
  [...cells()].forEach((e, i) => { e.classList.toggle('hl', !!s?.on.includes(i) && !S.cur.m[i]); e.classList.toggle('why', !!s?.on.includes(i)) }); b.classList.toggle('dim', !!s);
  if (s) { if ($('msg').textContent !== s.t) say(s.t, s.dog ? 'wink' : 'happy'); return }
  tut = null; S.tut = true; save(); say('You’ve got it! Three more to find. If you’re stuck, tap Hint.', 'wink');
};

/* ---------- hints: find the next step a person could reason out ---------- */
const deduce = m => {
  const all = [...m.keys()], dogs = all.filter(i => m[i] === 2), wrong = all.filter(i => m[i] === 1 && isDog(i)), cand = all.filter(i => !m[i] && !dogs.some(d => near(d, i)));
  if (wrong.length) return {off: wrong, why: [], text: 'Hmm, my nose says something is hiding under this cross. Take it off?'};
  const f = {row: i => i / N | 0, col: i => i % N, reg}, nm = (k, v) => k === 'row' ? `row ${v + 1}` : k === 'col' ? `column ${v + 1}` : `the ${COL[v][0]} yard`;
  const units = []; for (const k in f) for (const v of new Set(all.map(f[k]))) if (!dogs.some(d => f[k](d) === v)) units.push({k, v, c: cand.filter(i => f[k](i) === v)});
  for (const u of units) if (u.c.length === 1) return {dog: u.c[0], why: all.filter(i => f[u.k](i) === u.v), text: `Only one square is left in ${nm(u.k, u.v)}. A dog must be there!`};
  for (const d of dogs) { const x = all.filter(i => !m[i] && near(d, i)); if (x.length) return {x, why: [d], text: 'This dog fills its row, column and yard, and nobody can touch it. Cross these out.'} }
  const pick = (a, k, s = 0) => k ? a.slice(s).flatMap((_, j) => pick(a, k - 1, s + j + 1).map(r => [a[s + j], ...r])) : [[]];
  const list = (k, vs) => vs.map(v => nm(k, v)).join(' and ');
  for (let n = 1; n <= 3; n++) {
    for (const [A, B] of [['reg', 'row'], ['reg', 'col'], ['row', 'reg'], ['col', 'reg']]) for (const g of pick(units.filter(u => u.k === A), n)) {
      const inA = g.flatMap(u => u.c), bs = [...new Set(inA.map(f[B]))]; if (bs.length !== n) continue;
      const x = cand.filter(i => bs.includes(f[B](i)) && !inA.includes(i));
      if (x.length) return {x, why: inA, text: `${n > 1 ? 'The dogs' : 'The dog'} of ${list(A, g.map(u => u.v))} must sit in ${list(B, bs)}, so nobody else fits there.`};
    }
    if (n === 1) for (const i of cand) { const u = units.find(u => !u.c.includes(i) && u.c.every(j => near(i, j))); if (u) return {x: [i], why: u.c, text: `A dog here would leave no space in ${nm(u.k, u.v)}. Cross it out.`} }
  }
  const dog = all.find(i => !m[i] && isDog(i)); return {dog, why: [], text: 'I can smell a dog right here!'};
};
const clearHint = () => { if (!hintNow?.on) return; hintNow.on = false; $('board').classList.remove('dim'); [...cells()].forEach(e => e.classList.remove('hl', 'why')); say('Your turn. What do you see?') };
const poor = n => { say(`You need ${n - S.pts} more points. Right crosses give ${PT.cross}, dogs give ${PT.dog}.`, 'sad'); replay($('pts'), 'bump', 300); sfx.bad() };
const pay = n => { S.pts -= n; countPts(); afford(); save() };
const hint = () => {
  if (tut) return; flush(); if (busy) return; if (hintNow?.on) return clearHint();
  const key = S.cur.id + S.cur.m.join('');
  if (hintNow?.key !== key) { if (S.pts < PT.hint) return poor(PT.hint); pay(PT.hint); S.cur.aid = 1; hintNow = {key, ...deduce(S.cur.m)} } // same position: already paid for
  hintNow.on = true; sfx.sniff(); say(hintNow.text, 'wink'); $('hintrow').hidden = false; $('board').classList.add('dim');
  hintNow.why.forEach(i => cells()[i].classList.add('why')); (hintNow.off || hintNow.x || [hintNow.dog]).forEach(i => cells()[i].classList.add('hl'));
};
const apply = () => {
  const h = hintNow; if (!h?.on || busy) return; clearHint();
  if (h.dog != null) return doDog(h.dog, true);
  if (h.off) { h.off.forEach(unCross); return say('All clear. Now have another look!') }
  h.x.forEach((i, k) => { S.cur.m[i] = 4; setTimeout(() => { if (S.cur?.m[i] === 4) { paint(i); sfx.tap() } }, calm ? 0 : k * 60) }); save(); say('Crossed out! Hinted squares don’t earn points.');
};
const fetchDog = () => {
  if (tut) return; flush(); if (busy) return; clearHint(); if (S.pts < PT.fetch) return poor(PT.fetch);
  const i = S.cur.m.findIndex((v, i) => v !== 2 && isDog(i)); pay(PT.fetch); S.cur.aid = 1; doDog(i, true);
};

/* ---------- input ---------- */
const at = e => { const c = document.elementFromPoint(e.clientX, e.clientY)?.closest('.cell'); return c ? +c.dataset.i : -1 };
const B = $('board');
B.addEventListener('pointerdown', e => { const i = at(e); if (i < 0 || busy || !e.isPrimary) return; drag = {i, moved: false, seen: i}; try { B.setPointerCapture(e.pointerId) } catch {} });
B.addEventListener('pointermove', e => {
  if (!drag || busy || tool === 'd') return; const i = at(e); if (i < 0 || i === drag.seen || (tut && (step()?.dog || !allowed(i) || !allowed(drag.i)))) return;
  if (!drag.moved) { drag.moved = true; clearHint(); flush(); doCross(drag.i) }
  drag.seen = i; doCross(i);
});
B.addEventListener('pointerup', () => { const d = drag; drag = null; if (d && !d.moved) tap(d.i) });
B.addEventListener('pointercancel', () => drag = null);
B.addEventListener('keydown', e => {
  const i = +e.target.dataset?.i; if (Number.isNaN(i)) return;
  const go = {ArrowRight: i % N < N - 1 ? 1 : 0, ArrowLeft: i % N ? -1 : 0, ArrowDown: i < N * N - N ? N : 0, ArrowUp: i >= N ? -N : 0}[e.key];
  if (go !== undefined) { e.preventDefault(); e.target.tabIndex = -1; const t = cells()[i + go]; t.tabIndex = 0; t.focus() }
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) tap(i) }
  else if (e.key.toLowerCase() === 'd' && !busy && !tut) { flush(); if (!busy) { clearHint(); doDog(i) } }
});
const GO = {
  home, map: () => toMap(), chapter: d => turn(Math.max(0, Math.min(CHAPTERS.length - 1, ch + +d))), shut, dogs, shop: () => shop(), settings, daily, endless,
  play: () => open('level', LEVELS[nextLevel()]), level: i => open('level', LEVELS[i]), again: () => open(kind, L, true),
  walk: i => toMap(+i, +i + 1, () => open('level', LEVELS[+i + 1])),
  dog: id => { S.dog = id; save(); wear(); repaint(); sfx.pet(); const f = $('modal').querySelector('.friend'); f ? $('modal').querySelectorAll('.friend').forEach(b => b.dataset.go.endsWith(id) && (b.querySelector('span').innerHTML = '<b>Woof!</b>Looking good')) : dogs() },
  look: k => { S.look = k; save(); wear(); repaint(); sfx.pet(); dogs() },
  buy, sound: () => { S.mute = !S.mute; Sound.set(!S.mute, S.music); save(); sfx.tap(); settings() }, music: () => { S.music = !S.music; Sound.set(!S.mute, S.music); save(); settings() },
  scene: () => { const own = SHOP.bg[1].map(b => b[0]).filter(b => S.own.includes(b)); S.bg = own[(own.indexOf(S.bg) + 1) % own.length]; save(); wear(); if (!$('modal').hidden) settings() }, auto: () => { S.auto = !S.auto; save(); if (!$('game').hidden && !busy) { flush(); autoCross(); save(); guide() } settings() },
  teach: () => { S.tut = false; delete S.saved.level; if (S.cur?.kind === 'level') S.cur = null; const b = S.best.L1; delete S.best.L1; open('level', LEVELS[0], true); if (b) S.best.L1 = b; save() }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (!b) { if (e.target === $('modal') && $('modal').querySelector('.x-close')) shut(); return } const [f, ...a] = b.dataset.go.split(':'); if (!['dog', 'look', 'buy'].includes(f)) sfx.tap(); GO[f](...a) });
$('back').onclick = () => { if (busy) return; sfx.tap(); flush(); kind === 'level' ? toMap() : home() };
$('tx').onclick = () => { setTool('x'); sfx.tap() }; $('td').onclick = () => { flush(); setTool('d'); sfx.tap(); say('Dog mode: one tap places a dog.') };
$('hint').onclick = hint; $('undo').onclick = undo; $('fetch').onclick = fetchDog; $('apply').onclick = apply; $('close').onclick = clearHint;
$('pet').onclick = () => { sfx.pet(); const [x, y] = mid($('pet')); burst(x, y, ['paw', 'bone'], 12, 150) };
document.querySelector('h1').innerHTML = [...'GoldiDoku'].map((c, i) => `<span style="--i:${i}" aria-hidden="true">${c}</span>`).join('');
const ok = d => d && typeof d.pts === 'number' && d.best;
const boot = d => {
  if (!ok(d)) try { d = JSON.parse(localStorage.getItem(KEY)) } catch {}
  if (ok(d)) S = {...S, ...d, bg: d.look ? d.bg : 'sunset'}; // saves from before the dog picker move to the new default once
  delete S.in;
  S.met = S.met.map(m => m === 'puppy' ? 'bow' : m); if (S.dog === 'puppy') S.dog = 'bow'; // the unlockable puppy became an outfit when all looks became free
  if (S.cur) S.cur = {kind: 'level', miss: 3 - S.cur.balls, aid: 0, log: [], ...S.cur};
  // First demo kept results by position for three levels, now called L1 to L3
  if (Array.isArray(S.best)) S.best = Object.fromEntries(S.best.flatMap((b, i) => b ? [['L' + (i + 1), b]] : []));
  if (S.cur && !S.cur.id) S.cur.id = 'L' + (S.cur.lv + 1);
  const boardOf = c => c.kind === 'level' ? LEVELS.find(l => l.id === c.id) : c.board, fine = c => c && c.balls > 0 && c.m?.length === boardOf(c)?.size ** 2;
  if (S.cur && !fine(S.cur)) S.cur = null; for (const k in S.saved) if (!fine(S.saved[k])) delete S.saved[k];
  meet(); Sound.set(!S.mute, S.music); shown = S.pts; showPts(); home(); if (d?.in && S.cur) open(S.cur.kind, boardOf(S.cur));
};
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({...S, in: !$('game').hidden}));
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
