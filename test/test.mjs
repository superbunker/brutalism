// node test/test.mjs
import assert from 'node:assert/strict';
import B from '../tools/engine.mjs';

const same = (a, b) => Buffer.compare(Buffer.from(a.px), Buffer.from(b.px)) === 0;
assert(same(B.render('dune'), B.render('dune')), 'same seed, same picture');
assert(!same(B.render('dune'), B.render('dune ')), 'different seed, different picture');
B.render(''); B.render('砂漠 🏜');

const count = Number(process.argv[2] || 60), kinds = new Set(); let slowest = 0;
for (let i = 0; i < count; i++) {
  const t = performance.now(), p = B.render('test-' + i); slowest = Math.max(slowest, performance.now() - t); kinds.add(p.kind);
  let sky = 0, built = 0, ink = 0;
  for (const c of p.px) { if (c >> 6) ink++; else if (!(c >> 2 & 3)) sky++; else if ((c >> 2 & 3) === 2) built++; }
  const n = p.px.length, say = `test-${i} (${p.kind}): sky ${(sky / n).toFixed(2)} built ${(built / n).toFixed(2)} ink ${(ink / n).toFixed(2)}`;
  assert(sky / n > .05 && built / n > .06 && ink / n > .01 && ink / n < .25, say);
}
console.log(`ok: ${count} seeds, ${kinds.size} kinds of building, slowest ${Math.round(slowest)} ms`);
