/* =================================
   DON'S BIRTHDAY WEBSITE
   INTERACTIVE EFFECTS
================================= */

// Create floating golden particles
function createParticles() {
    const particleCount = 35;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("span");

        particle.classList.add("gold-particle");

        particle.style.left = Math.random() * 100 + "vw";
        particle.style.top = Math.random() * 100 + "vh";

        particle.style.animationDuration =
            (5 + Math.random() * 10) + "s";

        particle.style.animationDelay =
            Math.random() * 5 + "s";

        particle.style.opacity =
            0.2 + Math.random() * 0.6;

        document.body.appendChild(particle);
    }
}

// Add particle styling
function addParticleStyles() {
    const style = document.createElement("style");

    style.textContent = `
        .gold-particle {
            position: fixed;
            width: 4px;
            height: 4px;
            background: #e6c887;
            border-radius: 50%;
            box-shadow: 0 0 12px #e6c887;
            pointer-events: none;
            z-index: 1;
            animation: goldenFloat linear infinite;
        }

        @keyframes goldenFloat {
            0% {
                transform: translateY(30px);
            }
            50% {
                transform: translateY(-60px);
            }
            100% {
                transform: translateY(30px);
            }
        }
    `;

    document.head.appendChild(style);
}

// Reveal elements smoothly
function revealElements() {
    const elements = document.querySelectorAll(
        ".hero-content, .hero-image, .navbar"
    );

    elements.forEach((element, index) => {
        element.style.animationDelay = (index * 0.2) + "s";
    });
}

// Start website effects
document.addEventListener("DOMContentLoaded", () => {
    addParticleStyles();
    createParticles();
    revealElements();

    console.log("Don's Birthday Website Loaded Successfully!");
});