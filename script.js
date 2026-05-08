const canvas =
  document.getElementById("gameCanvas");

const ctx =
  canvas.getContext("2d");

const scoreText =
  document.getElementById("score");

const finalScore =
  document.getElementById("finalScore");

const gameOverScreen =
  document.getElementById("gameOverScreen");

const box = 20;

let snake = [
  { x: 200, y: 200 }
];

let food = generateFood();

let direction = "RIGHT";

let score = 0;

let gameRunning = true;

document.addEventListener(
  "keydown",
  updateDirection
);

function generateFood() {

  return {

    x:
      Math.floor(Math.random() * 20) * box,

    y:
      Math.floor(Math.random() * 20) * box

  };

}

function updateDirection(event) {

  if (
    event.key === "ArrowUp" &&
    direction !== "DOWN"
  ) {

    direction = "UP";

  }

  if (
    event.key === "ArrowDown" &&
    direction !== "UP"
  ) {

    direction = "DOWN";

  }

  if (
    event.key === "ArrowLeft" &&
    direction !== "RIGHT"
  ) {

    direction = "LEFT";

  }

  if (
    event.key === "ArrowRight" &&
    direction !== "LEFT"
  ) {

    direction = "RIGHT";

  }

}

function setDirection(newDirection) {

  if (
    newDirection === "UP" &&
    direction !== "DOWN"
  ) {

    direction = "UP";

  }

  if (
    newDirection === "DOWN" &&
    direction !== "UP"
  ) {

    direction = "DOWN";

  }

  if (
    newDirection === "LEFT" &&
    direction !== "RIGHT"
  ) {

    direction = "LEFT";

  }

  if (
    newDirection === "RIGHT" &&
    direction !== "LEFT"
  ) {

    direction = "RIGHT";

  }

}

function draw() {

  if (!gameRunning) {
    return;
  }

  ctx.fillStyle = "#1a1a22";

  ctx.fillRect(
    0,
    0,
    400,
    400
  );

  for (
    let i = 0;
    i < snake.length;
    i++
  ) {

    ctx.fillStyle =
      i === 0
        ? "#7CFFCB"
        : "#00cc66";

    ctx.shadowBlur = 10;

    ctx.shadowColor = "#00ff88";

    ctx.fillRect(
      snake[i].x,
      snake[i].y,
      box,
      box
    );

  }

  ctx.shadowBlur = 20;

  ctx.shadowColor = "#ff0000";

  ctx.fillStyle = "#ff3b3b";

  ctx.fillRect(
    food.x,
    food.y,
    box,
    box
  );

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === "UP") {
    snakeY -= box;
  }

  if (direction === "DOWN") {
    snakeY += box;
  }

  if (direction === "LEFT") {
    snakeX -= box;
  }

  if (direction === "RIGHT") {
    snakeX += box;
  }

  if (
    snakeX === food.x &&
    snakeY === food.y
  ) {

    score++;

    scoreText.innerText =
      "Pontuação: " + score;

    food = generateFood();

  } else {

    snake.pop();

  }

  if (

    snakeX < 0 ||
    snakeY < 0 ||
    snakeX >= 400 ||
    snakeY >= 400

  ) {

    gameOver();

    return;

  }

  for (
    let i = 1;
    i < snake.length;
    i++
  ) {

    if (

      snakeX === snake[i].x &&
      snakeY === snake[i].y

    ) {

      gameOver();

      return;

    }

  }

  const newHead = {

    x: snakeX,
    y: snakeY

  };

  snake.unshift(newHead);

}

function gameOver() {

  gameRunning = false;

  finalScore.innerText =
    "Pontuação Final: " + score;

  gameOverScreen.style.display = "flex";

}

function restartGame() {

  snake = [
    { x: 200, y: 200 }
  ];

  direction = "RIGHT";

  score = 0;

  scoreText.innerText =
    "Pontuação: 0";

  food = generateFood();

  gameRunning = true;

  gameOverScreen.style.display =
    "none";

}

setInterval(draw, 120);