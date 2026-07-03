const textElement = document.getElementById("text");
const music = document.getElementById("music");

const message = "Tarah... depuis le jour où tu es entrée dans ma vie, tout a changé. Aujourd’hui, ce site n’est pas juste un cadeau. C’est un morceau de mon cœur. Joyeux anniversaire ❤️";

let index = 0;
let typing = false;

function typeLetter() {
    if (index < message.length) {
        textElement.innerHTML += message.charAt(index);
        index++;
        setTimeout(typeLetter, 60);
    }
}

function startExperience() {
    if (typing) return;
    typing = true;

    // 🎵 lancer la musique
    music.play().catch(() => {
        console.log("Autoplay bloqué, l'utilisateur doit interagir.");
    });

    // 💌 effet machine à écrire
    typeLetter();

    // ❤️ effet cœur boost
    document.querySelector(".heart").style.transform = "rotate(-45deg) scale(1.4)";
    setTimeout(() => {
        document.querySelector(".heart").style.transform = "rotate(-45deg) scale(1)";
    }, 500);
}
// 🎆 FEUX D'ARTIFICE SIMPLE
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function createParticle(x, y) {
    return {
        x,
        y,
        radius: Math.random() * 3 + 1,
        color: `hsl(${Math.random() * 360}, 100%, 60%)`,
        speedX: (Math.random() - 0.5) * 6,
        speedY: (Math.random() - 0.5) * 6,
        life: 100
    };
}

function explode(x, y) {
    for (let i = 0; i < 40; i++) {
        particles.push(createParticle(x, y));
    }
}

function animateFireworks() {
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.life--;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    });

    requestAnimationFrame(animateFireworks);
}

animateFireworks();

// 🎯 déclenchement au clic
document.querySelector("button").addEventListener("click", (e) => {
    explode(window.innerWidth / 2, window.innerHeight / 2);
});
// 🌹 petites étoiles/roses qui tombent
function createRose() {
    const rose = document.createElement("div");
    rose.innerHTML = "🌹";
    rose.style.position = "absolute";
    rose.style.left = Math.random() * window.innerWidth + "px";
    rose.style.top = "-50px";
    rose.style.fontSize = "20px";
    rose.style.animation = "fall 5s linear";

    document.body.appendChild(rose);

    setTimeout(() => {
        rose.remove();
    }, 5000);
}

setInterval(createRose, 800);
setTimeout(() => {
    const finalMessage = document.getElementById("finalMessage");

    finalMessage.style.display = "block";

    document.querySelector(".container").style.opacity = "0";
}, 20000); // après 20 secondes