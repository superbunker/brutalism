// node test/test.mjs
import assert from 'node:assert/strict';
import B from '../tools/engine.mjs';

const same = (a, b) => Buffer.compare(Buffer.from(a.px), Buffer.from(b.px)) === 0;
assert(same(B.render('dune', 1), B.render('dune', 1)), 'same seed, same picture');
assert(!same(B.render('dune', 1), B.render('dune ', 1)), 'different seed, different picture');
B.render('', 1); B.render('砂漠 🏜', 1);

// Strips drawn separately must join up exactly.
{ const P = B.prepare('dune', 1), whole = B.band(P, 0, 400), a = B.band(P, 0, 137), b = B.band(P, 137, 400);
  assert(Buffer.compare(Buffer.from(whole), Buffer.concat([a, b])) === 0, 'strips join without a seam'); }

// Asking for a sun, moons or an empty sky must give one you can actually see.
for (let i = 0; i < 6; i++) for (const [sky, want] of [['sun', 2], ['moons', 1], ['empty', 0]]) {
  const p = B.render('sky-' + i, .5, sky); let seen = 0, wrong = 0;
  for (let k = 0; k < p.px.length; k += B.LAYERS) if (p.px[k] >> 2 === 0 && p.px[k + 2] > 40) p.px[k + 1] === want ? seen++ : wrong++;
  assert(wrong === 0 && (want ? seen > 3 : seen === 0), `sky-${i} ${sky}: ${seen} right, ${wrong} wrong`);
}
// Every preset, at every extreme of the sliders, stays a real colour.
for (const name of Object.keys(B.PALETTES)) for (const v of [-100, 0, 100]) {
  const m = B.mixInk(name, { hue: v, warmth: v, contrast: v, haze: v }); assert([...m.fills, ...m.fog, ...m.ink, ...m.haze].every(x => x >= -.01 && x <= 255.01), name + ' ' + v);
}

// Every kind of building can be asked for, and gets built.
for (const k of B.kinds) { const p = B.render('kind', .5, 'seed', k); assert.equal(p.kind, k); let n = 0; for (let i = 0; i < p.px.length; i += B.LAYERS) if (p.px[i] >> 2 === 2) n++; assert(n > 1500, k + ' is missing'); }

{ const seen = new Set(); let digits = 0; const N = 20000; for (let i = 0; i < N; i++) { const v = B.randomSeed(); assert(v.length > 4 && v.length < 44 && !/undefined|_|^(a|an|the) /.test(v), v); seen.add(v); if (/\d/.test(v)) digits++; }
  for (const v of seen) assert(/^[a-z0-9]+( [a-z0-9]+)*$/i.test(v), 'symbol in name: ' + v);
  assert(seen.size > N * .94, 'names repeat: ' + seen.size); assert(digits > N * .08 && digits < N * .12, 'numbers: ' + digits); }

assert(same(B.render('Dune Seven', .5), B.render('DUNE SEVEN', .5)), 'capitals make no difference');
for (const v of ['salt', 'an embassy for salt', '7']) { const f = B.figures(v, B.prepare(v, .5)); assert(/^[0-9A-F]{8}$/.test(f.mark) && f.kind > 0 && f.land > 0 && f.accent >= 0, v); for (const k of ['az', 'el', 'range', 'eye', 'lens', 'high', 'batter', 'pitch', 'turn', 'pieces']) assert(Number.isFinite(f[k]), v + ' ' + k); }

const lands = {};
const count = Number(process.argv[2] || 40), kinds = new Set(); let slowest = 0;
for (let i = 0; i < count; i++) {
  const t = performance.now(), p = B.render('test-' + i, 1); slowest = Math.max(slowest, performance.now() - t); kinds.add(p.kind); lands[p.land] = (lands[p.land] || 0) + 1;
  let sky = 0, built = 0, ink = 0;
  for (let k = 0; k < p.px.length; k += B.LAYERS) { const m = p.px[k] >> 2; if (m === 0) sky++; else if (m === 2) built++; ink += p.px[k + 5] / 255; }
  const n = p.px.length / B.LAYERS, say = `test-${i} (${p.kind}): sky ${(sky / n).toFixed(2)} built ${(built / n).toFixed(2)} ink ${(ink / n).toFixed(2)}`;
  assert(sky / n > .02 && built / n > .04 && ink / n > .005 && ink / n < .25, say);
}
console.log(`ok: ${count} seeds, ${kinds.size} kinds of building, slowest ${Math.round(slowest)} ms`, lands);
