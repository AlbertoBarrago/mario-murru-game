import { MAX_HEALTH } from "../../constants";

const ink = "#271935";
const heart = [
  "0110110",
  "1221221",
  "1322221",
  "1222221",
  "0122210",
  "0012100",
  "0001000",
];
const coin = [
  "0011100",
  "0122210",
  "1232321",
  "1232321",
  "1232321",
  "0122210",
  "0011100",
];

function icon(ctx, rows, x, color) {
  const palette = [null, ink, color, "#fff6be"];
  rows.forEach((row, y) => {
    for (let i = 0; i < row.length; i++) {
      const shade = palette[row[i]];
      if (!shade) continue;
      ctx.fillStyle = shade;
      ctx.fillRect(x + i * 3, 21 + y * 3, 3, 3);
    }
  });
}

/** Draw the counters above the playfield, independent of scenery contrast. */
export function drawHud({ ctx, canvas, player, coins, currentLevel, score }) {
  const right = canvas.width - 12;
  for (const [x, w] of [
    [12, 244],
    [right - 320, 320],
  ]) {
    ctx.fillStyle = ink;
    ctx.fillRect(x + 4, 12, w - 8, 40);
    ctx.fillRect(x, 16, w, 32);
    ctx.fillStyle = "#58304d";
    ctx.fillRect(x + 4, 16, w - 8, 3);
  }
  ctx.font = "bold 16px monospace";
  ctx.textAlign = "left";
  ctx.fillStyle = "#fff4ce";
  ctx.fillText(`HP: ${player.health}/${MAX_HEALTH}`, 24, 34);
  ctx.fillText(`Level: ${currentLevel}`, right - 222, 37);
  ctx.fillText(`Score: ${score}`, right - 124, 37);
  ctx.fillStyle = "#70405c";
  ctx.fillRect(24, 39, 112, 5);
  ctx.fillStyle = "#67edbc";
  ctx.fillRect(24, 39, Math.round((112 * player.health) / MAX_HEALTH), 5);
  for (let i = 0; i < player.lives; i++)
    icon(ctx, heart, 158 + i * 29, "#ff4f68");
  icon(ctx, coin, right - 308, "#ffb526");
  ctx.fillStyle = "#ffda72";
  ctx.fillText(
    `${coins.filter((c) => c.collected).length}/${coins.length}`,
    right - 278,
    37,
  );
}
