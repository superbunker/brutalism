// Contact sheet: node tools/sheet.mjs out.png [seed seed ...]
// With no seeds listed it draws sheet-1 ... sheet-12. Order: left to right, top to bottom.
import { writeFileSync } from 'node:fs';
import { deflateSync, crc32 } from 'node:zlib';
import B from './engine.mjs';

const [out = 'sheet.png', ...given] = process.argv.slice(2);
const seeds = given.length ? given : Array.from({ length: 12 }, (_, i) => `sheet-${i + 1}`);
const cols = Math.min(3, seeds.length), rows = Math.ceil(seeds.length / cols), gap = 12;
const w = cols * (B.W + gap) + gap, h = rows * (B.H + gap) + gap, raw = Buffer.alloc((w * 3 + 1) * h, 0x3a);
for (let y = 0; y < h; y++) raw[y * (w * 3 + 1)] = 0;

seeds.forEach((seed, n) => {
  const t = performance.now(), img = B.render(seed), rgba = B.paint(img, new Uint8Array(B.W * B.H * 4));
  console.log(`${n + 1}. ${seed}  ${img.kind}  ${img.triangles} triangles  ${Math.round(performance.now() - t)} ms`);
  const x0 = gap + (n % cols) * (B.W + gap), y0 = gap + Math.floor(n / cols) * (B.H + gap);
  for (let y = 0; y < B.H; y++) for (let x = 0; x < B.W; x++) for (let c = 0; c < 3; c++)
    raw[(y0 + y) * (w * 3 + 1) + 1 + (x0 + x) * 3 + c] = rgba[(y * B.W + x) * 4 + c];
});

const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]), b = Buffer.alloc(body.length + 8);
  b.writeUInt32BE(data.length, 0); body.copy(b, 4); b.writeUInt32BE(crc32(body), body.length + 4); return b;
};
const head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(h, 4); head.set([8, 2, 0, 0, 0], 8);
writeFileSync(out, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
