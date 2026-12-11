const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let score = 0;
let lives = 3;
let gameRunning = true;

const player = {
    x: 230,
    y: 530,
    width: 40,
    height: 40,
    speed: 6
};

let bullets = [];
let enemies = [];
let keys = {};

document.addEventListener("keydown", function(e) {
    keys[e.key] = true;

    if (["ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
    }

    if (e.key === " " && gameRunning) {
        shoot();
    }
});

document.addEventListener("keyup", function(e) {
    keys[e.key] = false;
});

function drawPlayer() {
    ctx.fillStyle = "#00eaff";
    ctx.beginPath();
    ctx.moveTo(player.x + 20, player.y);
    ctx.lineTo(player.x, player.y + 40);
    ctx.lineTo(player.x + 40, player.y + 40);
    ctx.closePath();
    ctx.fill();
}

function shoot() {
    bullets.push({
        x: player.x + 18,
        y: player.y,
        width: 5,
        height: 15,
        speed: 8
    });
}

function createEnemy() {
    enemies.push({
        x: Math.random() * 450,
        y: 0,
        width: 35,
        height: 35,
        speed: 2 + Math.random() * 2
    });
}

function drawBullets() {
    ctx.fillStyle = "#ffff00";

    bullets.forEach((bullet, index) => {
        bullet.y -= bullet.speed;

        ctx.fillRect(
            bullet.x,
            bullet.y,
            bullet.width,
            bullet.height
        );

        if (bullet.y < 0) {
            bullets.splice(index, 1);
        }
    });
}

function drawEnemies() {
    ctx.fillStyle = "#ff3860";

    enemies.forEach((enemy, index) => {
        enemy.y += enemy.speed;

        ctx.beginPath();
        ctx.arc(
            enemy.x + 17,
            enemy.y + 17,
            17,
            0,
            Math.PI * 2
        );
        ctx.fill();

        if (enemy.y > canvas.height) {
            enemies.splice(index, 1);
            lives--;
            document.getElementById("lives").textContent = lives;

            if (lives <= 0) {
                endGame();
            }
        }
    });
}

function checkCollision() {
    bullets.forEach((bullet, bIndex) => {
        enemies.forEach((enemy, eIndex) => {

            if (
                bullet.x < enemy.x + enemy.width &&
                bullet.x + bullet.width > enemy.x &&
                bullet.y < enemy.y + enemy.height &&
                bullet.y + bullet.height > enemy.y
            ) {
                bullets.splice(bIndex, 1);
                enemies.splice(eIndex, 1);

                score += 10;
                document.getElementById("score").textContent = score;
            }
        });
    });
}

function movePlayer() {
    if (keys["ArrowLeft"] && player.x > 0) {
        player.x -= player.speed;
    }

    if (keys["ArrowRight"] && player.x < canvas.width - player.width) {
        player.x += player.speed;
    }
}

function endGame() {
    gameRunning = false;

    document.getElementById("finalScore").textContent = score;
    document.getElementById("gameOver").style.display = "block";
}

function restartGame() {
    score = 0;
    lives = 3;

    player.x = 230;

    bullets = [];
    enemies = [];

    gameRunning = true;

    document.getElementById("score").textContent = score;
    document.getElementById("lives").textContent = lives;
    document.getElementById("gameOver").style.display = "none";

    gameLoop();
}

function gameLoop() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    movePlayer();
    drawPlayer();
    drawBullets();
    drawEnemies();
    checkCollision();

    if (Math.random() < 0.025) {
        createEnemy();
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();