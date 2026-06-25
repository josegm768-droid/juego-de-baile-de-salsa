let p1 = 0;
let cpu = 0;

let combo = 1;
let perfectWindow = false;

function startBattle() {
    document.getElementById("music").play();
    gameLoop();
}

/* 🪩 ritmo base */
function gameLoop() {
    setInterval(() => {
        perfectWindow = true;

        document.body.style.filter = "brightness(1.6)";

        setTimeout(() => {
            perfectWindow = false;
            document.body.style.filter = "brightness(1)";
        }, 450);

        // CPU auto score
        cpu += Math.random() > 0.5 ? 5 : 0;
        document.getElementById("cpu").innerText = cpu;

    }, 1100);
}

/* 💥 ataque jugador */
function attack() {
    const player = document.getElementById("player");

    player.classList.add("hit");
    setTimeout(() => player.classList.remove("hit"), 120);

    if (perfectWindow) {
        combo++;
        let gain = 10 * combo;

        p1 += gain;
        show("🔥 PERFECT x" + combo);

    } else {
        combo = 1;
        p1 += 3;
        show("👍 GOOD");
    }

    document.getElementById("p1").innerText = p1;
    document.getElementById("combo").innerText = "Combo x" + combo;

    checkWin();
}

/* 🧠 feedback */
function show(text) {
    document.getElementById("feedback").innerText = text;
    setTimeout(() => {
        document.getElementById("feedback").innerText = "";
    }, 700);
}

/* 🏆 win condition */
function checkWin() {
    if (p1 >= 200) {
        show("🏆 YOU DOMINATE THE CLUB!");
    }
}