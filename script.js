let currentPage = 1;
const totalPages = 9;

const pages = document.querySelectorAll(".page");
const dots = document.querySelectorAll(".dot");

const pageCounter = document.getElementById("pageCounter");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// NAVIGASI HALAMAN

function showPage(number) {
    if (number < 1 || number > totalPages) return;

    currentPage = number;

    pages.forEach((page, index) => {
        page.classList.toggle(
            "active",
            index === currentPage - 1
        );
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle(
            "active",
            index === currentPage - 1
        );
    });

    pageCounter.textContent =
        String(currentPage).padStart(2, "0") +
        " / " +
        String(totalPages).padStart(2, "0");

    prevBtn.disabled = currentPage === 1;
    nextBtn.style.visibility =
        currentPage === totalPages ? "hidden" : "visible";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

// CONFETTI DI SETIAP HALAMAN
createConfetti(50);
}

function nextPage() {
    if (currentPage < totalPages) {
        showPage(currentPage + 1);
    }
}

function prevPage() {
    if (currentPage > 1) {
        showPage(currentPage - 1);
    }
}

function restartWebsite() {
    showPage(1);

    document.getElementById("envelope")
        .classList.remove("open");

    document.getElementById("envelopeMessage")
        .classList.remove("show");

    document.getElementById("flame")
        .classList.remove("off");

    document.getElementById("gift")
        .classList.remove("open");

    document.getElementById("giftMessage")
        .classList.remove("show");

    document.getElementById("wishMessage").textContent =
        "Lilinnya masih menyala. Jangan cuma dilihat!";

    document.getElementById("blowButton").disabled = false;
    document.getElementById("blowButton").textContent =
        "Blow the Candle!";
}

// MEMBUKA AMPLOP

function openEnvelope() {
    const envelope = document.getElementById("envelope");
    const message = document.getElementById("envelopeMessage");

    envelope.classList.add("open");
    message.classList.add("show");

    createConfetti(25);
}

// MEMATIKAN LILIN

function blowCandle() {
    const flame = document.getElementById("flame");
    const message = document.getElementById("wishMessage");
    const button = document.getElementById("blowButton");

    if (flame.classList.contains("off")) return;

    flame.classList.add("off");

    message.innerHTML =
        "WISH GRANTED! Semoga semua harapanmu terkabul. ♡";

    button.textContent = "Wish Completed!";
    button.disabled = true;

    createConfetti(100);
}

// MEMBUKA HADIAH

function openGift() {
    const gift = document.getElementById("gift");
    const message = document.getElementById("giftMessage");

    if (gift.classList.contains("open")) return;

    gift.classList.add("open");
    message.classList.add("show");

    createConfetti(80);
}

// CONFETTI 2D

const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");

let confettiParticles = [];
let animationRunning = false;

function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createConfetti(amount) {
    const colors = [
        "#78aee8",
        "#f5b9d0",
        "#ffe39b",
        "#b9d8f5",
        "#ffffff"
    ];

    for (let i = 0; i < amount; i++) {
        confettiParticles.push({
            x: Math.random() * window.innerWidth,
            y: -20 - Math.random() * 150,
            size: Math.random() * 8 + 4,
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 4 - 2,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 8 - 4,
            color: colors[
                Math.floor(Math.random() * colors.length)
            ],
            shape: Math.random() > 0.5 ? "rect" : "circle",
            opacity: 1
        });
    }

    if (!animationRunning) {
        animationRunning = true;
        animateConfetti();
    }
}

function animateConfetti() {
    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    confettiParticles.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.rotation += particle.rotationSpeed;

        particle.opacity -= 0.002;

        ctx.save();

        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rotation * Math.PI / 180);

        ctx.globalAlpha = Math.max(0, particle.opacity);
        ctx.fillStyle = particle.color;

        if (particle.shape === "rect") {
            ctx.fillRect(
                -particle.size / 2,
                -particle.size / 2,
                particle.size,
                particle.size * 1.5
            );
        } else {
            ctx.beginPath();
            ctx.arc(
                0,
                0,
                particle.size / 2,
                0,
                Math.PI * 2
            );
            ctx.fill();
        }

        ctx.restore();
    });

    confettiParticles = confettiParticles.filter(
        particle =>
            particle.y < window.innerHeight + 30 &&
            particle.opacity > 0
    );

    if (confettiParticles.length > 0) {
        requestAnimationFrame(animateConfetti);
    } else {
        animationRunning = false;
        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );
    }
}

// NAVIGASI KEYBOARD

document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowRight") {
        nextPage();
    }

    if (event.key === "ArrowLeft") {
        prevPage();
    }
});

// HALAMAN PERTAMA SAAT WEBSITE DIBUKA

// BACKSOUND OTOMATIS
const bgMusic = document.getElementById("bgMusic");

if (bgMusic) {
    bgMusic.volume = 0.3;

    // Mencoba memutar musik saat halaman dibuka
    bgMusic.play().catch(() => {
        console.log("Autoplay diblokir browser.");

        // Mencoba memutar musik setelah interaksi pertama
        document.addEventListener("click", function startMusic() {
            bgMusic.play().catch(error => {
                console.log("Musik gagal diputar:", error);
            });
        }, { once: true });
    });
}
