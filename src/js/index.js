import "../css/style.css";
import { checkAssetsLoaded, loadAssets } from "./assets";
import { initSounds, toggleMute } from "./logic/classes/sound.js";
import {
  getGameState,
  initGameState,
  quitGame,
  render,
  restartGame,
  setupGame,
  startGame,
  togglePause,
  update,
} from "./logic/services/game.js";

const canvas = document.getElementById("gameCanvas");
if (!canvas) {
  console.error("Canvas element not found!");
}

const gameState = initGameState(canvas);

/**
 * Initialize the game
 */
function init() {
  try {
    initSounds();
  } catch (error) {
    console.error("Failed to initialize sounds:", error);
  }

  setupEventListeners();

  loadAssets();
  checkAssetsLoaded(() => {
    gameState.loaded = true;
    setupGame();
    requestAnimationFrame(gameLoop);
  });
}

/** Start from either the title button or the keyboard. */
function begin(skipToFinal = false) {
  if (!gameState.loaded || gameState.started) return;
  document.getElementById("startScreen").style.display = "none";
  startGame(skipToFinal);
}

/**
 * Set up event listeners for keyboard input
 */
function setupEventListeners() {
  document
    .getElementById("start-button")
    .addEventListener("click", () => begin());
  window.addEventListener("keydown", (e) => {
    gameState.keys[e.code] = true;

    if (e.code === "KeyM") {
      toggleMute();
    }

    if (e.code === "Enter") begin(e.shiftKey);

    if (e.code === "KeyP" && gameState.started) {
      togglePause();
    }

    if (e.code === "KeyQ" && gameState.started && !gameState.over) {
      quitGame();
    }

    if (e.code === "KeyR" && gameState.over) {
      restartGame();
    }
  });

  window.addEventListener("keyup", (e) => {
    gameState.keys[e.code] = false;
  });
}

/**
 * Main game loop
 */
function gameLoop() {
  const state = getGameState();

  if (!state.loaded) {
    requestAnimationFrame(gameLoop);
    return;
  }

  if (!state.started) {
    render(true);
  } else if (state.over) {
    renderGameOver();
  } else {
    update();
    render();
  }

  requestAnimationFrame(gameLoop);
}

/**
 * Render game over screen
 */
function renderGameOver() {
  const { ctx, canvas, score, victory } = gameState;

  ctx.fillStyle = "rgba(0, 0, 0, 0.9)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (victory) {
    ctx.save();
    ctx.fillStyle = "#FFD700";
    ctx.font = "48px Arial";
    ctx.textAlign = "center";

    const credits = [
      "YOU SAVED THE PRINCESS!",
      "",
      "Final Score: " + score,
      "",
      "Special Thanks To:",
      "",
      "The World of Internet",
      "For its endless inspiration",
      "",
      "Alberto Barrago",
      "The Creator",
      "",
      "Press R to play again",
    ];

    const lineHeight = 40;
    const totalHeight = credits.length * lineHeight;
    const startY = (canvas.height - totalHeight) / 2;

    credits.forEach((line, index) => {
      const y = startY + index * lineHeight;
      ctx.fillText(line, canvas.width / 2, y);
    });

    ctx.restore();
  } else {
    ctx.fillStyle = "#fff";
    ctx.font = "48px Arial";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2 - 40);

    ctx.font = "24px Arial";
    ctx.fillText(
      `Final Score: ${score}`,
      canvas.width / 2,
      canvas.height / 2 + 10,
    );

    ctx.font = "18px Arial";
    ctx.fillText(
      "Press R to restart",
      canvas.width / 2,
      canvas.height / 2 + 50,
    );
  }

  ctx.textAlign = "left";
}

window.onload = init;
