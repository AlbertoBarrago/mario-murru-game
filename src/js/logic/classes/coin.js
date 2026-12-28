const frames = [
  { width: 16, shine: 4 },
  { width: 12, shine: 4 },
  { width: 6, shine: 2 },
  { width: 12, shine: 6 },
];

/**
 * Represents a coin in the game
 * @class
 */
export default class Coin {
  /**
   * Creates a new coin instance
   * @param {number} x - The x-coordinate of the coin
   * @param {number} y - The y-coordinate of the coin
   */
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 16;
    this.height = 16;
    this.frame = 0;
    this.frameCount = 4;
    this.frameDelay = 8;
    this.frameTimer = 0;
    this.collected = false;
  }

  /**
   * Updates the coin's animation state
   */
  update() {
    if (!this.collected) {
      this.frameTimer++;
      if (this.frameTimer > this.frameDelay) {
        this.frame = (this.frame + 1) % this.frameCount;
        this.frameTimer = 0;
      }
    }
  }

  /**
   * Renders the coin on the canvas
   * @param {CanvasRenderingContext2D} ctx - The canvas rendering context
   */
  render(ctx) {
    if (this.collected) return;

    const { width, shine } = frames[this.frame];
    const x = Math.round(this.x) + (16 - width) / 2;
    const y = Math.round(this.y);
    const previousColor = ctx.fillStyle;

    ctx.fillStyle = "#351632";
    if (width > 6) {
      ctx.fillRect(x, y + 4, width, 8);
      ctx.fillRect(x + 2, y + 2, width - 4, 12);
      ctx.fillRect(x + 4, y, width - 8, 16);
    } else {
      ctx.fillRect(x, y, 6, 16);
    }

    ctx.fillStyle = "#ef920d";
    if (width > 6) {
      ctx.fillRect(x + 2, y + 4, width - 4, 8);
      ctx.fillStyle = "#ffda32";
      ctx.fillRect(x + 4, y + 2, width - 8, 12);
      ctx.fillRect(x + 2, y + 4, width - 6, 6);
      ctx.fillStyle = "#ef920d";
      ctx.fillRect(x + width / 2 - 1, y + 5, 2, 6);
      ctx.fillRect(x + 4, y + 12, width - 8, 2);
    } else {
      ctx.fillRect(x + 2, y + 2, 2, 12);
      ctx.fillStyle = "#ffda32";
      ctx.fillRect(x + 2, y + 2, 2, 8);
    }

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x + shine, y + 3, 2, this.frame === 0 ? 6 : 3);
    if (this.frame === 0) ctx.fillRect(x + shine - 2, y + 5, 6, 2);
    ctx.fillStyle = previousColor;
  }
}
