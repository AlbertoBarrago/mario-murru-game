import Coin from "../src/js/logic/classes/coin.js";

function renderPixels(coin) {
  const pixels = Array.from({ length: 16 }, () => Array(16).fill(null));
  coin.render({
    fillRect(x, y, width, height) {
      for (let row = y; row < y + height; row++) {
        for (let col = x; col < x + width; col++) {
          pixels[row - coin.y][col - coin.x] = this.fillStyle;
        }
      }
    },
  });
  return pixels;
}

describe("Coin", () => {
  test("rotates and sparkles inside the unchanged hitbox", () => {
    const coin = new Coin(30, 50);
    const first = renderPixels(coin);
    const highlights = [];
    for (const width of [16, 12, 6, 12]) {
      const pixels = renderPixels(coin);
      const middle = pixels[8].filter(Boolean);
      expect(middle).toHaveLength(width);
      const vertical = pixels.map((row) => row[8]);
      for (const line of [middle, vertical]) {
        expect(line.slice(0, 2)).toEqual(["#351632", "#351632"]);
        expect(line.slice(-2)).toEqual(["#351632", "#351632"]);
        expect(line.slice(2, -2)).not.toContain("#351632");
      }
      const white = pixels.flat().filter((color) => color === "#ffffff");
      highlights.push(white.length);
      expect(coin).toMatchObject({ x: 30, y: 50, width: 16, height: 16 });
      for (let tick = 0; tick < 9; tick++) coin.update();
    }
    expect(highlights[0]).toBeGreaterThan(highlights[1]);
    expect(renderPixels(coin)).toEqual(first);
  });

  test("does not draw a collected coin", () => {
    const coin = new Coin(30, 50);
    coin.collected = true;
    expect(renderPixels(coin).flat().filter(Boolean)).toHaveLength(0);
  });
});
