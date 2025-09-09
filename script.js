const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const gameOverContainer = document.getElementById('gameOverContainer');
const finalScoreDisplay = document.getElementById('finalScore');
const restartButton = document.getElementById('restartButton');

const gridSize = 20;
let snake;
let food;
let score;
let direction;
let gameOver;
let gameInterval;
let gameSpeed = 100;

function resetGame() {
    snake = [{ x: 10, y: 10 }];
    score = 0;
    direction = 'right';
    gameOver = false;
    scoreDisplay.textContent = score;
    gameOverContainer.classList.add('hidden');
    generateFood();
    if (gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(update, gameSpeed);
    draw();
}

function generateFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / gridSize)),
        y: Math.floor(Math.random() * (canvas.height / gridSize))
    };
}

function draw() {
    if (gameOver) return;

   
    ctx.clearRect(0, 0, canvas.width, canvas.height);

   
    ctx.fillStyle = '#2ecc71';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 1, gridSize - 1);
    });

   
    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 1, gridSize - 1);
}

function update() {
    if (gameOver) return;

    const head = { x: snake[0].x, y: snake[0].y };

    switch (direction) {
        case 'up': head.y--; break;
        case 'down': head.y++; break;
        case 'left': head.x--; break;
        case 'right': head.x++; break;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = score;
        generateFood();
    } else {
        snake.pop();
    }

    checkCollision();
    draw();
}

function checkCollision() {
    const head = snake[0];

    if (head.x < 0 || head.x >= canvas.width / gridSize || head.y < 0 || head.y >= canvas.height / gridSize) {
        endGame();
        return;
    }

    
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            endGame();
            return;
        }
    }
}

function endGame() {
    gameOver = true;
    clearInterval(gameInterval);
    finalScoreDisplay.textContent = score;
    gameOverContainer.classList.remove('hidden');
}

document.addEventListener('keydown', e => {
    switch (e.key) {
        case 'ArrowUp':
            if (direction !== 'down') direction = 'up';
            break;
        case 'ArrowDown':
            if (direction !== 'up') direction = 'down';
            break;
        case 'ArrowLeft':
            if (direction !== 'right') direction = 'left';
            break;
        case 'ArrowRight':
            if (direction !== 'left') direction = 'right';
            break;
    }
});


restartButton.addEventListener('click', resetGame);


resetGame();