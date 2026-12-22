// Contact sheet: node tools/sheet.mjs out.png [--scale=3] [--color=Dusk] [--sky=sun] [--building=mall] [seed seed ...]
// With no seeds listed it draws sheet-1 ... sheet-12. Order: left to right, top to bottom.
import { writeFileSync } from 'node:fs';
import { deflateSync, crc32 } from 'node:zlib';
import B from './engine.mjs';

const args = process.argv.slice(2), flag = n => (args.find(a => a.startsWith(`--${n}=`)) || '').split('=')[1], S = +flag('scale') || 1, names = Object.keys(B.PALETTES), color = flag('color');
const [out = 'sheet.png', ...given] = args.filter(a => !a.startsWith('--')), BW = B.W * S, BH = B.H * S;
const seeds = given.length ? given : Array.from({ length: 12 }, (_, i) => `sheet-${i + 1}`);
const cols = Math.min(3, seeds.length), rows = Math.ceil(seeds.length / cols), gap = 12;
const w = cols * (BW + gap) + gap, h = rows * (BH + gap) + gap, raw = Buffer.alloc((w * 3 + 1) * h, 0x3a);
for (let y = 0; y < h; y++) raw[y * (w * 3 + 1)] = 0;

seeds.forEach((seed, n) => {
  const t = performance.now(), img = B.render(seed, S, flag('sky'), flag('building') === 'each' ? B.kinds[(n + 8) % B.kinds.length] : flag('building')), rgba = B.paint(img, new Uint8Array(BW * BH * 4), B.mixInk(color === 'each' ? names[n % names.length] : color));
  console.log(`${n + 1}. ${seed}  ${img.kind} / ${img.land}  ${img.triangles} triangles  ${Math.round(performance.now() - t)} ms`);
  const x0 = gap + (n % cols) * (BW + gap), y0 = gap + Math.floor(n / cols) * (BH + gap);
  for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) for (let c = 0; c < 3; c++)
    raw[(y0 + y) * (w * 3 + 1) + 1 + (x0 + x) * 3 + c] = rgba[(y * BW + x) * 4 + c];
});

const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]), b = Buffer.alloc(body.length + 8);
  b.writeUInt32BE(data.length, 0); body.copy(b, 4); b.writeUInt32BE(crc32(body), body.length + 4); return b;
};
const head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(h, 4); head.set([8, 2, 0, 0, 0], 8);
writeFileSync(out, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
