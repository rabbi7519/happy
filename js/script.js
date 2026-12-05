
const startBtn = document.getElementById("startBtn");

const welcome = document.getElementById("welcome");

const surprise = document.getElementById("surprise");

startBtn.addEventListener("click", function() {

    welcome.style.display = "none";

    surprise.style.display = "flex";

});


const nextBtn = document.getElementById("nextBtn");

const letter = document.getElementById("letter");

nextBtn.addEventListener("click", function() {

    surprise.style.display = "none";

    letter.style.display = "flex";

});



const photoBtn = document.getElementById("photoBtn");

const gallery = document.getElementById("gallery");

photoBtn.addEventListener("click", function() {

    letter.style.display = "none";

    gallery.style.display = "flex";

});



const finalBtn = document.getElementById("finalBtn");

const finalSection = document.getElementById("final");

const confetti = document.getElementById("confetti");

finalBtn.addEventListener("click", function() {

    gallery.style.display = "none";

    finalSection.style.display = "flex";

    createConfetti();

});

function createConfetti() {

    confetti.innerHTML = "";

    for (let i = 0; i < 70; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti-piece");

        piece.style.left = Math.random() * 100 + "%";

        piece.style.animationDelay = Math.random() * 3 + "s";

        piece.style.background =
            ["#e8c58b", "#ff6b81", "#ffffff", "#d5ae72"]
            [Math.floor(Math.random() * 4)];

        confetti.appendChild(piece);

    }

}

// Replay Birthday Surprise

const replayBtn = document.getElementById("replayBtn");

replayBtn.addEventListener("click", function() {

    finalSection.style.display = "none";

    welcome.style.display = "flex";

});
