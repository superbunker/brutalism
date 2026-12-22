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
