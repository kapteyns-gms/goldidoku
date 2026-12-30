// Makes fresh boards in the browser for the daily puzzle and endless mode.
// The same seed always gives the same board, so everyone gets the same daily puzzle.
const Boards = (() => {
let seed = 1;
const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ri = n => Math.floor(rnd() * n);
const nbrs = (c, n) => { const r = c / n | 0, k = c % n, o = []; if (r) o.push(c - n); if (r < n - 1) o.push(c + n); if (k) o.push(c - 1); if (k < n - 1) o.push(c + 1); return o; };

// Fast backtracking counter, used while generating (stops at lim)
function count(g, n, lim) {
  let found = 0;
  (function go(r, cols, regs, prev) {
    if (r === n) { found++; return; }
    for (let c = 0; c < n && found < lim; c++) {
      const q = g[r * n + c];
      if (cols >> c & 1 || regs >> q & 1 || Math.abs(c - prev) < 2) continue;
      go(r + 1, cols | 1 << c, regs | 1 << q, c);
    }
  })(0, 0, 0, -9);
  return found;
}
function connected(g, n, q) {
  const cells = []; g.forEach((x, i) => { if (x === q) cells.push(i); });
  if (!cells.length) return false;
  const seen = new Set([cells[0]]), st = [cells[0]];
  while (st.length) for (const m of nbrs(st.pop(), n)) if (g[m] === q && !seen.has(m)) { seen.add(m); st.push(m); }
  return seen.size === cells.length;
}
// Logic solver. Always uses the simplest available step.
// tiers: 1 single candidate; 2 one region confined to one line, or wipe-out; 3 k>=2 regions in k lines
function logic(g, n, maxTier = 3) {
  const cand = new Set(g.keys()), dogs = Array(n).fill(-1), steps = { single: 0, confine1: 0, wipeout: 0, confineK: 0 };
  const row = i => i / n | 0, col = i => i % n;
  const hits = (a, b) => row(a) === row(b) || col(a) === col(b) || g[a] === g[b] || (Math.abs(row(a) - row(b)) < 2 && Math.abs(col(a) - col(b)) < 2);
  let placed = 0, tier = 1;
  const units = () => {
    const u = []; for (const f of [i => g[i], row, col]) for (let k = 0; k < n; k++) {
      const cells = [...cand].filter(i => f(i) === k);
      if (!dogs.some((c, r) => c >= 0 && f(r * n + c) === k)) u.push(cells);
    } return u;
  };
  const confine = k => {
    const live = [...Array(n).keys()].filter(q => !dogs.some((c, r) => c >= 0 && g[r * n + c] === q));
    for (const f of [row, col]) {
      const lines = live.map(q => new Set([...cand].filter(i => g[i] === q).map(f)));
      let del = null;
      (function pick(s, idx, un) {
        if (del || un.size > k) return;
        if (idx.length === k) {
          const qs = idx.map(i => live[i]), d = [...cand].filter(i => un.has(f(i)) && !qs.includes(g[i]));
          if (d.length) del = d; return;
        }
        for (let i = s; i < live.length; i++) pick(i + 1, [...idx, i], new Set([...un, ...lines[i]]));
      })(0, [], new Set());
      if (del) { del.forEach(i => cand.delete(i)); return true; }
    }
    return false;
  };
  while (placed < n) {
    const us = units();
    if (us.some(u => !u.length)) return { solved: false };
    const s = us.find(u => u.length === 1);
    if (s) { const d = s[0]; dogs[row(d)] = col(d); placed++; for (const i of [...cand]) if (hits(i, d)) cand.delete(i); steps.single++; continue; }
    if (maxTier < 2) break;
    if (confine(1)) { steps.confine1++; tier = Math.max(tier, 2); continue; }
    const bad = [...cand].filter(i => us.some(u => !u.includes(i) && u.every(j => hits(i, j))));
    if (bad.length) { bad.forEach(i => cand.delete(i)); steps.wipeout++; tier = Math.max(tier, 2); continue; }
    if (maxTier < 3) break;
    if (confine(2) || confine(3)) { steps.confineK++; tier = 3; continue; }
    break;
  }
  return { solved: placed === n, tier, steps, dogs };
}
const sizesOf = (g, n) => { const s = Array(n).fill(0); g.forEach(q => s[q]++); return s; };
function looks(g, n) { // higher is nicer: compact, varied, no 1-wide snakes, no giants
  let same = 0, solo = 0; const s = sizesOf(g, n);
  g.forEach((q, i) => { const k = nbrs(i, n).filter(m => g[m] === q).length; same += k / 2; if (k === 1 && s[q] > 3) solo++; });
  return same - solo * 0.7 + new Set(s).size * 1.2 - Math.max(0, Math.max(...s) - n * 1.6) * 1.5;
}
const score = (L, n) => n * 4 + L.steps.confine1 + 2 * L.steps.wipeout + 5 * L.steps.confineK;
const HEX = ['ff9fb8', '8fcbff', 'a5dd86', 'ffe985', 'cdb0ff', 'ffa773', '74d8cc', 'c3cad6', 'f2736b'];
const lab = h => { const [r, g, b] = [0, 2, 4].map(i => { const v = parseInt(h.substr(i, 2), 16) / 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; }); const f = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; const x = f((.4124 * r + .3576 * g + .1805 * b) / .9505), y = f(.2126 * r + .7152 * g + .0722 * b), z = f((.0193 * r + .1192 * g + .9505 * b) / 1.089); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const P = HEX.map(lab), gap = (a, b) => Math.hypot(...P[a].map((v, i) => v - P[b][i]));
const KINDS = {easy: [6, 25, 28], medium: [7, 31, 37], hard: [8, 39, 50], expert: [9, 45, 70]};
// One attempt: random dogs, grow yards around them, then nudge borders until exactly one solution of the right difficulty is left
function attempt(n, lo, hi) {
  let sol; do { sol = [...Array(n).keys()]; for (let i = n - 1; i; i--) { const j = ri(i + 1); [sol[i], sol[j]] = [sol[j], sol[i]]; } } while (sol.some((c, r) => r && Math.abs(c - sol[r - 1]) < 2));
  const g = Array(n * n).fill(-1), w = sol.map(() => 0.2 + rnd()); sol.forEach((c, r) => g[r * n + c] = r);
  while (g.includes(-1)) { const i = ri(n * n); if (g[i] < 0) { const o = nbrs(i, n).filter(m => g[m] >= 0); if (o.length) { const q = g[o[ri(o.length)]]; if (rnd() < w[q]) g[i] = q; } } }
  let cnt = count(g, n, 500), lk = looks(g, n);
  for (let t = 0; t < 900; t++) {
    if (t === 250 && cnt > 12) return;
    const i = ri(n * n), a = g[i]; if (sol[i / n | 0] === i % n) continue;
    const o = nbrs(i, n).filter(m => g[m] !== a); if (!o.length) continue;
    g[i] = g[o[ri(o.length)]]; if (!connected(g, n, a)) { g[i] = a; continue; }
    const c2 = count(g, n, cnt + 1), l2 = looks(g, n);
    if (c2 > cnt || (c2 === cnt && l2 < lk)) { g[i] = a; continue; }
    cnt = c2; lk = l2; if (cnt !== 1 || t < 120 || sizesOf(g, n).includes(1)) continue;
    const L = logic(g, n), s = L.solved ? score(L, n) : 0; if (s >= lo && s <= hi) return { g, sol };
  }
}
function paintYards(g, n) { // neighbouring yards get colours that look as different as possible
  const adj = new Set(); g.forEach((q, i) => nbrs(i, n).forEach(m => { if (q < g[m]) adj.add(q * 10 + g[m]); }));
  let best = -1, map; for (let t = 0; t < 1500; t++) {
    const p = HEX.map((_, i) => i); for (let i = 8; i; i--) { const j = ri(i + 1); [p[i], p[j]] = [p[j], p[i]]; }
    let m = 1e9; for (const e of adj) m = Math.min(m, gap(p[e / 10 | 0], p[e % 10])); if (m > best) { best = m; map = p; }
  }
  return Array.from({ length: n }, (_, r) => g.slice(r * n, r * n + n).map(q => 'ABCDEFGHI'[map[q]]).join(''));
}
return { async make(kind, key) {
  seed = [...key].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261) | 0;
  const [n, lo, hi] = KINDS[kind];
  for (;;) { // let the page breathe between attempts, keeping this board's own random stream
    const b = attempt(n, lo, hi); if (b) return { id: key, size: n, regions: paintYards(b.g, n), solution: b.sol };
    const keep = seed; await new Promise(r => setTimeout(r)); seed = keep;
  }
} };
})();
