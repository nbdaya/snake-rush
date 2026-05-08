const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;

let snake = [
  { x: 200, y: 200 }
];

let food = {
  x: Math.floor(Math.random() * 20) * box,
  y: Math.floor(Math.random() * 20) * box
};

let direction = "RIGHT";
let score = 0;

document.addEventListener("keydown", updateDirection);

function updateDirection(event) {

  if (event.key === "ArrowUp" && direction !== "DOWN") {
    direction = "UP";
  }

  if (event.key === "ArrowDown" && direction !== "UP") {
    direction = "DOWN";
  }

  if (event.key === "ArrowLeft" && direction !== "RIGHT") {
    direction = "LEFT";
  }

  if (event.key === "ArrowRight" && direction !== "LEFT") {
    direction = "RIGHT";
  }

}
function setDirection(newDirection) {

  if (newDirection === "UP" && direction !== "DOWN") {
    direction = "UP";
  }

  if (newDirection === "DOWN" && direction !== "UP") {
    direction = "DOWN";
  }

  if (newDirection === "LEFT" && direction !== "RIGHT") {
    direction = "LEFT";
  }

  if (newDirection === "RIGHT" && direction !== "LEFT") {
    direction = "RIGHT";
  }

}

function draw() {

  ctx.fillStyle = "#222";
  ctx.fillRect(0, 0, 400, 400);

  for (let i = 0; i < snake.length; i++) {

    ctx.fillStyle = i === 0 ? "#00ff88" : "#00cc66";

    ctx.fillRect(
      snake[i].x,
      snake[i].y,
      box,
      box
    );
  }

  ctx.fillStyle = "red";

  ctx.fillRect(
    food.x,
    food.y,
    box,
    box
  );

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === "UP") snakeY -= box;
  if (direction === "DOWN") snakeY += box;
  if (direction === "LEFT") snakeX -= box;
  if (direction === "RIGHT") snakeX += box;

  if (
    snakeX === food.x &&
    snakeY === food.y
  ) {

    score++;

    document.getElementById("score").innerText =
    "Pontuação: " + score;

    food = {
      x: Math.floor(Math.random() * 20) * box,
      y: Math.floor(Math.random() * 20) * box
    };

  } else {

    snake.pop();

  }

  if (
  snakeX < 0 ||
  snakeY < 0 ||
  snakeX >= 400 ||
  snakeY >= 400
) {

  alert("Game Over!");

  snake = [{ x: 200, y: 200 }];

  direction = "RIGHT";

  score = 0;

  document.getElementById("score").innerText =
    "Pontuação: 0";

  }

  const newHead = {
    x: snakeX,
    y: snakeY
  };

  snake.unshift(newHead);

}

setInterval(draw, 120);