import { writeFileSync } from "node:fs";
import { crc32, deflateSync } from "node:zlib";
import type { Px } from "../src/pixel/px";
export function savePng(p: Px, file: string, scale = 1) {
  const w = p.w * scale, h = p.h * scale;
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (Math.floor(y / scale) * p.w + Math.floor(x / scale)) * 4;
    raw.set(p.data.subarray(i, i + 4), y * (w * 4 + 1) + 1 + x * 4);
  }
  const chunk = (t: string, d: Buffer) => { const b = Buffer.concat([Buffer.from(t), d]); const o = Buffer.alloc(b.length + 8); o.writeUInt32BE(d.length); b.copy(o, 4); o.writeUInt32BE(crc32(b), b.length + 4); return o; };
  const head = Buffer.alloc(13); head.writeUInt32BE(w); head.writeUInt32BE(h, 4); head.set([8, 6, 0, 0, 0], 8);
  writeFileSync(file, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]));
}
