let score = 0;
let beatActive = false;
let canHit = false;

function startGame() {
    document.getElementById("music").play();
    gameLoop();
}

/* 🎵 loop de beats */
function gameLoop() {
    setInterval(() => {
        beatActive = true;
        canHit = true;

        document.body.style.filter = "brightness(1.5)";

        setTimeout(() => {
            beatActive = false;
            canHit = false;
            document.body.style.filter = "brightness(1)";
        }, 500);

    }, 1200);
}

/* 💥 acción del jugador */
function hit() {
    const dancer = document.getElementById("dancer");

    dancer.classList.add("move");
    setTimeout(() => dancer.classList.remove("move"), 150);

    if (canHit && beatActive) {
        score += 10;
        showFeedback("🔥 PERFECTO!");
    } else if (canHit) {
        score += 5;
        showFeedback("👍 GOOD!");
    } else {
        score -= 5;
        showFeedback("❌ FAIL!");
    }

    document.getElementById("score").innerText = "Score: " + score;
}

/* 💬 feedback */
function showFeedback(text) {
    document.getElementById("feedback").innerText = text;

    setTimeout(() => {
        document.getElementById("feedback").innerText = "";
    }, 800);
}