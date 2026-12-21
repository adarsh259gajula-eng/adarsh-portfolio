type Block = { x: number; w: number; h: number };
export type Run = {
  width: number;
  distance: number;
  height: number;
  velocity: number;
  jumps: number;
  blocks: Block[];
};
const ground = 196,
  playerX = 74;
export function newRun(width = 900, playing = false): Run {
  return {
    width,
    distance: 0,
    height: 0,
    velocity: 0,
    jumps: 0,
    blocks: playing ? [] : [{ x: width * 0.78, w: 36, h: 34 }],
  };
}

export function advance(run: Run, dt: number) {
  const pace = Math.min(1, run.distance / 9000);
  const speed = Math.min(265, run.width * 0.48) * (1 + pace * 0.6);
  const last = run.blocks.at(-1);
  if (!last || last.x < run.width + 20) {
    const h = [25, 35, 43][Math.floor(Math.random() * 3)];
    const gap = speed * (1.25 + Math.random() * 0.72 - pace * 0.22);
    run.blocks.push({
      x: last ? last.x + gap : Math.min(run.width + 10, playerX + speed * 1.9),
      w: h === 25 ? 44 : 29,
      h,
    });
  }
  // Small steps keep collision checks consistent across refresh rates.
  while (dt > 0) {
    const step = Math.min(dt, 1 / 120);
    dt -= step;
    run.distance += speed * step;
    run.velocity -= 1400 * step;
    run.height += run.velocity * step;
    if (run.height <= 0) {
      run.height = 0;
      run.velocity = 0;
      run.jumps = 0;
    }
    for (const block of run.blocks) {
      block.x -= speed * step;
      if (
        block.x + 3 < playerX + 10 &&
        block.x + block.w - 3 > playerX - 9 &&
        run.height + 2 < block.h
      )
        return true;
    }
  }
  if (run.blocks[0]?.x < -60) run.blocks.shift();
  return false;
}

type Paint = CanvasRenderingContext2D;
function rect(
  c: Paint,
  color: string,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), w, h);
}
function city(c: Paint, run: Run, layer: number) {
  const dx = run.distance * (layer === 1 ? 0.07 : 0.19);
  const step = layer === 1 ? 38 : 56;
  const tone = layer === 1 ? "#5e202d" : "#251421";
  for (let i = Math.floor(dx / step); i * step - dx < run.width; i++) {
    const x = i * step - dx;
    const y = ground - 25 - ((i * 73 + layer * 29) % (layer === 1 ? 84 : 60));
    rect(c, tone, x, y, step - 3, ground - y);
    if (i % 3 === 0) {
      rect(c, tone, x + 6, y - 8, 16, 8);
      rect(c, tone, x + 12, y - 27, 2, 22);
      rect(c, "#ff745a", x + 11, y - 29, 4, 3);
    }
    for (let j = 0; j < 5; j++)
      for (let k = 0; k < 7 && y + k * 10 < ground - 10; k++) {
        if ((i * 23 + j * 13 + k * 7) % 11 < 4)
          rect(
            c,
            layer === 1 ? "#a43843" : (k + j + i) % 4 ? "#612433" : "#e45648",
            x + 5 + (j * (step - 8)) / 5,
            y + 7 + k * 10,
            4,
            4,
          );
      }
  }
}

function courier(c: Paint, r: Run, hit: boolean) {
  c.save();
  c.translate(playerX, Math.round(ground - r.height));
  const stride = hit
    ? 0
    : r.height
      ? 6
      : Math.round(Math.sin(r.distance / 15) * 7);
  const suit = "#faf0e4",
    shade = "#a994a3",
    ink = "#140f1a",
    red = "#ff273c";
  // Boots, bent legs and swinging arms
  for (const side of [-1, 1]) {
    const x = side * stride;
    const y = side * stride > 0 ? -6 : -3;
    const color = side === 1 ? suit : shade;
    rect(c, color, x / 2 - 4, -13, 7, 8);
    rect(c, color, x - 3, y - 5, 6, 6);
    rect(c, red, x - 3, y, 10, 3);
    rect(c, color, x * -1 - 3, -23, 6, 9);
    rect(c, color, x * -1 - 2, -17, 8, 4);
  }
  rect(c, suit, -7, -26, 14, 15);
  rect(c, ink, -6, -15, 12, 3);
  rect(c, red, -4, -22, 6, 4);
  // A long scarf bends as the courier rises and falls.
  for (let i = 0; i < 9; i++)
    rect(
      c,
      i < 6 ? red : "#c51532",
      -9 - i * 4,
      -28 + Math.sin(i * 0.7 + r.distance * 0.05) * 2 + i * r.velocity * 0.0015,
      5,
      4,
    );
  rect(c, red, -9, -29, 20, 5);
  rect(c, suit, -6, -43, 18, 15);
  rect(c, suit, -9, -40, 23, 10);
  rect(c, ink, -1, -39, 16, 8);
  rect(c, hit ? red : "#fff", 7, -37, 5, 3);
  rect(c, red, -8, -37, 5, 6);
  if (r.jumps === 2)
    for (let i = 0; i < 3; i++)
      rect(c, "#ff634d", -7 + i * 5, 6 + (i % 2) * 5, 3, 5);
  c.restore();
}

export function drawRun(c: Paint, r: Run, hit = false) {
  const w = r.width;
  const sky = c.createLinearGradient(0, 0, 0, ground);
  sky.addColorStop(0, "#100e1a");
  sky.addColorStop(0.53, "#4f152a");
  sky.addColorStop(1, "#ef423b");
  c.fillStyle = sky;
  c.fillRect(0, 0, w, 236);
  for (let i = 0; i < w / 9; i++)
    rect(
      c,
      i % 4 ? "#ba7779" : "#ffe1b6",
      (((i * 137 - r.distance * 0.02) % w) + w) % w,
      (i * i * 47) % 112,
      2,
      2,
    );
  const moon = w * 0.8;
  c.save();
  c.beginPath();
  c.arc(moon, 78, 43, 0, Math.PI * 2);
  c.clip();
  const glow = c.createLinearGradient(0, 35, 0, 122);
  glow.addColorStop(0, "#ffddab");
  glow.addColorStop(1, "#fb3e46");
  c.fillStyle = glow;
  c.fillRect(moon - 44, 34, 88, 42);
  for (let y = 77; y < 122; y += 7) c.fillRect(moon - 44, y, 88, 5);
  c.restore();
  city(c, r, 1);
  city(c, r, 2);
  rect(c, "#0e0d14", 0, ground, w, 42);
  rect(c, "#ff6a64", 0, ground, w, 3);
  for (let x = -(r.distance % 62); x < w; x += 62) {
    rect(c, "#36202c", x, 201, 58, 5);
    rect(c, "#271922", x + 8, 214, 22, 4);
    rect(c, "#271922", x + 32, 222, 21, 4);
  }
  for (const b of r.blocks) {
    if (b.x > w) continue;
    const y = ground - b.h;
    rect(c, "#ff6754", b.x, y, b.w, b.h);
    rect(c, "#290f1c", b.x + 2, y + 4, b.w - 4, b.h - 4);
    for (let j = 0; j < b.h - 9; j += 7)
      rect(c, "#c7313c", b.x + 6, y + 7 + j, b.w - 12, 3);
    rect(c, "#ffddab", b.x + 4, y, 5, 3);
  }
  courier(c, r, hit);
}
