const WIDTH = 400;
const HEIGHT = 240;
const HORIZON = 157;

let scenery;

/** Keep the same skyline and wave patterns across page loads. */
function randomSource(seed) {
  return (limit) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor((seed / 4294967296) * limit);
  };
}

function pixels(ctx) {
  return (color, x, y, w = 1, h = 1) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
}

function layer(width, paint) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx?.fillRect) return null;
  paint(pixels(ctx));
  return canvas;
}

function disc(rect, color, x, y, radius) {
  for (let dy = -radius; dy <= radius; dy++) {
    const half = Math.floor(Math.sqrt(radius ** 2 - dy ** 2));
    rect(color, x - half, y + dy, half * 2 + 1);
  }
}

function sky(rect) {
  const bands = [
    "#8984ce",
    "#a38ed6",
    "#bd97d6",
    "#d79dd0",
    "#eea1bd",
    "#ffa5a1",
    "#ffb18d",
    "#ffc182",
    "#ffd387",
    "#ffe29a",
  ];
  bands.forEach((color, i) => {
    const y = i * 16;
    rect(color, 0, y, WIDTH, 16);
    for (let x = 0; x < WIDTH; x += 2) rect(color, x, y - 1);
  });
  disc(rect, "#ffda85", 72, 119, 32);
  disc(rect, "#ffe695", 72, 119, 27);
  disc(rect, "#fff6bf", 72, 119, 22);

  for (let x = 0; x < WIDTH; x++) {
    const far = Math.round(
      144 + 6 * Math.sin(x / 23 - 2) + 2 * Math.cos(x / 5),
    );
    rect("#dc91a0", x, far, 1, HORIZON - far);
    const near = Math.round(151 + 4 * Math.sin(x / 18 - 3) + Math.cos(x / 3));
    rect("#a782aa", x, near, 1, HORIZON - near);
  }
}

function clouds(rect) {
  const random = randomSource(91);
  function bank(x, y, width, height) {
    for (let i = 0; i < width; i += 5) {
      const rise = Math.sin((Math.PI * i) / width) * height;
      const r = 2 + Math.floor(rise * (0.4 + random(7) / 10));
      disc(rect, "#ffe296", x + i, y - r, r);
      disc(rect, "#ffba88", x + i - 1, y - r + 2, r);
      if (r > 4) disc(rect, "#ed8e99", x + i - 2, y - r + 4, r - 2);
    }
    rect("#f49a95", x - 5, y, width + 6, 2);
    rect("#ffce88", x - 10, y + 2, width + 20);
    for (let i = 0; i < 9; i++) {
      rect(
        "#ffdc97",
        x + random(width) - 10,
        y + 4 + random(6),
        4 + random(17),
      );
    }
  }
  bank(-8, 77, 77, 14);
  bank(318, 61, 93, 18);
  bank(111, 111, 48, 5);
  bank(13, 125, 68, 3);
  bank(226, 100, 55, 7);
}

function tower(rect, x, y, w) {
  rect("#975979", x, y, w, 44);
  rect("#ffcf90", x, y, w - 4, 44);
  rect("#c77a74", x - 1, y + 3, w + 2, 2);
  rect("#ffe9ab", x - 1, y + 2, w + 2);
  for (let i = 0; i < w; i += 3) rect("#ffdf99", x + i, y - 2, 2, 2);
  for (let i = 7; i < 36; i += 8) {
    rect("#724967", x + 3, y + i, 2, 4);
    rect("#ffe4a8", x, y + i + 5, w - 4);
    rect("#744468", x + w - 3, y + i, 1, 3);
  }
}

function cathedral(rect, x, y) {
  rect("#ffdda1", x - 9, y, 18, 30);
  rect("#d08275", x + 3, y, 7, 30);
  disc(rect, "#56557b", x, y, 10);
  disc(rect, "#438497", x - 2, y, 8);
  disc(rect, "#7db6af", x - 4, y, 6);
  rect("#ffdda1", x - 11, y, 22, 2);
  rect("#ffdda1", x - 10, y + 2, 20, 7);
  for (let i = -8; i < 10; i += 4) rect("#90506a", x + i, y + 3, 2, 4);
  rect("#ffcf89", x - 2, y - 13, 5, 5);
  rect("#804c66", x, y - 18, 1, 5);
  rect("#804c66", x - 1, y - 17, 3);
}

function city(rect) {
  const random = randomSource(823);
  const walls = [
    "#ffd194",
    "#f89a76",
    "#ffc89e",
    "#ffe4af",
    "#e98a85",
    "#f7b578",
  ];
  function house(x, y, w, h) {
    const front = w - 4;
    rect("#985575", x, y, w, h);
    rect(walls[random(walls.length)], x, y, front, h);
    rect("#ab5062", x - 1, y - 2, w + 2, 2);
    rect("#e66c51", x, y - 3, front);
    rect("#ffebaf", x, y, front);
    if (random(3) === 0) rect("#b75d65", x + 2, y - 6, 2, 4);
    for (let row = y + 3; row < y + h - 2; row += 6) {
      for (let col = x + 1; col < x + front - 1; col += 4) {
        rect(random(5) ? "#684968" : "#fff3ba", col, row, 2, 3);
        rect("#ffdfab", col - 1, row + 3, 3);
      }
      rect("#684968", x + w - 3, row, 1, 3);
    }
  }

  for (let x = 172; x < 440; x++) {
    const top = Math.round(153 - 58 * Math.exp(-(((x - 336) / 88) ** 2)));
    rect("#935c81", x, top, 1, 160 - top);
  }
  tower(rect, 289, 76, 11);
  tower(rect, 365, 69, 13);
  cathedral(rect, 331, 88);
  for (let row = 0; row < 4; row++) {
    for (let x = 250 - row * 22; x < 440; ) {
      const w = 9 + random(8) + row;
      const roof =
        97 + row * 14 + Math.round(Math.abs(x - 335) * (0.36 - row * 0.1));
      const y = Math.min(151, roof - random(10));
      house(x, y, w, Math.min(160 - y, 23));
      x += w;
      if (!random(4)) {
        const h = 6 + random(8);
        rect("#36546a", x - 1, y - h, 3, h + 5);
        rect("#467a79", x, y - h - 3, 1, h);
      }
    }
  }
  rect("#ffcd8b", 248, 125, 62, 3);
  rect("#c47671", 251, 128, 57, 8);
  for (let x = 254; x < 307; x += 7) {
    disc(rect, "#754764", x, 132, 2);
    rect("#754764", x - 2, 132, 5, 4);
  }
  rect("#ffe39b", 171, 159, 269, 2);
  rect("#69496a", 171, 161, 269, 3);
  for (let i = 0; i < 330; i++) {
    const color = ["#527f99", "#7593a1", "#ffc58d"][random(3)];
    rect(color, 171 + random(269), 164 + random(17), 2 + random(8));
  }
}

function boat(rect, x, y, size) {
  rect("#326882", x - size, y + 3, size * 2 + 3);
  rect("#693f60", x, y - size * 2, 1, size * 2);
  for (let i = 1; i < size * 2 - 1; i++) {
    const span = Math.ceil(i / 2);
    rect("#fff5c9", x - span, y - size * 2 + i, span);
    if (i > 3) rect("#ff916e", x + 2, y - size * 2 + i, span - 1);
  }
  rect("#ff674e", x, y - size * 2, 4);
  rect("#673c59", x - size, y, size * 2 + 1);
  rect("#95455b", x - size + 2, y + 1, size * 2 - 3, 2);
  rect("#fff2c7", x - size - 2, y + 3, size);
}

function animate(rect, seconds, offset) {
  for (let i = 0; i < 75; i++) {
    const pulse = Math.sin(seconds * 3 + i * 17);
    if (pulse < 0.45) continue;
    const x = (i * 137 + Math.round(seconds * 2)) % WIDTH;
    const y = 166 + ((i * 29) % 70);
    rect("#b3f4dc", x, y, 3);
    if (pulse > 0.98) rect("#fffada", x + 1, y - 1, 1, 3);
  }
  boat(
    rect,
    139 - offset + 6 * Math.sin(seconds / 7),
    174 + Math.sin(seconds * 2),
    7,
  );
  boat(
    rect,
    44 - offset + 4 * Math.cos(seconds / 6),
    196 + Math.cos(seconds * 2),
    11,
  );
  boat(
    rect,
    316 - offset + 9 * Math.sin(seconds / 9),
    189 + Math.sin(seconds * 1.7),
    9,
  );
}

/** Render at half resolution, snapping all motion to the pixel grid. */
export function drawBackground(ctx, width, height, timeMs = 0, playerX = 0) {
  if (
    !ctx?.drawImage ||
    !ctx.fillRect ||
    !ctx.save ||
    !ctx.restore ||
    !ctx.scale ||
    typeof document === "undefined" ||
    !(width > 0 && height > 0)
  )
    return;

  if (!scenery) {
    const base = layer(WIDTH, (rect) => {
      sky(rect);
      sea(rect);
    });
    if (!base) return;
    const skyline = layer(WIDTH + 40, city);
    const vapor = layer(WIDTH, clouds);
    if (!skyline || !vapor) return;
    scenery = { base, skyline, vapor };
  }

  const seconds = timeMs / 1000;
  const offset = Math.max(0, Math.min(20, playerX / 40));
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.scale(width / WIDTH, height / HEIGHT);
  ctx.drawImage(scenery.base, 0, 0);
  const drift = Math.round(7 * Math.sin(seconds / 16) - offset / 4);
  const span = WIDTH - Math.abs(drift);
  ctx.drawImage(
    scenery.vapor,
    Math.max(0, -drift),
    0,
    span,
    HEIGHT,
    Math.max(0, drift),
    0,
    span,
    HEIGHT,
  );
  ctx.drawImage(
    scenery.skyline,
    Math.round(offset),
    0,
    WIDTH,
    HEIGHT,
    0,
    0,
    WIDTH,
    HEIGHT,
  );
  animate(pixels(ctx), seconds, offset * 1.4);
  ctx.restore();
}

function sea(rect) {
  const random = randomSource(37);
  const colors = [
    "#7edcd1",
    "#51c8c8",
    "#33b6bf",
    "#239eb2",
    "#238ba7",
    "#27789b",
  ];
  rect("#ffefa9", 0, HORIZON, WIDTH);
  for (let y = HORIZON + 1; y < HEIGHT; y++) {
    const depth = y - HORIZON;
    const band = Math.floor(depth / 15);
    rect(colors[band], 0, y, WIDTH);
    for (let x = random(8); x < WIDTH; x += 5 + random(16)) {
      const shade = Math.min(5, Math.max(0, band + random(3) - 1));
      rect(colors[shade], x, y, 2 + random(3 + Math.floor(depth / 6)));
    }
    const spread = 12 + Math.floor(depth / 4);
    for (let i = 0; i < 6; i++) {
      const x = 72 + random(spread) - random(spread);
      rect(i < 2 ? "#fff6b8" : "#ffca88", x - 3, y, 1 + random(9));
    }
  }
}
