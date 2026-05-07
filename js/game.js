let score = 0;
let missed = 0;

const game = document.getElementById("game");
const cup = document.getElementById("cup");
const scoreText = document.getElementById("score");
const missedText = document.getElementById("missed");
const startBtn = document.getElementById("start");
const resetBtn = document.getElementById("reset");

let cupX = 170; // current x position of cup
let gameActive = false;
let beanInterval;

// Move cup with keyboard
document.addEventListener("keydown", (e) => {
  if (!gameActive) return;

  if (e.key === "ArrowLeft" && cupX > 0) {
    cupX -= 10;
  } else if (e.key === "ArrowRight" && cupX < 340) {
    cupX += 10;
  }

  cup.style.left = cupX + "px";
});

// Create a falling bean
function createBean() {
  const bean = document.createElement("div");
  bean.classList.add("bean");

  // random x position
  const x = Math.floor(Math.random() * 384);
  bean.style.left = x + "px";

  game.appendChild(bean);

  // animate downward
  let y = 0;
  const fall = setInterval(() => {
    y += 3;
    bean.style.top = y + "px";

    if (y > 500) {
      clearInterval(fall);
      game.removeChild(bean);
      missed++;
      missedText.textContent = missed;

      if (missed >= 10) {
        alert("Game Over! You missed too many beans.");
        endGame();
      }
    }

    // check collision with cup
    const cupRect = cup.getBoundingClientRect();
    const beanRect = bean.getBoundingClientRect();

    if (
      y > 470 &&
      x + 16 >= cupX &&
      x <= cupX + 60 &&
      bean.offsetParent !== null
    ) {
      score++;
      scoreText.textContent = score;
      clearInterval(fall);
      game.removeChild(bean);
    }
  }, 20);
}

// start game loop
function startGame() {
  if (gameActive) return;
  gameActive = true;

  beanInterval = setInterval(() => {
    if (gameActive) createBean();
  }, 1000);

  startBtn.disabled = true;
}

// end game
function endGame() {
  gameActive = false;
  clearInterval(beanInterval);
  document.querySelectorAll(".bean").forEach((bean) => {
    bean.remove();
  });
  startBtn.disabled = false;
}

// reset everything
function resetGame() {
  score = 0;
  missed = 0;
  scoreText.textContent = score;
  missedText.textContent = missed;

  // remove all beans
  document.querySelectorAll(".bean").forEach((bean) => {
    bean.remove();
  });

  // reset cup
  cupX = 170;
  cup.style.left = cupX + "px";

  if (gameActive) {
    endGame();
  }
}

startBtn.addEventListener("click", startGame);
resetBtn.addEventListener("click", resetGame);