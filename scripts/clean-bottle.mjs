import sharp from "sharp";

const input = process.argv[2] || "public/div.product-visual (4).png";
const output = process.argv[3] || "public/product-pure-clean.png";

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

const idx = (x, y) => (y * W + x) * 4;
const bg = [188, 231, 249];
const near = (i, tol) =>
  Math.abs(data[i] - bg[0]) <= tol &&
  Math.abs(data[i + 1] - bg[1]) <= tol &&
  Math.abs(data[i + 2] - bg[2]) <= tol;

// 1) Flood-fill from borders through clearly-background pixels (tight tolerance)
const visited = new Uint8Array(W * H);
const stack = [];
const push = (x, y) => {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = y * W + x;
  if (!visited[i]) {
    visited[i] = 1;
    stack.push(i);
  }
};
for (let x = 0; x < W; x++) {
  push(x, 0);
  push(x, H - 1);
}
for (let y = 0; y < H; y++) {
  push(0, y);
  push(W - 1, y);
}
while (stack.length) {
  const i = stack.pop();
  const p = i * 4;
  if (data[p + 3] === 0) continue;
  if (!near(p, 14)) continue;
  data[p + 3] = 0;
  const y = (i / W) | 0;
  const x = i - y * W;
  push(x - 1, y);
  push(x + 1, y);
  push(x, y - 1);
  push(x, y + 1);
}

// 2) Halo peel: bounded iteration removing near-bg pixels adjacent to transparent.
//    Removes antialiasing fringe without tunneling deep into the bottle body.
const transparent = (x, y) =>
  x < 0 || y < 0 || x >= W || y >= H || data[idx(x, y) + 3] === 0;
for (let it = 0; it < 4; it++) {
  const remove = [];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const p = idx(x, y);
      if (data[p + 3] === 0) continue;
      if (!near(p, 75)) continue;
      if (
        transparent(x - 1, y - 1) || transparent(x, y - 1) || transparent(x + 1, y - 1) ||
        transparent(x - 1, y) || transparent(x + 1, y) ||
        transparent(x - 1, y + 1) || transparent(x, y + 1) || transparent(x + 1, y + 1)
      ) {
        remove.push(x, y);
      }
    }
  }
  if (!remove.length) break;
  for (let k = 0; k < remove.length; k += 2) data[idx(remove[k], remove[k + 1]) + 3] = 0;
}

// 3) Erase ONLY the "AI recommended" badge (top-left block, y16..44, x14..153).
//    The bottle cap (starts at y45, x105..147) is left untouched.
for (let y = 16; y <= 44; y++) {
  for (let x = 14; x <= 153; x++) data[idx(x, y) + 3] = 0;
}

// 4) Erase the "750ml" label (bottom-right, x>=190, y>=290)
for (let y = 290; y < H; y++) {
  for (let x = 190; x < W; x++) data[idx(x, y) + 3] = 0;
}

await sharp(Buffer.from(data), { raw: { width: W, height: H, channels: 4 } })
  .png()
  .trim()
  .toFile(output);

const meta = await sharp(output).metadata();
console.log("cleaned ->", output, `${meta.width}x${meta.height}`);
