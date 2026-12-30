// Golden retriever head options for GoldiDoku. Each dog has the same four faces as the game: happy, sad, wink, sleep.
// Symbol ids are dog-<key>-<face>, for example dog-puppy-happy. Inject LOOK_SYMBOLS once at the top of <body>.
// top and eye say where the skull and left eye sit, chin where a bandana goes, so hats and bandanas fit every head.
const LOOKS = [
  {k: 'fluffy', n: 'Fluffy adult', top: 11, eye: [35, 44], hat: .95, chin: -6, wide: .9}, {k: 'puppy', n: 'Round puppy', top: 13, eye: [30, 54], hat: 1.02, chin: -1, wide: 1.05},
  {k: 'sticker', n: 'Bold sticker', top: 13, eye: [36.5, 46], hat: .98, chin: -3, wide: 1}, {k: 'red', n: 'Red golden', top: 12, eye: [35, 46], hat: 1, chin: -2, wide: 1, turn: -9},
  {k: 'cream', n: 'Cream golden', top: 8, eye: [35, 40], hat: .9, chin: -8, wide: 1}, {k: 'mochi', n: 'Squishy', top: 17, eye: [30, 53], hat: 1.05, chin: -4, wide: 1.12},
  {k: 'classic', n: 'Classic', top: 12, eye: [35, 47], hat: 1, chin: 0, wide: 1}];
const LOOK_SYMBOLS = (() => {
  const both = s => s + `<g transform="matrix(-1 0 0 1 100 0)">${s}</g>`;
  const line = (d, c, w, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
  const fill = (d, c, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"/>`;
  const oval = (x, y, a, b, c, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" opacity="${o}"/>`;
  const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  // A closed ring of fur tufts around an ellipse; tips lean downwards.
  const fur = (cx, cy, rx, ry, n, deep) => {
    const at = (t, k) => [cx + Math.sin(t) * (rx + k), cy - Math.cos(t) * (ry + k)].map(v => v.toFixed(1)).join(' ');
    let d = 'M' + at(0, 0); const s = Math.PI / n, R = [];
    for (let i = 0; i < n; i++) R.push([i * s, (i + 1) * s]);
    for (const [a, b] of R) d += `Q${at(a + s * .55, deep * .9)} ${at(Math.min(b + s * .12, Math.PI), deep)}Q${at(b - s * .05, deep * .3)} ${at(b, 0)}`;
    for (const [a, b] of R.reverse()) d += `Q${at(-b + s * .05, deep * .3)} ${at(Math.max(-b - s * .12, -Math.PI), deep)}Q${at(-a - s * .55, deep * .9)} ${at(-a, 0)}`;
    return d + 'Z';
  };
  // Eyes: x is the left eye's centre, both eyes mirror around 50.
  const eyes = (f, {x, y, a, b, ink = '#36201A', w = 3.2, smile, dot}) => {
    const one = X => oval(X, y, a, b, ink) + (dot ? '' : oval(X, y + b * .45, a * .68, b * .42, '#8A4F2B', .75)) +
      `<circle cx="${X + a * .32}" cy="${y - b * .38}" r="${a * .38}" fill="#fff"/>` + (dot ? '' : `<circle cx="${X - a * .36}" cy="${y + b * .42}" r="${a * .18}" fill="#fff" opacity=".9"/>`);
    const up = X => line(`M${X - a} ${y + b * .3}Q${X} ${y - b * 1.1} ${X + a} ${y + b * .3}`, ink, w);
    const dn = X => line(`M${X - a} ${y - b * .1}Q${X} ${y + b * 1.1} ${X + a} ${y - b * .1}`, ink, w);
    const r = 100 - x;
    if (f === 'sleep') return dn(x) + dn(r);
    if (f === 'wink') return one(x) + up(r);
    if (f === 'happy' && smile) return up(x) + up(r);
    const o = `<g class="blink">${one(x)}${one(r)}</g>`;
    if (f !== 'sad') return o;
    const ty = y + b + 2;
    return o + line(`M${x - a} ${y - b - 2.5}Q${x + 2} ${y - b - 5} ${x + a} ${y - b - 8.5}M${r + a} ${y - b - 2.5}Q${r - 2} ${y - b - 5} ${r - a} ${y - b - 8.5}`, ink, 2.6) +
      `<path d="M${x - 2} ${ty}c4 6 5 8 5 10a5 5 0 0 1-10 0c0-2 1-4 5-10z" fill="#6EC4F5" stroke="#fff" stroke-width="1"/>`;
  };
  // Nose and mouth: y is the nose centre, s the size.
  const face = (f, {y, s = 1, ink = '#4A2A20', nose = '#38211C', w = 2.4, big, tilt = 0}) => {
    const g = y + 5 * s, m = g + 5 * s, W = 11 * s;
    const lip = line(`M50 ${g}V${m}M${50 - W} ${m - 1}Q${50 - W * .55} ${m + 7 * s} 50 ${m}Q${50 + W * .55} ${m + 7 * s} ${50 + W} ${m - 1}`, ink, w);
    const h = big ? 17 * s : 12 * s, t = big ? 10 * s : 7 * s;
    const open = fill(`M${50 - W * .85} ${m + 1}Q50 ${m + 5} ${50 + W * .85} ${m + 1}Q${50 + W * .8} ${m + h} 50 ${m + h}Q${50 - W * .8} ${m + h} ${50 - W * .85} ${m + 1}Z`, '#7A2C33') +
      `<g transform="rotate(${tilt} 50 ${m})">` + fill(`M${50 - t * .75} ${m + h * .42}Q50 ${m + h * .2} ${50 + t * .75} ${m + h * .42}V${m + h * .85}A${t * .75} ${t * .7} 0 0 1 ${50 - t * .75} ${m + h * .85}Z`, '#FF8296') + line(`M50 ${m + h * .5}V${m + h * .85}`, '#E0566F', 1.4) + '</g>';
    const n = fill(`M50 ${y - 5 * s}C${50 + 6 * s} ${y - 5 * s} ${50 + 9 * s} ${y - 3 * s} ${50 + 9 * s} ${y}C${50 + 9 * s} ${y + 4 * s} ${50 + 4 * s} ${y + 6 * s} 50 ${y + 6 * s}C${50 - 4 * s} ${y + 6 * s} ${50 - 9 * s} ${y + 4 * s} ${50 - 9 * s} ${y}C${50 - 9 * s} ${y - 3 * s} ${50 - 6 * s} ${y - 5 * s} 50 ${y - 5 * s}Z`, nose) + oval(50 - 2.5 * s, y - 2 * s, 3.4 * s, 1.4 * s, '#fff', .65);
    if (f === 'sad') return line(`M50 ${g}V${m}M${50 - W * .7} ${m + 5 * s}Q50 ${m - 5 * s} ${50 + W * .7} ${m + 5 * s}`, ink, w) + n;
    return (f === 'sleep' ? '' : open) + lip + n;
  };
  const blush = (x, y, a = 6, b = 4, c = '#FF8F86') => oval(x, y, a, b, c, .55) + oval(100 - x, y, a, b, c, .55);
  const A = {};

  A.puppy = f => {
    const head = 'M50 13C74 13 90 30 91 54C92 78 75 93 50 93C25 93 8 78 9 54C10 30 26 13 50 13Z';
    return fill(head, 'url(#pu-f)') + fill('M9 58C10 80 26 93 50 93C74 93 90 80 91 58C86 76 72 85 50 85C28 85 14 76 9 58Z', '#EFA94B', .55) +
      fill('M50 26C45 38 42 48 34 66H66C58 48 55 38 50 26Z', '#FFE9B8', .75) + oval(50, 73, 21, 15, '#FFF1D4') +
      both(fill('M33 15C20 7 6 16 3 34C0 50 3 62 8 66C10 63 12 62 13 60C15 64 18 65 20 64C22 50 29 38 38 24C39 20 37 17 33 15Z', 'url(#pu-e)') + line('M12 28C16 20 22 17 28 19', '#F6C077', 2.6, .8) + line('M12 42C10 48 10 52 11 56', '#B8702A', 1.8, .5)) +
      fill('M39 17C39 8 46 3 54 4C51 6 51 7 51 9C55 6 61 8 62 11C58 11 58 13 60 17C54 21 45 21 39 17Z', '#FFDD98') +
      both(oval(32, 38, 5, 2.8, '#FFF1D2')) + blush(19, 68, 6.5, 4.5) + face(f, {y: 66, s: .82}) + eyes(f, {x: 30, y: 54, a: 8, b: 9.2});
  };

  A.fluffy = f => fill(fur(50, 54, 37, 36, 8, 9), 'url(#fl-r)') + fill(fur(50, 53, 30, 33, 7, 8), '#FFE3AE') +
    fill('M50 11C68 11 80 23 80 42C80 62 70 80 50 80C30 80 20 62 20 42C20 23 32 11 50 11Z', 'url(#fl-f)') +
    fill('M42 13C43 6 47 4 53 3C51 6 52 7 54 8C57 7 59 9 60 13C54 17 48 17 42 13Z', '#FFD78D') +
    both('<g transform="matrix(.88 0 0 1 0 1)">' + fill('M31 14C20 10 10 18 9 32C8 43 5 50 5 57C9 57 11 56 12 54C12 60 14 64 17 66C19 63 20 61 20 59C22 62 24 63 27 63C27 50 30 38 36 26Z', 'url(#fl-e)') + line('M15 32C14 40 13 45 13 49M23 34C21 42 21 48 21 53', '#AE6420', 1.8, .5) + '</g>') +
    fill('M50 19C46 32 42 42 36 58H64C58 42 54 32 50 19Z', '#FFE9B8', .7) + fill('M50 48C40 46 32 55 31 64C30 74 40 78 50 77C60 78 70 74 69 64C68 55 60 46 50 48Z', '#FFF6E4') +
    both(oval(35, 31, 5, 2.5, '#FFF1D2')) + face(f, {y: 55, s: 1.02, big: 1}) + eyes(f, {x: 35, y: 44, a: 6.4, b: 7.2, w: 3.8, smile: 1});

  A.sticker = f => {
    const I = '#4B2A1A', head = 'M50 13C70 12 82 24 83 44C84 56 82 64 78 71C72 84 62 90 50 90C38 90 28 84 22 71C18 64 16 56 17 44C18 24 30 12 50 13Z',
      ear = 'M31 18C20 11 9 22 7 38C6 49 4 55 6 62C8 68 12 68 14 65C16 69 21 69 22 63C23 52 24 42 32 29Z', tuft = 'M40 17C40 9 46 6 53 6C51 8 51 10 53 11C57 9 60 12 60 17Z';
    const all = head + ear, mir = `<path d="${ear}" transform="matrix(-1 0 0 1 100 0)"/>`;
    return `<g stroke-linejoin="round"><g fill="#fff" stroke="#fff" stroke-width="11"><path d="${all}${tuft}"/>${mir}</g><g fill="${I}" stroke="${I}" stroke-width="5.5"><path d="${all}${tuft}"/>${mir}</g></g>` +
      fill(head, '#FFC65C') + fill('M50 21C45 34 42 44 36 60H64C58 44 55 34 50 21Z', '#FFDD92') + fill('M50 52C38 50 29 58 29 68C29 80 38 86 50 86C62 86 71 80 71 68C71 58 62 50 50 52Z', '#FFF3D6') +
      fill(tuft, '#FFC65C') + `<g stroke="${I}" stroke-width="3" stroke-linejoin="round">${both(`<path d="${ear}" fill="#EFA03C"/>`)}</g>` +
      blush(26.5, 66, 4.5, 3.5, '#FF7C74') + face(f, {y: 59, s: 1, ink: I, nose: I, w: 3}) + eyes(f, {x: 36.5, y: 46, a: 6, b: 7.5, ink: I, w: 3.8, dot: 1});
  };

  A.red = f => `<g transform="rotate(-9 50 55)">` +
    fill('M50 12C71 11 82 25 82 44C83 54 85 60 87 65L82 66C83 70 82 73 80 77L75 76C70 88 61 93 50 93C39 93 30 88 25 76L20 77C18 73 17 70 18 66L13 65C15 60 17 54 18 44C18 25 29 11 50 12Z', 'url(#re-f)') +
    fill('M50 20C46 34 44 42 38 54H62C56 42 54 34 50 20Z', '#F8C98B', .7) + fill('M50 50C39 48 31 57 30 66C29 78 39 82 50 81C61 82 71 78 70 66C69 57 61 48 50 50Z', '#FFEBCB') +
    both('<g transform="matrix(.9 0 0 1 0 1)">' + fill('M32 15C19 11 9 22 7 38C5 52 1 58 3 66C6 68 9 67 10 65C11 71 14 74 18 73C20 72 21 70 21 68C24 70 27 68 28 64C28 50 31 38 38 25Z', 'url(#re-e)') + line('M14 40C12 48 10 53 10 58M23 40C20 50 20 56 20 61', '#7E3A12', 1.8, .5) + line('M14 28C18 21 23 19 28 20', '#EBA668', 2.4, .8) + '</g>') +
    fill('M38 18C38 9 45 5 52 4C50 7 50 8 52 9C56 6 61 8 63 11C60 12 60 14 62 18C55 23 45 23 38 18Z', '#EEA75F') + line('M46 16C46 12 48 10 50 9', '#A9541F', 1.6) +
    both(oval(35, 33, 5, 2.7, '#FBD9A6')) + blush(27, 62, 5, 3.6, '#FF7A5C') + face(f, {y: 57, s: 1.02, tilt: 14, big: 1}) + eyes(f, {x: 35, y: 46, a: 6.8, b: 7.8}) + '</g>';

  A.cream = f => fill('M18 74C30 82 70 82 82 74C86 80 84 84 80 86L56 98Q50 101 44 98L20 86C16 84 14 80 18 74Z', '#EF4A57') + fill('M20 86C36 92 64 92 80 86L56 98Q50 101 44 98Z', '#C9303F', .6) +
    `<g fill="#fff"><circle cx="29" cy="83" r="1.9"/><circle cx="71" cy="83" r="1.9"/><circle cx="41" cy="91" r="1.9"/><circle cx="59" cy="91" r="1.9"/></g>` +
    fill('M50 8C70 7 82 20 82 40C83 48 85 53 87 58L82 59C82 64 81 66 79 69L74 69C69 80 60 84 50 84C40 84 31 80 26 69L21 69C19 66 18 64 18 59L13 58C15 53 17 48 18 40C18 20 30 7 50 8Z', 'url(#cr-f)') +
    fill('M26 69C31 80 40 84 50 84C60 84 69 80 74 69C67 77 59 79 50 79C41 79 33 77 26 69Z', '#E2B878', .55) + fill('M50 44C39 42 32 50 31 59C30 70 40 74 50 73C60 74 70 70 69 59C68 50 61 42 50 44Z', '#FFFDF6') +
    both(fill('M31 11C18 7 9 18 8 33C7 45 3 51 5 59C8 61 11 60 12 58C13 64 16 67 20 65C22 64 23 62 23 60C26 61 28 59 29 56C29 44 31 33 37 21Z', 'url(#cr-e)') + line('M15 34C14 42 12 47 12 52M23 35C21 43 21 49 21 54', '#A97434', 1.8, .5)) +
    fill('M39 13C40 6 46 2 52 2C50 4 50 5 52 6C56 4 60 6 61 9C59 10 59 11 61 13C54 18 45 18 39 13Z', '#FFF3DB') + line('M46 12C46 9 48 7 50 6', '#DDB377', 1.5) +
    blush(27, 55, 5, 3.6) + face(f, {y: 51, s: 1}) + eyes(f, {x: 35, y: 40, a: 7, b: 8});

  A.mochi = f => fill('M50 17C76 17 94 32 95 57C96 79 79 88 50 88C21 88 4 79 5 57C6 32 24 17 50 17Z', '#FFCB70') + oval(50, 70, 23, 15, '#FFF1D4') + fill('M40 20C40 12 46 8 53 9C51 11 51 12 52 14C56 11 60 14 60 20C54 23 46 23 40 20Z', '#FFCB70') +
    both(fill('M31 18C17 14 5 26 2 44C0 58 4 67 11 67C13 71 19 71 20 65C24 60 26 44 35 28C38 23 36 19 31 18Z', '#EBA349')) +
    blush(20, 67, 7, 4.5, '#FF8B7E') + face(f, {y: 61, s: .86, w: 2.8}) + eyes(f, {x: 30, y: 53, a: 5.4, b: 6.4, w: 3.6, dot: 1});

  const defs = grad('pu-f', '#FFDC98', '#FAC069') + grad('pu-e', '#F2B65E', '#DC9440') + grad('fl-r', '#F3B357', '#E09236') + grad('fl-f', '#FFD182', '#F7B955') + grad('fl-e', '#EDAA50', '#D0822F') +
    grad('re-f', '#EBA158', '#D5823A') + grad('re-e', '#CB7230', '#A9551F') + grad('cr-f', '#FFF3DB', '#F7DDB0') + grad('cr-e', '#EBC78F', '#D2A05C');
  return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs>` +
    LOOKS.filter(d => A[d.k]).flatMap(d => ['happy', 'sad', 'wink', 'sleep'].map(f => `<symbol id="dog-${d.k}-${f}" viewBox="0 0 100 100"${d.k === 'sticker' ? ' overflow="visible"' : ''}>${A[d.k](f)}</symbol>`)).join('') +
    // the cream golden without its own bandana, for when it wears one from the shop
    ['happy', 'sad', 'wink', 'sleep'].map(f => { const s = A.cream(f); return `<symbol id="dog-cream-${f}-bare" viewBox="0 0 100 100">${s.slice(s.indexOf('<path d="M50 8C70 7'))}</symbol>` }).join('') + '</svg>';
})();
