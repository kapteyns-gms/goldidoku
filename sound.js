// Soft toy-instrument sounds (marimba, music box, bubble pops) and a calm looping tune, all made in the browser.
const Sound = (() => {
let ac, out, wet, fxBus, muBus, timer, next = 0, beat = 0, fxOn = true, muOn = true;
const hz = n => 440 * 2 ** ((n - 69) / 12); // midi note to pitch
const setup = () => {
  ac = new (window.AudioContext || webkitAudioContext)(); build(ac);
};
const build = c => {
  ac = c; out = c.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 3;
  const warm = c.createBiquadFilter(); warm.type = 'lowpass'; warm.frequency.value = 5200; warm.connect(out); out.connect(c.destination);
  // small, soft room
  const len = c.sampleRate * 1.6 | 0, ir = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let s = 0; for (let i = 0; i < len; i++) { s += .28 * ((Math.random() * 2 - 1) - s); d[i] = s * (1 - i / len) ** 3.2 } }
  const room = c.createConvolver(); room.buffer = ir; wet = c.createGain(); wet.gain.value = .55; wet.connect(room).connect(warm);
  fxBus = c.createGain(); fxBus.gain.value = .8; muBus = c.createGain(); muBus.gain.value = .34;
  for (const b of [fxBus, muBus]) { b.connect(warm); b.connect(wet) }
};
// one sine partial with a quick soft attack and a natural fade
const part = (f, t, v, d, bus, att = .004) => {
  const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + att); g.gain.setTargetAtTime(0, t + att, d / 4);
  o.connect(g).connect(bus); o.start(t); o.stop(t + d * 1.6); return o;
};
const marimba = (n, t, v = .3, bus = fxBus) => { const f = hz(n); part(f, t, v, .55, bus); part(f * 3.98, t, v * .16, .13, bus); part(f * 9.2, t, v * .03, .04, bus) };
const box = (n, t, v = .2, bus = fxBus) => { const f = hz(n); part(f, t, v, 1.5, bus); part(f * 2, t, v * .22, .8, bus); part(f * 5.4, t, v * .05, .15, bus) };
const pad = (n, t, d, v, bus) => { for (const k of [-3, 3]) { const o = part(hz(n), t, v, d * 1.8, bus, .7); o.detune.value = k } };
const pop = (t, v = .28, f = 330) => { const o = part(f, t, v, .09, fxBus, .003); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.9, t + .06) };
const breath = (t, v, f, d) => {
  const b = ac.createBuffer(1, ac.sampleRate * d | 0, ac.sampleRate), x = b.getChannelData(0); x.forEach((_, i) => x[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / x.length) ** 2);
  const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; q.type = 'bandpass'; q.frequency.value = f; q.Q.value = 1.1; g.gain.value = v; s.connect(q).connect(g).connect(fxBus); s.start(t);
};
const SCALE = [72, 74, 76, 79, 81, 84, 86, 88, 91, 93];
const FX = {
  tap: t => marimba(67, t, .13),
  cross: (t, k = 0) => marimba(SCALE[Math.min(k, 9)], t, .2),
  dog: t => { pop(t, .3); [72, 76, 79, 84].forEach((n, i) => box(n, t + .09 + i * .075, .17)) },
  bad: t => { marimba(64, t, .24); marimba(60, t + .16, .24) },
  undo: t => { marimba(74, t, .16); marimba(69, t + .09, .16) },
  sniff: t => { breath(t, .5, 1700, .12); breath(t + .17, .6, 2000, .13); box(79, t + .36, .1) },
  pet: t => { pop(t, .26, 380); pop(t + .11, .24, 470); box(84, t + .2, .12); box(88, t + .28, .12) },
  win: t => { [60, 64, 67, 72, 76, 79, 84].forEach((n, i) => box(n, t + i * .1, .18)); [72, 76, 79, 84].forEach(n => box(n, t + .85, .12)); [91, 88, 96].forEach((n, i) => box(n, t + 1.05 + i * .13, .06)) },
  lose: t => [76, 74, 72, 67].forEach((n, i) => box(n, t + i * .3, .15))
};
// 16 bars, 4 beats each at 80 bpm: chords and a sparse lullaby tune over them (0 is a rest), half a beat per entry
const CH = [[48, 64, 67, 71], [45, 64, 67, 72], [41, 65, 69, 72], [43, 62, 67, 71]];
const TUNE = [[76, 0, 79, 0, 84, 0, 83, 79], [81, 0, 0, 79, 76, 0, 0, 0], [77, 0, 81, 0, 84, 0, 81, 77], [79, 0, 0, 0, 74, 0, 0, 0],
  [76, 0, 79, 0, 88, 0, 86, 84], [84, 0, 81, 0, 79, 0, 76, 0], [77, 0, 0, 79, 81, 0, 79, 77], [74, 0, 0, 76, 79, 0, 0, 0],
  [0, 0, 84, 0, 83, 0, 79, 0], [76, 0, 0, 0, 72, 0, 76, 0], [0, 0, 81, 0, 79, 0, 77, 0], [79, 0, 0, 0, 0, 0, 0, 0],
  [72, 76, 79, 0, 84, 0, 0, 0], [81, 0, 79, 0, 76, 0, 72, 0], [77, 0, 76, 0, 74, 0, 72, 0], [71, 0, 74, 0, 79, 0, 0, 0]];
const HALF = 60 / 80 / 2;
const note = (b, t) => {
  const bar = (b >> 3) % 16, s = b % 8, c = CH[bar % 4], m = TUNE[bar][s];
  if (!s) { c.slice(1).forEach(n => pad(n - 12, t, HALF * 8, .045, muBus)); part(hz(c[0]), t, .2, 1.8, muBus, .03) }
  if (s === 4) part(hz(c[0] + 7), t, .12, 1.3, muBus, .03);
  if (s % 2) marimba(c[1 + (s >> 1) % 3], t, .06, muBus);
  if (m) box(m, t + Math.random() * .012, .15, muBus);
};
const pump = () => { if (!muOn || document.hidden) return; if (next < ac.currentTime) next = ac.currentTime + .1; while (next < ac.currentTime + .6) { note(beat++, next); next += HALF } };
return {
  // browsers allow sound only after the first touch, so every call comes from one
  wake() { try { if (!ac) setup(); if (ac.state !== 'running') ac.resume(); if (!timer) timer = setInterval(pump, 200) } catch {} },
  play(name, k) { if (!fxOn) return; try { this.wake(); FX[name](ac.currentTime + .005, k) } catch {} },
  set(fx, music) { fxOn = fx; muOn = music; if (muBus) muBus.gain.setTargetAtTime(music ? .34 : 0, ac.currentTime, .15) },
  hide(h) { try { h ? ac?.suspend() : ac?.resume() } catch {} },
  async render(name, sec) { const c = new OfflineAudioContext(2, 44100 * sec, 44100), keep = [ac, out, wet, fxBus, muBus]; build(c); if (name === 'music') for (let b = 0; b * HALF < sec - 1; b++) note(b, b * HALF + .05); else FX[name](.02, 3); const r = await c.startRendering(); [ac, out, wet, fxBus, muBus] = keep; return r }
};
})();
document.addEventListener('visibilitychange', () => Sound.hide(document.hidden));
document.addEventListener('pointerdown', () => Sound.wake());
