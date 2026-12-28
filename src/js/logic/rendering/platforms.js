/**
 * Draw the roof at native resolution, cropping the masonry to the hitbox.
 * @param {CanvasRenderingContext2D} ctx
 * @param {{x: number, y: number, width: number, height: number}} platform
 * @param {HTMLImageElement | null} [tile]
 */
export function drawPlatform(ctx, platform, tile) {
  const x = Math.round(platform.x);
  const y = Math.round(platform.y);
  const width = Math.round(platform.x + platform.width) - x;
  const height = Math.round(platform.y + platform.height) - y;

  ctx.save();
  ctx.imageSmoothingEnabled = false;
  if (tile?.complete && tile.naturalWidth && tile.naturalHeight >= height) {
    for (let offset = 0; offset < width; offset += tile.naturalWidth) {
      const span = Math.min(tile.naturalWidth, width - offset);
      ctx.drawImage(tile, 0, 0, span, height, x + offset, y, span, height);
    }
  } else {
    ctx.fillStyle = "#b77e71";
    ctx.fillRect(x, y, width, height);
    ctx.fillStyle = "#d45336";
    ctx.fillRect(x, y, width, 10);
    ctx.fillStyle = "#ffca72";
    ctx.fillRect(x, y + 2, width, 2);
  }

  ctx.fillStyle = "#422339";
  ctx.fillRect(x, y, width, 2);
  ctx.fillRect(x, y + height - 2, width, 2);
  ctx.fillRect(x, y, 2, height);
  ctx.fillRect(x + width - 2, y, 2, height);
  ctx.restore();
}
